import api from './api';
import type { Customer } from '../types';

export const getAllCustomers = async () => {
  const response = await api.get<Customer[]>('/customers');
  return response.data;
};

export const addCustomer = async (customer: Customer) => {
  const response = await api.post<Customer>('/customers', customer);
  return response.data;
};

// ✅ NEW
export const updateCustomer = async (id: string, customer: Customer) => {
  const response = await api.put<Customer>(`/customers/${id}`, customer);
  return response.data;
};

// ✅ NEW
export const deleteCustomer = async (id: string) => {
  await api.delete(`/customers/${id}`);
};