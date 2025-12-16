import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import type { CategoryDto } from '@/types';

interface ProductFiltersProps {
  categories: CategoryDto[];
  selectedCategory?: number;
  minPrice?: number;
  maxPrice?: number;
  onCategoryChange: (categoryId?: number) => void;
  onPriceChange: (min?: number, max?: number) => void;
  onReset: () => void;
}

export function ProductFilters({
  categories,
  selectedCategory,
  minPrice,
  maxPrice,
  onCategoryChange,
  onPriceChange,
  onReset,
}: ProductFiltersProps) {
  const [localMinPrice, setLocalMinPrice] = useState(minPrice?.toString() || '');
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPrice?.toString() || '');

  const handleApplyPrice = () => {
    onPriceChange(
      localMinPrice ? Number(localMinPrice) : undefined,
      localMaxPrice ? Number(localMaxPrice) : undefined
    );
  };

  return (
    <div className="bg-white p-4 rounded-lg border space-y-4">
      <h3 className="font-semibold text-lg mb-4">Bộ lọc</h3>

      <div>
        <label className="block text-sm font-medium mb-2">Danh mục</label>
        <select
          value={selectedCategory || ''}
          onChange={(e) => onCategoryChange(e.target.value ? Number(e.target.value) : undefined)}
          className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="">Tất cả</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Giá</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Từ"
            value={localMinPrice}
            onChange={(e) => setLocalMinPrice(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Đến"
            value={localMaxPrice}
            onChange={(e) => setLocalMaxPrice(e.target.value)}
          />
        </div>
        <Button onClick={handleApplyPrice} size="sm" className="w-full mt-2">
          Áp dụng
        </Button>
      </div>

      <Button onClick={onReset} variant="outline" size="sm" className="w-full">
        Đặt lại
      </Button>
    </div>
  );
}

