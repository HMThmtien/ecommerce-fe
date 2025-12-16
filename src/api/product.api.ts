import { apiClient } from './axios';
import type {
  ApiResponse,
  PagedResponse,
  ProductDto,
  ProductFilterRequest,
} from '../types';

export const productApi = {
  getAll: async (
    page: number = 0,
    size: number = 12,
    sort: string = 'id,desc'
  ): Promise<ApiResponse<PagedResponse<ProductDto>>> => {
    const response = await apiClient.get<ApiResponse<PagedResponse<ProductDto>>>(
      '/api/products',
      { params: { page, size, sort } }
    );
    return response.data;
  },

  getById: async (id: number): Promise<ApiResponse<ProductDto>> => {
    const response = await apiClient.get<ApiResponse<ProductDto>>(`/api/products/${id}`);
    return response.data;
  },

  search: async (filters: ProductFilterRequest): Promise<ApiResponse<PagedResponse<ProductDto>>> => {
    const response = await apiClient.get<ApiResponse<PagedResponse<ProductDto>>>(
      '/api/products/search',
      { params: filters }
    );
    return response.data;
  },

  // Admin only
  create: async (data: ProductDto): Promise<ApiResponse<ProductDto>> => {
    const response = await apiClient.post<ApiResponse<ProductDto>>('/api/products', data);
    return response.data;
  },

  update: async (id: number, data: ProductDto): Promise<ApiResponse<ProductDto>> => {
    const response = await apiClient.put<ApiResponse<ProductDto>>(`/api/products/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(`/api/products/${id}`);
    return response.data;
  },

  uploadImage: async (id: number, file: File): Promise<ApiResponse<ProductDto>> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post<ApiResponse<ProductDto>>(
      `/api/products/${id}/image`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  },
};

