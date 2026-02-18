// src/types/index.ts

export interface AuthResponse {
  token: string;
  name: string;
  email: string;
  role: string;
}

export interface User {
  id?: string;
  name: string;
  email: string;
  role: string;
}

export interface Lead {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  notes: string;
  status?: string;
  assignedSalesRep?: string;
}

export interface Customer {
  id?: string; // ✅ Optional (Fixes AddCustomerModal error)
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  assignedRep?: string;
}

export interface Sale {
  id?: string; // ✅ Optional
  customerName: string;
  amount: number;
  status: 'Proposal' | 'Negotiation' | 'Closed-Won' | 'Closed-Lost';
  date: string;
  assignedRep?: string;
}

export interface Task {
  id?: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low'; // Must match mock data exactly
  status: 'Open' | 'In Progress' | 'Completed';
  assignedTo?: string;
}