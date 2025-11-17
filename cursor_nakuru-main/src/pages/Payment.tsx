import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Clock, DollarSign, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchTransactions, createTransaction } from '../lib/api';
import type { Transaction } from '../types';
const Payment: React.FC = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [formData, setFormData] = useState({
    buyerName: '',
    amount: 0
  });
  const [paymentStatus, setPaymentStatus] = useState<null | 'processing' | 'success' | 'error'>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTransactions = async () => {
      if (!user) return;

      try {
        setLoading(true);
        const transactionsData = await fetchTransactions(user.id);
        setTransactions(transactionsData);
      } catch (err) {
        console.error('Error loading transactions:', err);
        setError('Failed to load transactions');
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, [user]);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'buyerName' ? value : Number(value)
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      setPaymentStatus('processing');
      setError(null);

      const transactionData = {
        user_id: user.id,
        buyer_name: formData.buyerName,
        amount: formData.amount,
        date: new Date().toISOString().split('T')[0],
        status: 'completed' as const
      };

      const createdTransaction = await createTransaction(transactionData);
      if (createdTransaction) {
        setTransactions([createdTransaction, ...transactions]);
        setFormData({
          buyerName: '',
          amount: 0
        });
        setPaymentStatus('success');
        // Reset status after 3 seconds
        setTimeout(() => setPaymentStatus(null), 3000);
      } else {
        setPaymentStatus('error');
        setError('Failed to record payment');
      }
    } catch (err) {
      console.error('Error creating transaction:', err);
      setPaymentStatus('error');
      setError('Failed to record payment');
    }
  };
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-[#2e7d32] mx-auto mb-4" />
          <p className="text-gray-600">Loading transactions...</p>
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
        <h1 className="text-2xl font-bold text-gray-800">Receive Payment</h1>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}
      {paymentStatus === 'processing' && <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-6 flex items-center">
          <Clock size={18} className="mr-2 animate-pulse" />
          <p>Processing payment...</p>
        </div>}
      {paymentStatus === 'success' && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6 flex items-center">
          <Check size={18} className="mr-2" />
          <p>Payment received successfully! ✅</p>
        </div>}
      {paymentStatus === 'error' && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          <p>Error processing payment. Please try again.</p>
        </div>}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Receive New Payment
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="buyerName" className="block text-sm font-medium text-gray-700 mb-1">
                Buyer Name
              </label>
              <input type="text" id="buyerName" name="buyerName" value={formData.buyerName} onChange={handleInputChange} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent" required disabled={paymentStatus === 'processing'} />
            </div>
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                Amount (KSH)
              </label>
              <input type="number" id="amount" name="amount" min="0" step="0.01" value={formData.amount} onChange={handleInputChange} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2e7d32] focus:border-transparent" required disabled={paymentStatus === 'processing'} />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" className="bg-[#1976d2] hover:bg-[#1565c0] text-white px-4 py-2 rounded-md flex items-center" disabled={paymentStatus === 'processing'}>
              <DollarSign size={18} className="mr-1" />
              {paymentStatus === 'processing' ? 'Processing...' : 'Receive Payment'}
            </button>
          </div>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Payment History
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Date
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Buyer
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Amount
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(transaction => <tr key={transaction.id} className="border-b">
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {transaction.date}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {transaction.buyer_name}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    KSH {transaction.amount.toFixed(0)}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    {transaction.status === 'completed' ? <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <Check size={14} className="mr-1" /> Completed
                      </span> : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <Clock size={14} className="mr-1" /> Pending
                      </span>}
                  </td>
                </tr>)}
            </tbody>
            <tfoot>
              <tr className="bg-gray-50">
                <td colSpan={2} className="py-3 px-4 text-sm font-medium text-gray-700 text-right">
                  Total:
                </td>
                <td colSpan={2} className="py-3 px-4 text-sm font-bold text-gray-800">
                  KSH
                  {transactions.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.amount, 0).toFixed(0)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};
export default Payment;