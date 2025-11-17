import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Users, Smartphone, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchWorkers } from '../lib/api';
import type { Worker } from '../types';
const WorkerPayout: React.FC = () => {
  const { user } = useAuth();
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [selectedWorkers, setSelectedWorkers] = useState<number[]>([]);
  const [paymentStatus, setPaymentStatus] = useState<null | 'processing' | 'success' | 'error' | 'backend-processing'>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadWorkers = async () => {
      if (!user) return;

      try {
        setLoading(true);
        const workersData = await fetchWorkers(user.id);
        setWorkers(workersData);
      } catch (err) {
        console.error('Error loading workers:', err);
        setError('Failed to load workers');
      } finally {
        setLoading(false);
      }
    };

    loadWorkers();
  }, [user]);
  const handleSelectWorker = (workerId: number) => {
    if (selectedWorkers.includes(workerId)) {
      setSelectedWorkers(selectedWorkers.filter(id => id !== workerId));
    } else {
      setSelectedWorkers([...selectedWorkers, workerId]);
    }
  };
  const handleSelectAll = () => {
    if (selectedWorkers.length === workers.length) {
      setSelectedWorkers([]);
    } else {
      setSelectedWorkers(workers.map(worker => worker.id));
    }
  };
  const handlePayWorkers = () => {
    if (selectedWorkers.length === 0) return;
    // Show backend processing message
    setPaymentStatus('backend-processing');
    // Simulate API call to backend payment system
    setTimeout(() => {
      setPaymentStatus('processing');
      // Simulate mobile money processing
      setTimeout(() => {
        setPaymentStatus('success');
        // Reset status after 3 seconds
        setTimeout(() => {
          setPaymentStatus(null);
          setSelectedWorkers([]);
        }, 3000);
      }, 2000);
    }, 1500);
  };
  const totalAmount = workers.filter(worker => selectedWorkers.includes(worker.id)).reduce((sum, worker) => sum + worker.amount, 0);
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-[#2e7d32] mx-auto mb-4" />
          <p className="text-gray-600">Loading workers...</p>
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
        <h1 className="text-2xl font-bold text-gray-800">Pay Workers</h1>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}
      {paymentStatus === 'backend-processing' && <div className="bg-purple-50 border border-purple-200 text-purple-700 px-4 py-3 rounded mb-6 flex items-center">
          <Loader size={18} className="mr-2 animate-spin" />
          <p>Connecting to M-Pesa payment gateway...</p>
        </div>}
      {paymentStatus === 'processing' && <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-6 flex items-center">
          <Smartphone size={18} className="mr-2 animate-pulse" />
          <p>Processing mobile money payments via M-Pesa...</p>
        </div>}
      {paymentStatus === 'success' && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6 flex items-center">
          <Check size={18} className="mr-2" />
          <p>
            Workers paid successfully via M-Pesa! ✅ SMS notifications sent to
            workers.
          </p>
        </div>}
      {paymentStatus === 'error' && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          <p>Error processing payments. Please try again.</p>
        </div>}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Workers List</h2>
          <div className="flex items-center">
            <button onClick={handleSelectAll} className="text-[#2e7d32] hover:underline mr-4">
              {selectedWorkers.length === workers.length ? 'Deselect All' : 'Select All'}
            </button>
            <button onClick={handlePayWorkers} disabled={selectedWorkers.length === 0 || paymentStatus !== null} className={`${selectedWorkers.length === 0 || paymentStatus !== null ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#7b1fa2] hover:bg-[#6a1b9a]'} text-white px-4 py-2 rounded-md flex items-center`}>
              <Smartphone size={18} className="mr-1" />
              {paymentStatus !== null ? 'Processing...' : 'Pay Selected Workers via M-Pesa'}
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500 w-10">
                  <input type="checkbox" checked={selectedWorkers.length === workers.length && workers.length > 0} onChange={handleSelectAll} className="rounded text-[#7b1fa2] focus:ring-[#7b1fa2]" disabled={paymentStatus !== null} />
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Name
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Role
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Phone
                </th>
                <th className="py-2 px-4 text-left text-sm font-medium text-gray-500">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {workers.map(worker => <tr key={worker.id} className="border-b">
                  <td className="py-3 px-4">
                    <input type="checkbox" checked={selectedWorkers.includes(worker.id)} onChange={() => handleSelectWorker(worker.id)} className="rounded text-[#7b1fa2] focus:ring-[#7b1fa2]" disabled={paymentStatus !== null} />
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {worker.name}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {worker.role}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    {worker.phone}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-800">
                    KSH {worker.amount.toFixed(0)}
                  </td>
                </tr>)}
            </tbody>
            <tfoot>
              <tr className="bg-gray-50">
                <td colSpan={4} className="py-3 px-4 text-sm font-medium text-gray-700 text-right">
                  Total Selected:
                </td>
                <td className="py-3 px-4 text-sm font-bold text-gray-800">
                  KSH {totalAmount.toFixed(0)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-5 mt-8">
        <h3 className="text-lg font-semibold text-purple-800">
          M-Pesa Integration
        </h3>
        <p className="text-purple-700 mt-2">
          Workers are paid instantly via M-Pesa's secure mobile money platform.
          Payments are processed directly to their mobile money accounts for
          immediate access. Each worker will receive an SMS notification upon
          successful payment.
        </p>
      </div>
    </div>
  );
};
export default WorkerPayout;