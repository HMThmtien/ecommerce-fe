import { apiClient } from './axios';
import type { ApiResponse, CategoryDto } from '../types';

export const categoryApi = {
  getAll: async (): Promise<ApiResponse<CategoryDto[]>> => {
    const response = await apiClient.get<ApiResponse<CategoryDto[]>>('/api/categories');
    return response.data;
  },

  getById: async (id: number): Promise<ApiResponse<CategoryDto>> => {
    const response = await apiClient.get<ApiResponse<CategoryDto>>(`/api/categories/${id}`);
    return response.data;
  },

  // Admin only
  create: async (data: CategoryDto): Promise<ApiResponse<CategoryDto>> => {
    const response = await apiClient.post<ApiResponse<CategoryDto>>('/api/categories', data);
    return response.data;
  },

  update: async (id: number, data: CategoryDto): Promise<ApiResponse<CategoryDto>> => {
    const response = await apiClient.put<ApiResponse<CategoryDto>>(`/api/categories/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(`/api/categories/${id}`);
    return response.data;
  },
};

