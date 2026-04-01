import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserCircle, LogOut, FileText, Info, ShieldPlus } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <ShieldPlus className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-gray-900 leading-tight hidden sm:block">GovHealth Egypt</span>
                <span className="text-xs text-gray-500 font-medium hidden sm:block">بوابة الصحة المصرية</span>
              </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors hidden sm:flex items-center gap-1">
              <Info className="w-4 h-4" /> About
            </Link>
            
            {user ? (
              <div className="flex items-center gap-4 ml-4 border-l pl-4 border-gray-200">
                <Link to="/receipts" className="text-gray-600 hover:text-blue-600 flex items-center gap-1" title="My Bookings">
                  <FileText className="w-5 h-5" />
                  <span className="hidden sm:inline">Bookings</span>
                </Link>
                <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                  {user.avatar ? (
                    <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-gray-200" />
                  ) : (
                    <UserCircle className="w-8 h-8 text-gray-400" />
                  )}
                  <span className="font-medium hidden sm:block">{user.fullName.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} className="text-gray-500 hover:text-red-600 transition-colors" title="Logout">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 ml-4">
                <Link to="/login" className="text-blue-600 font-medium hover:text-blue-800 transition-colors">Log in</Link>
                <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm">Sign up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
