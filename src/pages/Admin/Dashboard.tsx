import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/api/admin.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/utils/format';
import { TrendingUp, ShoppingCart, Users, Package } from 'lucide-react';

export function AdminDashboard() {
  const { data: overviewData, isLoading: overviewLoading } = useQuery({
    queryKey: ['admin', 'overview'],
    queryFn: () => adminApi.getOverview(),
  });

  const currentYear = new Date().getFullYear();
  const { data: monthlyData, isLoading: monthlyLoading } = useQuery({
    queryKey: ['admin', 'monthly', currentYear],
    queryFn: () => adminApi.getMonthlyRevenue(currentYear),
  });

  if (overviewLoading || monthlyLoading) return <Loading />;
  if (!overviewData?.data) return <ErrorState message="Không thể tải dữ liệu" />;

  const overview = overviewData.data;
  const monthly = monthlyData?.data || [];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard Quản trị</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng doanh thu</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(overview.totalRevenue)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng đơn hàng</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              {overview.totalPaidOrders} đã thanh toán
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đơn đang chờ</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.totalPendingOrders}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đơn đã thanh toán</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overview.totalPaidOrders}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Doanh thu theo tháng ({currentYear})</CardTitle>
        </CardHeader>
        <CardContent>
          {monthly.length === 0 ? (
            <p className="text-gray-500">Chưa có dữ liệu</p>
          ) : (
            <div className="space-y-4">
              {monthly.map((item) => (
                <div key={`${item.year}-${item.month}`} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-semibold">
                      Tháng {item.month}/{item.year}
                    </p>
                    <p className="text-sm text-gray-600">{item.orderCount} đơn hàng</p>
                  </div>
                  <p className="text-xl font-bold text-primary">
                    {formatCurrency(item.revenue)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

