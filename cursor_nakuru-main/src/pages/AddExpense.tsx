import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Trash2, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchExpenses, createExpense, deleteExpense } from '../lib/api';
import type { Expense } from '../types';
const AddExpense: React.FC = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [newExpense, setNewExpense] = useState({
    name: '',
    quantity: 1,
    cost: 0
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadExpenses = async () => {
      if (!user) return;

      try {
        setLoading(true);
        const expensesData = await fetchExpenses(user.id);
        setExpenses(expensesData);
      } catch (err) {
        console.error('Error loading expenses:', err);
        setError('Failed to load expenses');
      } finally {
        setLoading(false);
      }
    };

    loadExpenses();
  }, [user]);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setNewExpense({
      ...newExpense,
      [name]: name === 'name' ? value : Number(value)
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      setSubmitting(true);
      setError(null);

      const expenseData = {
        user_id: user.id,
        name: newExpense.name,
        quantity: newExpense.quantity,
        cost: newExpense.cost,
        date: new Date().toISOString().split('T')[0]
      };

      const createdExpense = await createExpense(expenseData);
      if (createdExpense) {
        setExpenses([createdExpense, ...expenses]);
        setNewExpense({
          name: '',
          quantity: 1,
          cost: 0
        });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        setError('Failed to create expense');
      }
    } catch (err) {
      console.error('Error creating expense:', err);
      setError('Failed to create expense');
    } finally {
      setSubmitting(false);
    }
  };
  const handleDeleteExpense = async (id: number) => {
    try {
      const success = await deleteExpense(id);
      if (success) {
        setExpenses(expenses.filter(expense => expense.id !== id));
      } else {
        setError('Failed to delete expense');
      }
    } catch (err) {
      console.error('Error deleting expense:', err);
      setError('Failed to delete expense');
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-[#2e7d32] mx-auto mb-4" />
          <p className="text-gray-600">Loading expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center mb-6">
        <Link to="/" className="mr-4 text-[#2e7d32] hover:underline flex items-center">
          <ArrowLeft size={18} className="mr-1" /> Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Add Expense</h1>
      </div>
      
      {showSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6 flex items-center justify-between">
          <p>Expense added successfully!</p>
          <button onClick={() => setShowSuccess(false)} className="text-green-700">
            ×
          </button>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Add New Expense
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Item Name
              </label>
              <input type="text" id="name" name="name" value={newExpense.name} onChange={handleInputChange} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent" required />
            </div>
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input type="number" id="quantity" name="quantity" min="1" value={newExpense.quantity} onChange={handleInputChange} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent" required />
            </div>
            <div>
              <label htmlFor="cost" className="block text-sm font-medium text-gray-700 mb-1">
                Cost (KSH)
              </label>
              <input type="number" id="cost" name="cost" min="0" step="0.01" value={newExpense.cost} onChange={handleInputChange} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent" required />
            </div>
          </div>
          <div className="flex justify-end">
            <button 
              type="submit" 
              disabled={submitting}
              className="bg-[#2e7d32] hover:bg-[#1b5e20] text-white px-4 py-2 rounded-md flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <Loader className="h-4 w-4 animate-spin mr-1" />
              ) : (
                <Plus size={18} className="mr-1" />
              )}
              {submitting ? 'Saving...' : 'Save Expense'}
            </button>
          </div>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Expenses
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Date
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Item
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Quantity
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Cost
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {expenses.map(expense => <tr key={expense.id} className="border-b">
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {expense.date}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {expense.name}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {expense.quantity}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    KSH {expense.cost.toFixed(0)}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <button onClick={() => handleDeleteExpense(expense.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>)}
            </tbody>
            <tfoot>
              <tr className="bg-gray-50">
                <td colSpan={3} className="py-3 px-4 text-sm font-medium text-gray-700 text-right">
                  Total:
                </td>
                <td colSpan={2} className="py-3 px-4 text-sm font-bold text-gray-800">
                  KSH{' '}
                  {expenses.reduce((sum, expense) => sum + expense.cost, 0).toFixed(0)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};
export default AddExpense;