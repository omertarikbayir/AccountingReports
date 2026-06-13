import { FinancialData } from '../types';

export const mockFinancialData: FinancialData[] = [
  { date: '2026-01-01', revenue: 125000, expenses: 78000, profit: 47000, currency: 'USD' },
  { date: '2026-02-01', revenue: 142000, expenses: 82000, profit: 60000, currency: 'USD' },
  { date: '2026-03-01', revenue: 138500, expenses: 91000, profit: 47500, currency: 'USD' },
  { date: '2026-04-01', revenue: 165000, expenses: 95000, profit: 70000, currency: 'EUR' },
  { date: '2026-05-01', revenue: 189000, expenses: 102000, profit: 87000, currency: 'TRY' },
];

export const fetchFinancialData = async (startDate: string, endDate: string): Promise<FinancialData[]> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockFinancialData.filter(d => d.date >= startDate && d.date <= endDate);
};

export const convertCurrency = (amount: number, from: string, to: string): number => {
  const rates: any = { USD: 1, EUR: 0.92, TRY: 32.5 };
  return Math.round((amount / rates[from]) * rates[to]);
};
