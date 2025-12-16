import { apiClient } from './axios';
import type { ApiResponse, AddressRequest, AddressResponse } from '../types';

export const addressApi = {
  getMyAddresses: async (): Promise<ApiResponse<AddressResponse[]>> => {
    const response = await apiClient.get<ApiResponse<AddressResponse[]>>('/api/addresses');
    return response.data;
  },

  getById: async (id: number): Promise<ApiResponse<AddressResponse>> => {
    const response = await apiClient.get<ApiResponse<AddressResponse>>(`/api/addresses/${id}`);
    return response.data;
  },

  getDefault: async (): Promise<ApiResponse<AddressResponse>> => {
    const response = await apiClient.get<ApiResponse<AddressResponse>>('/api/addresses/default');
    return response.data;
  },

  create: async (data: AddressRequest): Promise<ApiResponse<AddressResponse>> => {
    const response = await apiClient.post<ApiResponse<AddressResponse>>('/api/addresses', data);
    return response.data;
  },

  update: async (id: number, data: AddressRequest): Promise<ApiResponse<AddressResponse>> => {
    const response = await apiClient.put<ApiResponse<AddressResponse>>(`/api/addresses/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await apiClient.delete<ApiResponse<void>>(`/api/addresses/${id}`);
    return response.data;
  },

  setDefault: async (id: number): Promise<ApiResponse<AddressResponse>> => {
    const response = await apiClient.post<ApiResponse<AddressResponse>>(
      `/api/addresses/${id}/default`
    );
    return response.data;
  },
};

