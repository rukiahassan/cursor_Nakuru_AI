import { supabase } from './supabase';
import type { Expense, Worker, Transaction, Profile } from '../types';

// Profile API
export const fetchProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }

  return data;
};

export const updateProfile = async (userId: string, updates: Partial<Profile>): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating profile:', error);
    return null;
  }

  return data;
};

// Expenses API
export const fetchExpenses = async (userId: string): Promise<Expense[]> => {
  const { data, error } = await supabase
    .from('expenses')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    console.error('Error fetching expenses:', error);
    return [];
  }

  return data || [];
};

export const createExpense = async (expense: Omit<Expense, 'id' | 'created_at'>): Promise<Expense | null> => {
  const { data, error } = await supabase
    .from('expenses')
    .insert(expense)
    .select()
    .single();

  if (error) {
    console.error('Error creating expense:', error);
    return null;
  }

  return data;
};

export const updateExpense = async (id: number, updates: Partial<Expense>): Promise<Expense | null> => {
  const { data, error } = await supabase
    .from('expenses')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating expense:', error);
    return null;
  }

  return data;
};

export const deleteExpense = async (id: number): Promise<boolean> => {
  const { error } = await supabase
    .from('expenses')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting expense:', error);
    return false;
  }

  return true;
};

// Workers API
export const fetchWorkers = async (userId: string): Promise<Worker[]> => {
  const { data, error } = await supabase
    .from('workers')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching workers:', error);
    return [];
  }

  return data || [];
};

export const createWorker = async (worker: Omit<Worker, 'id' | 'created_at'>): Promise<Worker | null> => {
  const { data, error } = await supabase
    .from('workers')
    .insert(worker)
    .select()
    .single();

  if (error) {
    console.error('Error creating worker:', error);
    return null;
  }

  return data;
};

export const updateWorker = async (id: number, updates: Partial<Worker>): Promise<Worker | null> => {
  const { data, error } = await supabase
    .from('workers')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating worker:', error);
    return null;
  }

  return data;
};

export const deleteWorker = async (id: number): Promise<boolean> => {
  const { error } = await supabase
    .from('workers')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting worker:', error);
    return false;
  }

  return true;
};

// Transactions API
export const fetchTransactions = async (userId: string): Promise<Transaction[]> => {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false });

  if (error) {
    console.error('Error fetching transactions:', error);
    return [];
  }

  return data || [];
};

export const createTransaction = async (transaction: Omit<Transaction, 'id' | 'created_at'>): Promise<Transaction | null> => {
  const { data, error } = await supabase
    .from('transactions')
    .insert(transaction)
    .select()
    .single();

  if (error) {
    console.error('Error creating transaction:', error);
    return null;
  }

  return data;
};

export const updateTransaction = async (id: number, updates: Partial<Transaction>): Promise<Transaction | null> => {
  const { data, error } = await supabase
    .from('transactions')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating transaction:', error);
    return null;
  }

  return data;
};

export const deleteTransaction = async (id: number): Promise<boolean> => {
  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting transaction:', error);
    return false;
  }

  return true;
};

// Analytics API
export const fetchMonthlyData = async (userId: string, year: number = new Date().getFullYear()) => {
  const { data: expenses, error: expensesError } = await supabase
    .from('expenses')
    .select('cost, date')
    .eq('user_id', userId)
    .gte('date', `${year}-01-01`)
    .lte('date', `${year}-12-31`);

  const { data: transactions, error: transactionsError } = await supabase
    .from('transactions')
    .select('amount, date, status')
    .eq('user_id', userId)
    .gte('date', `${year}-01-01`)
    .lte('date', `${year}-12-31`);

  if (expensesError || transactionsError) {
    console.error('Error fetching analytics data:', expensesError || transactionsError);
    return { expenses: [], transactions: [] };
  }

  return { expenses: expenses || [], transactions: transactions || [] };
};

// Real-time subscriptions
export const subscribeToExpenses = (userId: string, callback: (expenses: Expense[]) => void) => {
  return supabase
    .channel('expenses')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'expenses',
        filter: `user_id=eq.${userId}`
      }, 
      async () => {
        const expenses = await fetchExpenses(userId);
        callback(expenses);
      }
    )
    .subscribe();
};

export const subscribeToTransactions = (userId: string, callback: (transactions: Transaction[]) => void) => {
  return supabase
    .channel('transactions')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'transactions',
        filter: `user_id=eq.${userId}`
      }, 
      async () => {
        const transactions = await fetchTransactions(userId);
        callback(transactions);
      }
    )
    .subscribe();
};

export const subscribeToWorkers = (userId: string, callback: (workers: Worker[]) => void) => {
  return supabase
    .channel('workers')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'workers',
        filter: `user_id=eq.${userId}`
      }, 
      async () => {
        const workers = await fetchWorkers(userId);
        callback(workers);
      }
    )
    .subscribe();
};

