import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import Payment from './pages/Payment';
import WorkerPayout from './pages/WorkerPayout';
import Analytics from './pages/Analytics';
import CreditProfile from './pages/CreditProfile';
import Education from './pages/Education';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Navbar from './components/Navbar';

export function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#f8f9fa] w-full">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-6">
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              {/* Protected routes */}
              <Route path="/" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/add-expense" element={
                <ProtectedRoute>
                  <AddExpense />
                </ProtectedRoute>
              } />
              <Route path="/payment" element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              } />
              <Route path="/worker-payout" element={
                <ProtectedRoute>
                  <WorkerPayout />
                </ProtectedRoute>
              } />
              <Route path="/analytics" element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              } />
              <Route path="/credit-profile" element={
                <ProtectedRoute>
                  <CreditProfile />
                </ProtectedRoute>
              } />
              <Route path="/educate" element={
                <ProtectedRoute>
                  <Education />
                </ProtectedRoute>
              } />
              
              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}