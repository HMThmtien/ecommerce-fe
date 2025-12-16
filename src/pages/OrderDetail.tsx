import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderApi } from '@/api/order.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatDateTime } from '@/utils/format';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const paymentSchema = z.object({
  method: z.string().min(1, 'Vui lòng chọn phương thức thanh toán'),
});

type PaymentForm = z.infer<typeof paymentSchema>;

export function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const orderId = Number(id);
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => orderApi.getMyOrderDetail(orderId),
    enabled: !!orderId,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentForm>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      method: 'COD',
    },
  });

  const payOrderMutation = useMutation({
    mutationFn: (data: PaymentForm) => orderApi.payOrder(orderId, data),
    onSuccess: () => {
      toast.success('Thanh toán thành công');
      queryClient.invalidateQueries({ queryKey: ['order', orderId] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: () => {
      toast.error('Thanh toán thất bại');
    },
  });

  if (isLoading) return <Loading />;
  if (error || !data?.data) return <ErrorState message="Không tìm thấy đơn hàng" />;

  const order = data.data;
  const canPay = order.paymentStatus !== 'PAID' && order.status === 'PENDING';

  return (
    <div className="max-w-4xl mx-auto">
      <Button variant="outline" onClick={() => navigate('/orders')} className="mb-6">
        ← Quay lại
      </Button>
      <h1 className="text-3xl font-bold mb-6">Chi tiết đơn hàng #{order.id}</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Thông tin đơn hàng</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Mã đơn:</span>
                <span className="font-semibold">#{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ngày đặt:</span>
                <span>{formatDateTime(order.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Trạng thái:</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === 'PAID'
                      ? 'bg-green-100 text-green-800'
                      : order.status === 'PENDING'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Thanh toán:</span>
                <span>{order.paymentStatus}</span>
              </div>
              {order.paymentMethod && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Phương thức:</span>
                  <span>{order.paymentMethod}</span>
                </div>
              )}
              {order.paidAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Ngày thanh toán:</span>
                  <span>{formatDateTime(order.paidAt)}</span>
                </div>
              )}
            </div>
          </div>

          {canPay && (
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Thanh toán</h2>
              <form onSubmit={handleSubmit((data) => payOrderMutation.mutate(data))}>
                <div className="space-y-2 mb-4">
                  <label className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" value="COD" {...register('method')} />
                    <span>Thanh toán khi nhận hàng (COD)</span>
                  </label>
                  <label className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" value="BANK_TRANSFER" {...register('method')} />
                    <span>Chuyển khoản ngân hàng</span>
                  </label>
                  <label className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" value="VNPAY" {...register('method')} />
                    <span>VNPay</span>
                  </label>
                  <label className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" value="MOMO" {...register('method')} />
                    <span>MoMo</span>
                  </label>
                </div>
                {errors.method && (
                  <p className="mb-4 text-sm text-red-500">{errors.method.message}</p>
                )}
                <Button type="submit" className="w-full" disabled={payOrderMutation.isPending}>
                  {payOrderMutation.isPending ? 'Đang xử lý...' : 'Thanh toán'}
                </Button>
              </form>
            </div>
          )}
        </div>

        <div className="border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Sản phẩm</h2>
          <div className="space-y-4 mb-4">
            {order.items?.map((item, index) => (
              <div key={index} className="flex justify-between items-center pb-4 border-b last:border-0">
                <div>
                  <p className="font-semibold">{item.productName}</p>
                  <p className="text-sm text-gray-600">
                    Số lượng: {item.quantity} x {formatCurrency(item.price)}
                  </p>
                </div>
                <p className="font-semibold">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">Tổng cộng:</span>
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(order.totalAmount)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

