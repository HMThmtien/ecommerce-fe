import { apiClient } from './axios';
import type { ApiResponse, AuthRequest, AuthResponse, RegisterRequest } from '../types';

export const authApi = {
  login: async (data: AuthRequest): Promise<ApiResponse<AuthResponse>> => {
    const response = await apiClient.post<ApiResponse<AuthResponse>>('/api/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<ApiResponse<void>> => {
    const response = await apiClient.post<ApiResponse<void>>('/api/auth/register', data);
    return response.data;
  },
};

