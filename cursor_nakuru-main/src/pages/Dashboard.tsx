import React, { useState, useEffect } from 'react';
import { Loader } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import ActionButton from '../components/ActionButton';
import { useAuth } from '../contexts/AuthContext';
import { fetchExpenses, fetchTransactions, fetchWorkers } from '../lib/api';
import { calculateTotals } from '../types';
import type { Expense, Transaction, Worker } from '../types';

const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!user) return;

      try {
        setLoading(true);
        const [expensesData, transactionsData, workersData] = await Promise.all([
          fetchExpenses(user.id),
          fetchTransactions(user.id),
          fetchWorkers(user.id)
        ]);

        setExpenses(expensesData);
        setTransactions(transactionsData);
        setWorkers(workersData);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-[#2e7d32] mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {error}
      </div>
    );
  }

  const {
    totalIncome,
    totalExpenses,
    workersPayment,
    predictedProfit
  } = calculateTotals(expenses, transactions, workers);

  const displayName = profile?.full_name || user?.email?.split('@')[0] || 'Farmer';

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, {displayName} 👨🏾‍🌾
        </h1>
        <div className="bg-[#2e7d32] text-white px-4 py-2 rounded-md">
          Today: {new Date().toLocaleDateString()}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Total Income" value={totalIncome} type="income" />
        <SummaryCard title="Total Expenses" value={totalExpenses} type="expense" />
        <SummaryCard title="Predicted Profit (AI)" value={predictedProfit} type="profit" />
      </div>
      
      <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4">
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ActionButton title="Add Expense" description="Record farm inputs and costs" icon="expense" to="/add-expense" />
        <ActionButton title="Receive Payment" description="Record payments from buyers" icon="payment" to="/payment" />
        <ActionButton title="Pay Workers" description="Pay your farm workers instantly" icon="workers" to="/worker-payout" />
        <ActionButton title="Analytics" description="View farm performance reports" icon="analytics" to="/analytics" />
      </div>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mt-8">
        <h3 className="text-lg font-semibold text-blue-800">
          AI Farm Assistant
        </h3>
        <p className="text-blue-700 mt-2">
          {expenses.length === 0 && transactions.length === 0 ? (
            "Welcome to your farm management dashboard! Start by adding your first expense or recording a payment to see personalized insights."
          ) : (
            "Based on your recent expenses and income, consider investing in more drought-resistant seeds for the next season to increase your yield by up to 15%."
          )}
        </p>
      </div>
    </div>
  );
};
export default Dashboard;