import { apiClient } from './axios';
import type {
  ApiResponse,
  ReviewRequest,
  ReviewResponse,
  ProductRatingSummary,
} from '../types';

export const reviewApi = {
  getReviewsByProduct: async (productId: number): Promise<ApiResponse<ReviewResponse[]>> => {
    const response = await apiClient.get<ApiResponse<ReviewResponse[]>>(
      `/api/products/${productId}/reviews`
    );
    return response.data;
  },

  getRatingSummary: async (productId: number): Promise<ApiResponse<ProductRatingSummary>> => {
    const response = await apiClient.get<ApiResponse<ProductRatingSummary>>(
      `/api/products/${productId}/rating`
    );
    return response.data;
  },

  createReview: async (
    productId: number,
    data: ReviewRequest
  ): Promise<ApiResponse<ReviewResponse>> => {
    const response = await apiClient.post<ApiResponse<ReviewResponse>>(
      `/api/products/${productId}/reviews`,
      data
    );
    return response.data;
  },

  updateReview: async (
    reviewId: number,
    data: ReviewRequest
  ): Promise<ApiResponse<ReviewResponse>> => {
    const response = await apiClient.put<ApiResponse<ReviewResponse>>(
      `/api/reviews/${reviewId}`,
      data
    );
    return response.data;
  },

  deleteReview: async (reviewId: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(`/api/reviews/${reviewId}`);
    return response.data;
  },
};

