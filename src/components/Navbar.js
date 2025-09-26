import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Heart, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white dark:bg-crypto-darker shadow-lg border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-crypto-blue" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              CryptoDash
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'bg-crypto-blue text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:text-crypto-blue dark:hover:text-crypto-blue'
              }`}
            >
              Dashboard
            </Link>
            
            <Link
              to="/watchlist"
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/watchlist')
                  ? 'bg-crypto-blue text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:text-crypto-blue dark:hover:text-crypto-blue'
              }`}
            >
              <Heart className="h-4 w-4" />
              <span>Watchlist</span>
            </Link>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
