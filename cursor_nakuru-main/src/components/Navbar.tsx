import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlusCircle, DollarSign, Users, BarChart, CreditCard, BookOpen, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { user, profile, signOut } = useAuth();
  
  const isActive = (path: string) => {
    return location.pathname === path ? 'text-[#2e7d32] border-b-2 border-[#2e7d32]' : 'text-gray-600';
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  // Don't show navbar on login/signup pages
  if (location.pathname === '/login' || location.pathname === '/signup') {
    return null;
  }

  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-[#2e7d32]">hamba</span>
              <span className="text-2xl font-bold text-gray-800">Pay</span>
            </Link>
          </div>
          
          {user && (
            <>
              <div className="hidden md:block">
                <div className="flex space-x-4">
                  <Link to="/" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/')}`}>
                    <Home size={18} className="mr-1" /> Dashboard
                  </Link>
                  <Link to="/add-expense" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/add-expense')}`}>
                    <PlusCircle size={18} className="mr-1" /> Add Expense
                  </Link>
                  <Link to="/payment" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/payment')}`}>
                    <DollarSign size={18} className="mr-1" /> Payments
                  </Link>
                  <Link to="/worker-payout" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/worker-payout')}`}>
                    <Users size={18} className="mr-1" /> Workers
                  </Link>
                  <Link to="/analytics" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/analytics')}`}>
                    <BarChart size={18} className="mr-1" /> Analytics
                  </Link>
                  <Link to="/credit-profile" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/credit-profile')}`}>
                    <CreditCard size={18} className="mr-1" /> Credit
                  </Link>
                  <Link to="/educate" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center ${isActive('/educate')}`}>
                    <BookOpen size={18} className="mr-1" /> Learn
                  </Link>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <User size={18} className="text-gray-600" />
                  <span className="text-sm text-gray-700">
                    {profile?.full_name || user.email}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
                >
                  <LogOut size={18} className="mr-1" />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;