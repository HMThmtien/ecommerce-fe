import { useQuery } from '@tanstack/react-query';
import { productApi } from '@/api/product.api';
import { ProductCard } from '@/components/product/ProductCard';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['products', 'home'],
    queryFn: () => productApi.getAll(0, 8, 'id,desc'),
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorState message="Không thể tải sản phẩm" />;

  const products = data?.data?.content || [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Chào mừng đến với E-Commerce</h1>
        <p className="text-lg text-gray-600">Khám phá các sản phẩm tuyệt vời của chúng tôi</p>
      </div>

      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Sản phẩm nổi bật</h2>
        <Link to="/products">
          <Button variant="outline">Xem tất cả</Button>
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Chưa có sản phẩm nào</p>
        </div>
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

