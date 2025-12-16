import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { addressApi } from '@/api/address.api';
import { orderApi } from '@/api/order.api';
import { cartApi } from '@/api/cart.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatCurrency } from '@/utils/format';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCartStore } from '@/store/cart.store';

const paymentSchema = z.object({
  method: z.string().min(1, 'Vui lòng chọn phương thức thanh toán'),
});

type PaymentForm = z.infer<typeof paymentSchema>;

export function Checkout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { items, clearCart } = useCartStore();

  const { data: addressesData, isLoading: addressesLoading } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => addressApi.getMyAddresses(),
  });

  const { data: defaultAddressData } = useQuery({
    queryKey: ['address', 'default'],
    queryFn: () => addressApi.getDefault(),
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

  const checkoutMutation = useMutation({
    mutationFn: (addressId?: number) => orderApi.checkout(addressId),
    onSuccess: (response) => {
      if (response.success && response.data) {
        toast.success('Đơn hàng đã được tạo');
        queryClient.invalidateQueries({ queryKey: ['orders'] });
        clearCart();
        navigate(`/orders/${response.data.id}`);
      }
    },
    onError: () => {
      toast.error('Không thể tạo đơn hàng');
    },
  });

  const payOrderMutation = useMutation({
    mutationFn: ({ orderId, method }: { orderId: number; method: string }) =>
      orderApi.payOrder(orderId, { method }),
    onSuccess: () => {
      toast.success('Thanh toán thành công');
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: () => {
      toast.error('Thanh toán thất bại');
    },
  });

  const onSubmit = async (data: PaymentForm) => {
    const addressId = defaultAddressData?.data?.id;
    const result = await checkoutMutation.mutateAsync(addressId);
    if (result.success && result.data) {
      // Auto pay if method is not COD
      if (data.method !== 'COD') {
        payOrderMutation.mutate({ orderId: result.data.id, method: data.method });
      }
    }
  };

  if (addressesLoading) return <Loading />;
  if (items.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Thanh toán</h1>
        <ErrorState message="Giỏ hàng trống" />
        <Button onClick={() => navigate('/products')} className="mt-4">
          Tiếp tục mua sắm
        </Button>
      </div>
    );
  }

  const addresses = addressesData?.data || [];
  const defaultAddress = defaultAddressData?.data;
  const selectedAddress = defaultAddress || addresses[0];

  // Calculate total (simplified - should fetch product prices)
  const total = items.reduce((sum, item) => sum + item.quantity * 100000, 0); // Placeholder

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Thanh toán</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Địa chỉ giao hàng</h2>
            {selectedAddress ? (
              <div className="border rounded-lg p-4">
                <p className="font-semibold">{selectedAddress.fullName}</p>
                <p className="text-sm text-gray-600">{selectedAddress.phone}</p>
                <p className="text-sm text-gray-600">
                  {selectedAddress.street}, {selectedAddress.ward}, {selectedAddress.district},{' '}
                  {selectedAddress.province}
                </p>
              </div>
            ) : (
              <div className="border rounded-lg p-4 text-center">
                <p className="text-gray-500 mb-4">Chưa có địa chỉ</p>
                <Button type="button" variant="outline" onClick={() => navigate('/addresses')}>
                  Thêm địa chỉ
                </Button>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Phương thức thanh toán</h2>
            <div className="space-y-2">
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
              <p className="mt-2 text-sm text-red-500">{errors.method.message}</p>
            )}
          </div>
        </div>

        <div>
          <div className="border rounded-lg p-6 sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Tóm tắt đơn hàng</h2>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>
                    {item.productName} x {item.quantity}
                  </span>
                  <span>---</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between font-bold text-lg">
                <span>Tổng cộng:</span>
                <span className="text-primary">{formatCurrency(total)}</span>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full mt-6"
              disabled={checkoutMutation.isPending || !selectedAddress}
            >
              {checkoutMutation.isPending ? 'Đang xử lý...' : 'Đặt hàng'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

