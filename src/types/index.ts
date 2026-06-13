export interface FinancialData {
  date: string;
  revenue: number;
  expenses: number;
  profit: number;
  currency: 'USD' | 'EUR' | 'TRY';
}

export interface ReportField {
  id: string;
  label: string;
  enabled: boolean;
}

export type UserRole = 'admin' | 'analyst' | 'viewer';

export interface User {
  id: number;
  name: string;
  role: UserRole;
}
