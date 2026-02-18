import api from './api';
// ✅ IMPORT the real types instead of defining them here
// ✅ IMPORT the real types instead of defining them here
import type { AuthResponse } from '../types'; 

// 1. Registration Function
export const registerUser = async (userData: any) => {
  try {
    // Backend returns a simple String ("User registered successfully"), not AuthResponse
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 2. Login Function
export const loginUser = async (credentials: any) => {
  try {
    // Uses the strict AuthResponse type (token, name, email, role)
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    
    // Save the token automatically
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 3. Logout Function
export const logoutUser = () => {
  localStorage.removeItem('token');
};