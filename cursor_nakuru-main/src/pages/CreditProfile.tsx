import React, { useState, useEffect } from 'react';
import { ArrowLeft, CreditCard, Download, TrendingUp, AlertTriangle, CheckCircle, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchTransactions } from '../lib/api';
import type { Transaction } from '../types';
const CreditProfile: React.FC = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-[#2e7d32] mx-auto mb-4" />
          <p className="text-gray-600">Loading credit profile...</p>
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

  // Calculate credit score based on real data
  const totalTransactions = transactions.length;
  const completedTransactions = transactions.filter(t => t.status === 'completed').length;
  const paymentReliability = totalTransactions > 0 ? Math.round(completedTransactions / totalTransactions * 100) : 0;
  
  // Calculate credit score (base score + reliability bonus)
  const baseScore = 500;
  const reliabilityBonus = Math.min(paymentReliability * 2, 350); // Max 350 bonus
  const creditScore = Math.min(baseScore + reliabilityBonus, 850);
  const maxCreditScore = 850;
  const loanLimit = Math.min(creditScore * 300, 500000); // KSH
  // Calculate score color and loan eligibility
  const getScoreColor = () => {
    if (creditScore >= 700) return 'text-green-600';
    if (creditScore >= 600) return 'text-yellow-600';
    return 'text-red-600';
  };
  const getLoanEligibility = () => {
    if (creditScore >= 700) return {
      status: 'Excellent',
      message: 'You qualify for our best rates and highest loan amounts.'
    };
    if (creditScore >= 600) return {
      status: 'Good',
      message: 'You qualify for standard loans with competitive rates.'
    };
    if (creditScore >= 500) return {
      status: 'Fair',
      message: 'You qualify for smaller loans with higher interest rates.'
    };
    return {
      status: 'Poor',
      message: 'You currently do not qualify for loans. Improve your score by completing more transactions.'
    };
  };
  const loanEligibility = getLoanEligibility();
  return <div>
      <div className="flex items-center mb-6">
        <Link to="/" className="mr-4 text-[#2e7d32] hover:underline flex items-center">
          <ArrowLeft size={18} className="mr-1" /> Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Credit Profile</h1>
      </div>
      <div className="bg-gradient-to-r from-[#1a237e] to-[#311b92] text-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold mb-2">Farm Credit Score</h2>
            <p className="text-sm opacity-80 mb-4">
              Your farm's payment history builds your loan power.
            </p>
            <div className="flex items-center">
              <span className={`text-4xl font-bold ${getScoreColor()}`}>
                {creditScore}
              </span>
              <span className="text-sm opacity-70 ml-2">
                / {maxCreditScore}
              </span>
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <div className="flex items-center">
                <CreditCard className="h-6 w-6 mr-2" />
                <span className="font-medium">
                  Loan Limit: KSH {loanLimit.toLocaleString()}
                </span>
              </div>
              <div className="mt-2 text-sm">
                <span className={`inline-flex items-center px-2 py-1 rounded ${loanEligibility.status === 'Excellent' ? 'bg-green-100 text-green-800' : loanEligibility.status === 'Good' ? 'bg-blue-100 text-blue-800' : loanEligibility.status === 'Fair' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                  {loanEligibility.status} Credit
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-700">
              Total Transactions
            </h3>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {totalTransactions}
            </span>
          </div>
          <p className="text-sm text-gray-600">
            More transactions help build your credit history.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-700">
              Payment Reliability
            </h3>
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {paymentReliability}%
            </span>
          </div>
          <p className="text-sm text-gray-600">
            Higher reliability leads to better loan terms.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-700">Credit Report</h3>
            <button className="text-blue-600 hover:text-blue-800 flex items-center text-sm">
              <Download size={14} className="mr-1" /> Download
            </button>
          </div>
          <p className="text-sm text-gray-600">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Loan Eligibility
        </h2>
        <div className="flex items-start mb-4">
          {loanEligibility.status === 'Excellent' || loanEligibility.status === 'Good' ? <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5" /> : <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2 mt-0.5" />}
          <div>
            <h3 className="font-medium text-gray-800">
              {loanEligibility.status} Credit Standing
            </h3>
            <p className="text-gray-600 mt-1">{loanEligibility.message}</p>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="font-medium text-gray-800 mb-2">
            Available Loan Products:
          </h3>
          <ul className="space-y-2">
            <li className="flex items-center">
              <TrendingUp className="h-4 w-4 text-green-500 mr-2" />
              <span>Farm Equipment Loan - Up to KSH 150,000</span>
            </li>
            <li className="flex items-center">
              <TrendingUp className="h-4 w-4 text-green-500 mr-2" />
              <span>Seasonal Planting Loan - Up to KSH 75,000</span>
            </li>
            <li className="flex items-center">
              <TrendingUp className="h-4 w-4 text-green-500 mr-2" />
              <span>Farm Expansion Loan - Up to KSH 250,000</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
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
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Credit Impact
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
                        Completed
                      </span> : <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Pending
                      </span>}
                  </td>
                  <td className="py-3 px-4 text-sm">
                    {transaction.status === 'completed' ? <span className="text-green-600">+5 points</span> : <span className="text-gray-500">Pending</span>}
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default CreditProfile;