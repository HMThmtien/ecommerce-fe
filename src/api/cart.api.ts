import { apiClient } from './axios';
import type { ApiResponse, AddToCartRequest, CartItemDto } from '../types';

export const cartApi = {
  getMyCart: async (): Promise<ApiResponse<CartItemDto[]>> => {
    const response = await apiClient.get<ApiResponse<CartItemDto[]>>('/api/cart');
    return response.data;
  },

  addToCart: async (data: AddToCartRequest): Promise<ApiResponse<void>> => {
    const response = await apiClient.post<ApiResponse<void>>('/api/cart/add', data);
    return response.data;
  },

  updateQuantity: async (id: number, quantity: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.put<ApiResponse<void>>(
      `/api/cart/${id}`,
      null,
      { params: { quantity } }
    );
    return response.data;
  },

  removeItem: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(`/api/cart/${id}`);
    return response.data;
  },

  clearCart: async (): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>('/api/cart/clear');
    return response.data;
  },
};

