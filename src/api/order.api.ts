import { apiClient } from './axios';
import type { ApiResponse, OrderResponse, PaymentRequest } from '../types';

export const orderApi = {
  checkout: async (addressId?: number): Promise<ApiResponse<OrderResponse>> => {
    const response = await apiClient.post<ApiResponse<OrderResponse>>(
      '/api/orders/checkout',
      null,
      { params: addressId ? { addressId } : {} }
    );
    return response.data;
  },

  payOrder: async (orderId: number, data: PaymentRequest): Promise<ApiResponse<OrderResponse>> => {
    const response = await apiClient.post<ApiResponse<OrderResponse>>(
      `/api/orders/${orderId}/pay`,
      data
    );
    return response.data;
  },

  getMyOrders: async (): Promise<ApiResponse<OrderResponse[]>> => {
    const response = await apiClient.get<ApiResponse<OrderResponse[]>>('/api/orders/my');
    return response.data;
  },

  getMyOrderDetail: async (orderId: number): Promise<ApiResponse<OrderResponse>> => {
    const response = await apiClient.get<ApiResponse<OrderResponse>>(`/api/orders/my/${orderId}`);
    return response.data;
  },

  // Admin only
  getAllOrders: async (): Promise<ApiResponse<OrderResponse[]>> => {
    const response = await apiClient.get<ApiResponse<OrderResponse[]>>('/api/orders/admin');
    return response.data;
  },

  getOrderDetailAdmin: async (orderId: number): Promise<ApiResponse<OrderResponse>> => {
    const response = await apiClient.get<ApiResponse<OrderResponse>>(`/api/orders/admin/${orderId}`);
    return response.data;
  },

  updateOrderStatus: async (orderId: number, status: string): Promise<ApiResponse<void>> => {
    const response = await apiClient.put<ApiResponse<void>>(
      `/api/orders/admin/${orderId}/status`,
      null,
      { params: { status } }
    );
    return response.data;
  },
};

