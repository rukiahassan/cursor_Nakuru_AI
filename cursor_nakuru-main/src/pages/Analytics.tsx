import React, { useState, useEffect } from 'react';
import { ArrowLeft, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from '../contexts/AuthContext';
import { fetchExpenses, fetchTransactions, fetchWorkers, fetchMonthlyData } from '../lib/api';
import { calculateTotals } from '../types';
import type { Expense, Transaction, Worker } from '../types';
const Analytics: React.FC = () => {
  const { user } = useAuth();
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
        console.error('Error loading analytics data:', err);
        setError('Failed to load analytics data');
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
          <p className="text-gray-600">Loading analytics...</p>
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
    predictedProfit
  } = calculateTotals(expenses, transactions, workers);
  // Prepare data for income vs expense chart
  const monthlyData = [{
    name: 'Jan',
    income: 0,
    expenses: 0
  }, {
    name: 'Feb',
    income: 0,
    expenses: 0
  }, {
    name: 'Mar',
    income: 0,
    expenses: 0
  }, {
    name: 'Apr',
    income: 0,
    expenses: 0
  }, {
    name: 'May',
    income: 0,
    expenses: 0
  }, {
    name: 'Jun',
    income: 0,
    expenses: 0
  }, {
    name: 'Jul',
    income: 0,
    expenses: 0
  }, {
    name: 'Aug',
    income: 0,
    expenses: 0
  }, {
    name: 'Sep',
    income: 0,
    expenses: 0
  }, {
    name: 'Oct',
    income: totalIncome,
    expenses: totalExpenses
  }, {
    name: 'Nov',
    income: 0,
    expenses: 0
  }, {
    name: 'Dec',
    income: 0,
    expenses: 0
  }];
  // Prepare data for expense distribution pie chart
  const expenseCategories = expenses.reduce((acc, expense) => {
    const existingCategory = acc.find(cat => cat.name === expense.name);
    if (existingCategory) {
      existingCategory.value += expense.cost;
    } else {
      acc.push({
        name: expense.name,
        value: expense.cost
      });
    }
    return acc;
  }, [] as {
    name: string;
    value: number;
  }[]);
  const COLORS = ['#2e7d32', '#1976d2', '#7b1fa2', '#f57c00', '#d32f2f', '#388e3c'];
  return <div>
      <div className="flex items-center mb-6">
        <Link to="/" className="mr-4 text-[#2e7d32] hover:underline flex items-center">
          <ArrowLeft size={18} className="mr-1" /> Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Farm Analytics</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Total Income
          </h2>
          <p className="text-3xl font-bold text-[#2e7d32]">
            KSH {totalIncome.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Total Expenses
          </h2>
          <p className="text-3xl font-bold text-[#d32f2f]">
            KSH {totalExpenses.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Predicted Profit
          </h2>
          <p className="text-3xl font-bold text-[#1976d2]">
            KSH {predictedProfit.toLocaleString()}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Income vs Expenses (2023)
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5
            }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={value => `KSH ${Number(value).toLocaleString()}`} />
                <Legend />
                <Bar dataKey="income" name="Income" fill="#2e7d32" />
                <Bar dataKey="expenses" name="Expenses" fill="#d32f2f" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Expense Distribution
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expenseCategories} cx="50%" cy="50%" labelLine={true} label={({
                name,
                percent
              }) => `${name}: ${(percent * 100).toFixed(0)}%`} outerRadius={80} fill="#8884d8" dataKey="value">
                  {expenseCategories.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={value => `KSH ${Number(value).toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mt-8">
        <h3 className="text-lg font-semibold text-blue-800">AI Insights</h3>
        <p className="text-blue-700 mt-2">
          {expenses.length === 0 && transactions.length === 0 ? (
            "Start recording your farm expenses and income to see detailed analytics and personalized insights."
          ) : (
            "Based on your current farming patterns, implementing drip irrigation could reduce your water expenses by 30% and increase crop yield by up to 20% in the next harvest season."
          )}
        </p>
      </div>
    </div>;
};
export default Analytics;