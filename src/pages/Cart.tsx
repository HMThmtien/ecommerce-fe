import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartApi } from '@/api/cart.api';
import { productApi } from '@/api/product.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatCurrency } from '@/utils/format';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '@/store/cart.store';
import { useEffect } from 'react';

export function Cart() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setItems } = useCartStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ['cart'],
    queryFn: () => cartApi.getMyCart(),
  });

  useEffect(() => {
    if (data?.data) {
      setItems(data.data);
    }
  }, [data, setItems]);

  const updateQuantityMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: number; quantity: number }) =>
      cartApi.updateQuantity(id, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: () => {
      toast.error('Không thể cập nhật số lượng');
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: (id: number) => cartApi.removeItem(id),
    onSuccess: () => {
      toast.success('Đã xóa khỏi giỏ hàng');
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: () => {
      toast.error('Không thể xóa sản phẩm');
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: () => cartApi.clearCart(),
    onSuccess: () => {
      toast.success('Đã xóa toàn bộ giỏ hàng');
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorState message="Không thể tải giỏ hàng" />;

  const items = data?.data || [];

  if (items.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Giỏ hàng</h1>
        <EmptyState message="Giỏ hàng trống" description="Thêm sản phẩm vào giỏ hàng để tiếp tục" />
        <Link to="/products">
          <Button className="mt-4">Tiếp tục mua sắm</Button>
        </Link>
      </div>
    );
  }

  // Fetch product details for prices
  const { data: productsData } = useQuery({
    queryKey: ['products', 'cart', items.map((i) => i.productId)],
    queryFn: async () => {
      const products = await Promise.all(
        items.map((item) => productApi.getById(item.productId))
      );
      return products.map((p) => p.data);
    },
    enabled: items.length > 0,
  });

  const products = productsData || [];
  const total = items.reduce((sum, item) => {
    const product = products.find((p) => p?.id === item.productId);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Giỏ hàng</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {items.map((item) => {
            const product = products.find((p) => p?.id === item.productId);
            return (
              <div key={item.id} className="border rounded-lg p-4 flex gap-4">
                <Link to={`/products/${item.productId}`} className="flex-shrink-0">
                  <div className="w-24 h-24 bg-gray-100 rounded">
                    {product?.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                        No Image
                      </div>
                    )}
                  </div>
                </Link>
                <div className="flex-1">
                  <Link to={`/products/${item.productId}`}>
                    <h3 className="font-semibold text-lg mb-2">{item.productName}</h3>
                  </Link>
                  <p className="text-primary font-bold mb-2">
                    {product ? formatCurrency(product.price) : 'N/A'}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <label className="text-sm">Số lượng:</label>
                      <Input
                        type="number"
                        min="1"
                        max={item.stock}
                        value={item.quantity}
                        onChange={(e) => {
                          const qty = Math.max(1, Math.min(item.stock, Number(e.target.value)));
                          if (qty !== item.quantity) {
                            updateQuantityMutation.mutate({ id: item.id, quantity: qty });
                          }
                        }}
                        className="w-20"
                      />
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeItemMutation.mutate(item.id)}
                      disabled={removeItemMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
          <Button variant="outline" onClick={() => clearCartMutation.mutate()}>
            Xóa toàn bộ
          </Button>
        </div>
        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">Tổng kết</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Tạm tính:</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t">
              <span>Tổng cộng:</span>
              <span className="text-primary">{formatCurrency(total)}</span>
            </div>
          </div>
          <Button
            className="w-full"
            onClick={() => navigate('/checkout')}
            disabled={items.length === 0}
          >
            Thanh toán
          </Button>
        </div>
      </div>
    </div>
  );
}

