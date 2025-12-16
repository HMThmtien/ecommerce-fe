import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productApi } from '@/api/product.api';
import { reviewApi } from '@/api/review.api';
import { cartApi } from '@/api/cart.api';
import { wishlistApi } from '@/api/wishlist.api';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatCurrency, formatDateTime } from '@/utils/format';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/store/auth.store';
import { useWishlistStore } from '@/store/wishlist.store';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});

type ReviewForm = z.infer<typeof reviewSchema>;

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productId = Number(id);
  const { isAuthenticated } = useAuthStore();
  const { isInWishlist } = useWishlistStore();
  const [quantity, setQuantity] = useState(1);
  const queryClient = useQueryClient();

  const { data: productData, isLoading: productLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => productApi.getById(productId),
    enabled: !!productId,
  });

  const { data: reviewsData } = useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => reviewApi.getReviewsByProduct(productId),
    enabled: !!productId,
  });

  const { data: ratingData } = useQuery({
    queryKey: ['rating', productId],
    queryFn: () => reviewApi.getRatingSummary(productId),
    enabled: !!productId,
  });

  const addToCartMutation = useMutation({
    mutationFn: () => cartApi.addToCart({ productId, quantity }),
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
      isInWishlist(productId)
        ? wishlistApi.removeFromWishlist(productId)
        : wishlistApi.addToWishlist(productId),
    onSuccess: () => {
      toast.success(
        isInWishlist(productId) ? 'Đã xóa khỏi wishlist' : 'Đã thêm vào wishlist'
      );
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ReviewForm>({
    resolver: zodResolver(reviewSchema),
  });

  const createReviewMutation = useMutation({
    mutationFn: (data: ReviewForm) => reviewApi.createReview(productId, data),
    onSuccess: () => {
      toast.success('Đã thêm đánh giá');
      queryClient.invalidateQueries({ queryKey: ['reviews', productId] });
      queryClient.invalidateQueries({ queryKey: ['rating', productId] });
      reset();
    },
    onError: () => {
      toast.error('Không thể thêm đánh giá');
    },
  });

  if (productLoading) return <Loading />;
  if (!productData?.data) return <ErrorState message="Không tìm thấy sản phẩm" />;

  const product = productData.data;
  const reviews = reviewsData?.data || [];
  const rating = ratingData?.data;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full rounded-lg border"
            />
          ) : (
            <div className="w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
              No Image
            </div>
          )}
        </div>
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            {rating && (
              <>
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1 font-semibold">{rating.averageRating.toFixed(1)}</span>
                </div>
                <span className="text-gray-500">({rating.totalReviews} đánh giá)</span>
              </>
            )}
          </div>
          <p className="text-2xl font-bold text-primary mb-4">
            {formatCurrency(product.price)}
          </p>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <div className="mb-4">
            <span className="text-sm text-gray-600">Tồn kho: </span>
            <span className="font-semibold">{product.stock}</span>
          </div>
          <div className="flex gap-4 mb-6">
            <div className="flex items-center gap-2">
              <label className="text-sm">Số lượng:</label>
              <Input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                className="w-20"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <Button
              onClick={() => addToCartMutation.mutate()}
              disabled={product.stock === 0 || addToCartMutation.isPending}
              className="flex-1"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Thêm vào giỏ
            </Button>
            <Button
              variant="outline"
              onClick={() => toggleWishlistMutation.mutate()}
              disabled={toggleWishlistMutation.isPending}
            >
              <Heart
                className={`h-5 w-5 ${isInWishlist(productId) ? 'fill-red-500 text-red-500' : ''}`}
              />
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-6">Đánh giá sản phẩm</h2>

        {isAuthenticated && (
          <div className="mb-8 p-4 border rounded-lg">
            <h3 className="font-semibold mb-4">Viết đánh giá</h3>
            <form
              onSubmit={handleSubmit((data) => createReviewMutation.mutate(data))}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium mb-1">Đánh giá (1-5 sao)</label>
                <Input
                  type="number"
                  min="1"
                  max="5"
                  {...register('rating', { valueAsNumber: true })}
                  className={errors.rating ? 'border-red-500' : ''}
                />
                {errors.rating && (
                  <p className="mt-1 text-sm text-red-500">{errors.rating.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Nhận xét</label>
                <textarea
                  {...register('comment')}
                  className="w-full h-24 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Nhập nhận xét của bạn..."
                />
              </div>
              <Button type="submit" disabled={createReviewMutation.isPending}>
                Gửi đánh giá
              </Button>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-gray-500">Chưa có đánh giá nào</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold">{review.userFullName}</p>
                    <p className="text-sm text-gray-500">{review.userEmail}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {review.comment && <p className="text-gray-700 mb-2">{review.comment}</p>}
                <p className="text-xs text-gray-400">{formatDateTime(review.createdAt)}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

