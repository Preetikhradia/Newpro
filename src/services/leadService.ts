import api from './api';
import type { Lead } from '../types';

export const getAllLeads = async () => {
  const response = await api.get<Lead[]>('/leads');
  return response.data;
};

export const addLead = async (lead: Lead) => {
  const response = await api.post<Lead>('/leads', lead);
  return response.data;
};

// ✅ NEW
export const updateLead = async (id: string, lead: Lead) => {
  const response = await api.put<Lead>(`/leads/${id}`, lead);
  return response.data;
};

// ✅ NEW
export const deleteLead = async (id: string) => {
  await api.delete(`/leads/${id}`);
};