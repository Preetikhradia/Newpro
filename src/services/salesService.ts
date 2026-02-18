import api from './api';
import type { Sale } from '../types';

export const getAllSales = async () => {
  const response = await api.get<Sale[]>('/sales');
  return response.data;
};

export const addSale = async (saleData: Sale) => {
  const response = await api.post<Sale>('/sales', saleData);
  return response.data;
};
