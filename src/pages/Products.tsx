import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { productApi } from '@/api/product.api';
import { categoryApi } from '@/api/category.api';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductFilters } from '@/components/product/ProductFilters';
import { Loading } from '@/components/common/Loading';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/common/EmptyState';
import { Pagination } from '@/components/common/Pagination';

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(Number(searchParams.get('page')) || 0);
  const keyword = searchParams.get('keyword') || undefined;
  const categoryId = searchParams.get('categoryId')
    ? Number(searchParams.get('categoryId'))
    : undefined;
  const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
  const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryApi.getAll(),
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ['products', 'search', { keyword, categoryId, minPrice, maxPrice, page }],
    queryFn: () =>
      productApi.search({
        keyword,
        categoryId,
        minPrice,
        maxPrice,
        page,
        size: 12,
        sortBy: 'id',
        sortDir: 'desc',
      }),
  });

  const handleCategoryChange = (catId?: number) => {
    setSearchParams((prev) => {
      if (catId) {
        prev.set('categoryId', catId.toString());
      } else {
        prev.delete('categoryId');
      }
      prev.delete('page');
      return prev;
    });
    setPage(0);
  };

  const handlePriceChange = (min?: number, max?: number) => {
    setSearchParams((prev) => {
      if (min) {
        prev.set('minPrice', min.toString());
      } else {
        prev.delete('minPrice');
      }
      if (max) {
        prev.set('maxPrice', max.toString());
      } else {
        prev.delete('maxPrice');
      }
      prev.delete('page');
      return prev;
    });
    setPage(0);
  };

  const handleReset = () => {
    setSearchParams({});
    setPage(0);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    setSearchParams((prev) => {
      prev.set('page', newPage.toString());
      return prev;
    });
  };

  if (isLoading) return <Loading />;
  if (error) return <ErrorState message="Không thể tải sản phẩm" />;

  const products = data?.data?.content || [];
  const totalPages = data?.data?.totalPages || 0;

  return (
    <div className="flex gap-8">
      <aside className="w-64 flex-shrink-0">
        <ProductFilters
          categories={categoriesData?.data || []}
          selectedCategory={categoryId}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onCategoryChange={handleCategoryChange}
          onPriceChange={handlePriceChange}
          onReset={handleReset}
        />
      </aside>

      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-6">
          {keyword ? `Kết quả tìm kiếm: "${keyword}"` : 'Tất cả sản phẩm'}
        </h1>

        {products.length === 0 ? (
          <EmptyState message="Không tìm thấy sản phẩm nào" />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}

