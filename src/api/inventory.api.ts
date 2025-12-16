import { apiClient } from './axios';
import type {
  ApiResponse,
  ProductDto,
  InventoryAdjustRequest,
  InventoryHistoryResponse,
} from '../types';

export const inventoryApi = {
  adjustStock: async (
    productId: number,
    data: InventoryAdjustRequest
  ): Promise<ApiResponse<ProductDto>> => {
    const response = await apiClient.post<ApiResponse<ProductDto>>(
      `/api/admin/inventory/products/${productId}/adjust`,
      data
    );
    return response.data;
  },

  getLowStockProducts: async (threshold?: number): Promise<ApiResponse<ProductDto[]>> => {
    const response = await apiClient.get<ApiResponse<ProductDto[]>>(
      '/api/admin/inventory/low-stock',
      { params: threshold ? { threshold } : {} }
    );
    return response.data;
  },

  getInventoryHistory: async (
    productId: number
  ): Promise<ApiResponse<InventoryHistoryResponse[]>> => {
    const response = await apiClient.get<ApiResponse<InventoryHistoryResponse[]>>(
      `/api/admin/inventory/products/${productId}/history`
    );
    return response.data;
  },
};

