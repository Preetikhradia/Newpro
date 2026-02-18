import api from './api';
import type { Task } from '../types';

export const getAllTasks = async () => {
  const response = await api.get<Task[]>('/tasks');
  return response.data;
};

export const addTask = async (taskData: Task) => {
  const response = await api.post<Task>('/tasks', taskData);
  return response.data;
};

export const deleteTask = async (id: string) => {
  await api.delete(`/tasks/${id}`);
};