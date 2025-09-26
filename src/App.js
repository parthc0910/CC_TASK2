import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { WatchlistProvider } from './context/WatchlistContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CoinDetails from './pages/CoinDetails';
import Watchlist from './pages/Watchlist';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <WatchlistProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-crypto-dark transition-colors duration-300">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/coin/:id" element={<CoinDetails />} />
                <Route path="/watchlist" element={<Watchlist />} />
              </Routes>
            </main>
          </div>
        </Router>
      </WatchlistProvider>
    </ThemeProvider>
  );
}

export default App;
