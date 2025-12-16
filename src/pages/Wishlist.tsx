import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { wishlistApi } from '@/api/wishlist.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useWishlistStore } from '@/store/wishlist.store';
import { useEffect, useMemo } from 'react';
import { productApi } from '@/api/product.api';

export function Wishlist() {
  const queryClient = useQueryClient();
  const { setItems } = useWishlistStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => wishlistApi.getMyWishlist(),
  });

  useEffect(() => {
    if (data?.data) {
      setItems(data.data);
    }
  }, [data, setItems]);

  const clearWishlistMutation = useMutation({
    mutationFn: () => wishlistApi.clearWishlist(),
    onSuccess: () => {
      toast.success('Đã xóa toàn bộ wishlist');
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
    onError: () => {
      toast.error('Không thể xóa wishlist');
    },
  });

  const wishlistItems = data?.data || [];

  // Memoize product IDs to prevent query key from changing unnecessarily
  const productIds = useMemo(() => {
    return wishlistItems.map((i) => i.productId).sort((a, b) => a - b);
  }, [wishlistItems]);

  // Fetch full product details for ProductCard
  // IMPORTANT: All hooks must be called before any early returns
  const { data: productsData } = useQuery({
    queryKey: ['products', 'wishlist', productIds],
    queryFn: async () => {
      if (productIds.length === 0) return [];
      const products = await Promise.all(
        productIds.map((productId) => productApi.getById(productId))
      );
      return products.map((p) => p.data).filter(Boolean);
    },
    enabled: productIds.length > 0,
  });

  // Early returns AFTER all hooks
  if (isLoading) return <Loading />;
  if (error) return <ErrorState message="Không thể tải wishlist" />;

  const products = productsData || [];
  const isLoadingProducts = productIds.length > 0 && !productsData && products.length === 0;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Wishlist</h1>
        {wishlistItems.length > 0 && (
          <Button
            variant="outline"
            onClick={() => clearWishlistMutation.mutate()}
            disabled={clearWishlistMutation.isPending}
          >
            Xóa toàn bộ
          </Button>
        )}
      </div>

      {wishlistItems.length === 0 ? (
        <EmptyState
          message="Wishlist trống"
          description="Thêm sản phẩm vào wishlist để lưu lại sau"
        />
      ) : isLoadingProducts ? (
        <Loading />
      ) : products.length === 0 ? (
        <EmptyState
          message="Không thể tải thông tin sản phẩm"
          description="Vui lòng thử lại sau"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

