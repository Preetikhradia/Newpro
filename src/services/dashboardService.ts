import api from './api';

export interface DashboardStats {
  totalRevenue: number;
  activeLeads: number;
  salesPipelineValue: number;
  pendingTasks: number;
  revenueData: { name: string; sales: number }[];
  recentActivity: string[];
}

export const getDashboardStats = async () => {
  const response = await api.get<DashboardStats>('/dashboard/stats');
  return response.data;
};