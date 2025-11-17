// Updated types for Supabase integration
export interface Expense {
  id: number;
  user_id: string;
  name: string;
  quantity: number;
  cost: number;
  date: string;
  created_at?: string;
}

export interface Worker {
  id: number;
  user_id: string;
  name: string;
  role: string;
  amount: number;
  phone: string;
  created_at?: string;
}

export interface Transaction {
  id: number;
  user_id: string;
  buyer_name: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
  created_at?: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
  };
}

export interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithMagicLink: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
}

// Helper function to calculate totals
export interface Totals {
  totalIncome: number;
  totalExpenses: number;
  workersPayment: number;
  predictedProfit: number;
}

export const calculateTotals = (
  expenses: Expense[],
  transactions: Transaction[],
  workers: Worker[]
): Totals => {
  const totalIncome = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.cost, 0);
  const workersPayment = workers.reduce((sum, worker) => sum + worker.amount, 0);
  const predictedProfit = totalIncome - totalExpenses - workersPayment;
  
  return {
    totalIncome,
    totalExpenses,
    workersPayment,
    predictedProfit
  };
};

