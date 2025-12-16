import { apiClient } from './axios';
import type {
  ApiResponse,
  RevenueOverviewDto,
  DailyRevenueDto,
  MonthlyRevenueDto,
} from '../types';

export const adminApi = {
  getOverview: async (): Promise<ApiResponse<RevenueOverviewDto>> => {
    const response = await apiClient.get<ApiResponse<RevenueOverviewDto>>(
      '/api/admin/analytics/overview'
    );
    return response.data;
  },

  getDailyRevenue: async (
    start: string,
    end: string
  ): Promise<ApiResponse<DailyRevenueDto[]>> => {
    const response = await apiClient.get<ApiResponse<DailyRevenueDto[]>>(
      '/api/admin/analytics/revenue/daily',
      { params: { start, end } }
    );
    return response.data;
  },

  getMonthlyRevenue: async (year: number): Promise<ApiResponse<MonthlyRevenueDto[]>> => {
    const response = await apiClient.get<ApiResponse<MonthlyRevenueDto[]>>(
      '/api/admin/analytics/revenue/monthly',
      { params: { year } }
    );
    return response.data;
  },
};

