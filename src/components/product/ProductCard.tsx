import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/button';
import { useWishlistStore } from '@/store/wishlist.store';
import { useCartStore } from '@/store/cart.store';
import { formatCurrency } from '@/utils/format';
import type { ProductDto } from '@/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cartApi } from '@/api/cart.api';
import { wishlistApi } from '@/api/wishlist.api';
import { toast } from 'sonner';

interface ProductCardProps {
  product: ProductDto;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, addItem, removeItem } = useWishlistStore();
  const queryClient = useQueryClient();
  const inWishlist = isInWishlist(product.id);

  const addToCartMutation = useMutation({
    mutationFn: () => cartApi.addToCart({ productId: product.id, quantity: 1 }),
    onSuccess: () => {
      toast.success('Đã thêm vào giỏ hàng');
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
    onError: () => {
      toast.error('Không thể thêm vào giỏ hàng');
    },
  });

  const toggleWishlistMutation = useMutation({
    mutationFn: () =>
      inWishlist
        ? wishlistApi.removeFromWishlist(product.id)
        : wishlistApi.addToWishlist(product.id),
    onSuccess: () => {
      if (inWishlist) {
        removeItem(product.id);
        toast.success('Đã xóa khỏi wishlist');
      } else {
        // Add item to store when adding to wishlist
        addItem({
          productId: product.id,
          name: product.name,
          imageUrl: product.imageUrl || '',
          description: product.description,
          categoryName: product.categoryName || '',
          price: product.price.toString(),
        });
        toast.success('Đã thêm vào wishlist');
      }
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
    onError: () => {
      toast.error('Có lỗi xảy ra');
    },
  });

  return (
    <div className="group relative border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/products/${product.id}`}>
        <div className="aspect-square bg-gray-100 overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
        </Link>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xl font-bold text-primary">{formatCurrency(product.price)}</span>
          <span className="text-sm text-gray-500">Còn: {product.stock}</span>
        </div>
        <div className="flex gap-2">
          <Button
            className="flex-1"
            onClick={() => addToCartMutation.mutate()}
            disabled={product.stock === 0 || addToCartMutation.isPending}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Thêm giỏ
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => toggleWishlistMutation.mutate()}
            disabled={toggleWishlistMutation.isPending}
          >
            <Heart
              className={`h-4 w-4 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`}
            />
          </Button>
        </div>
      </div>
    </div>
  );
}

