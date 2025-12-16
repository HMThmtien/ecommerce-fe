import { apiClient } from './axios';
import type { ApiResponse, WishlistResponse } from '../types';

export const wishlistApi = {
  getMyWishlist: async (): Promise<ApiResponse<WishlistResponse[]>> => {
    const response = await apiClient.get<ApiResponse<WishlistResponse[]>>('/api/wishlist');
    return response.data;
  },

  addToWishlist: async (productId: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.post<ApiResponse<void>>(`/api/wishlist/${productId}`);
    return response.data;
  },

  removeFromWishlist: async (productId: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(`/api/wishlist/${productId}`);
    return response.data;
  },

  clearWishlist: async (): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>('/api/wishlist/clear');
    return response.data;
  },

  checkExists: async (productId: number): Promise<ApiResponse<boolean>> => {
    const response = await apiClient.get<ApiResponse<boolean>>(`/api/wishlist/${productId}/exists`);
    return response.data;
  },
};

