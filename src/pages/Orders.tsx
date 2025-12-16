import { useQuery } from '@tanstack/react-query';
import { orderApi } from '@/api/order.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { formatCurrency, formatDateTime } from '@/utils/format';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function Orders() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['orders', 'my'],
    queryFn: () => orderApi.getMyOrders(),
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorState message="Không thể tải danh sách đơn hàng" />;

  const orders = data?.data || [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Đơn hàng của tôi</h1>
      {orders.length === 0 ? (
        <EmptyState message="Bạn chưa có đơn hàng nào" />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order.id} to={`/orders/${order.id}`}>
              <div className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Đơn hàng #{order.id}</h3>
                    <p className="text-sm text-gray-500">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">
                      {formatCurrency(order.totalAmount)}
                    </p>
                    <span
                      className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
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
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">
                      {order.items?.length || 0} sản phẩm
                    </p>
                    <p className="text-sm text-gray-600">
                      Thanh toán: {order.paymentStatus} - {order.paymentMethod || 'N/A'}
                    </p>
                  </div>
                  <Button variant="outline">Xem chi tiết</Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

