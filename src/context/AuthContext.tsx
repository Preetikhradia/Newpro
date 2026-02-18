import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import type { AuthResponse } from '../types';

interface AuthContextType {
  user: AuthResponse | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  // ✅ UPDATED LOGIN FUNCTION
  const login = async (email: string, password: string) => {
    try {
      const response = await api.post<AuthResponse>('/auth/login', { email, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
      setUser(response.data);
      // Optional: Refresh page to clear old state issues
      // window.location.reload(); 
    } catch (error: any) {
      console.error("Login Error:", error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        alert("Invalid Email or Password. Please try again.");
      } else {
        alert("Login failed. Server might be down or unreachable.");
      }
      throw error; // Re-throw so the Login page knows it failed
    }
  };

  const register = async (name: string, email: string, password: string, role: string) => {
    try {
      await api.post('/auth/register', { name, email, password, role });
      await login(email, password);
    } catch (error: any) {
      if (error.response?.status === 400) {
        alert("Registration Failed: Email already registered!");
      } else {
        alert("Registration failed. Please check your connection.");
      }
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};