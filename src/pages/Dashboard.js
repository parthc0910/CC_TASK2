import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, TrendingUp, TrendingDown, Heart, HeartOff } from 'lucide-react';
import { cryptoAPI } from '../services/cryptoAPI';
import { useWatchlist } from '../context/WatchlistContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';
import FilterModal from '../components/FilterModal';

const Dashboard = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('market_cap_desc');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    minMarketCap: '',
    maxMarketCap: '',
    showGainersOnly: false,
    showLosersOnly: false
  });
  
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const coinsPerPage = 50;

  useEffect(() => {
    fetchCoins();
  }, [currentPage, sortBy]);

  const fetchCoins = async () => {
    try {
      setLoading(true);
      const data = await cryptoAPI.getCoinsMarkets(currentPage, coinsPerPage, sortBy);
      setCoins(data);
    } catch (error) {
      console.error('Error fetching coins:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWatchlist = (coin, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isInWatchlist(coin.id)) {
      removeFromWatchlist(coin.id);
    } else {
      addToWatchlist(coin);
    }
  };

  const formatNumber = (num) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num?.toFixed(2)}`;
  };

  const formatPrice = (price) => {
    if (price < 1) return `$${price?.toFixed(6)}`;
    return `$${price?.toFixed(2)}`;
  };

  const getFilteredCoins = () => {
    let filtered = coins;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(coin =>
        coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Price filters
    if (filters.minPrice) {
      filtered = filtered.filter(coin => coin.current_price >= parseFloat(filters.minPrice));
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(coin => coin.current_price <= parseFloat(filters.maxPrice));
    }

    // Market cap filters
    if (filters.minMarketCap) {
      filtered = filtered.filter(coin => coin.market_cap >= parseFloat(filters.minMarketCap));
    }
    if (filters.maxMarketCap) {
      filtered = filtered.filter(coin => coin.market_cap <= parseFloat(filters.maxMarketCap));
    }

    // Gainers/Losers filters
    if (filters.showGainersOnly) {
      filtered = filtered.filter(coin => coin.price_change_percentage_24h > 0);
    }
    if (filters.showLosersOnly) {
      filtered = filtered.filter(coin => coin.price_change_percentage_24h < 0);
    }

    return filtered;
  };

  const filteredCoins = getFilteredCoins();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Cryptocurrency Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track real-time cryptocurrency prices and market data
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search cryptocurrencies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-crypto-blue focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-crypto-blue"
          >
            <option value="market_cap_desc">Market Cap (High to Low)</option>
            <option value="market_cap_asc">Market Cap (Low to High)</option>
            <option value="volume_desc">Volume (High to Low)</option>
            <option value="price_change_percentage_24h_desc">24h Change (High to Low)</option>
            <option value="price_change_percentage_24h_asc">24h Change (Low to High)</option>
          </select>

          <button
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 px-3 py-2 bg-crypto-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Coins Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Coin
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  24h Change
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Market Cap
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Volume
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredCoins.map((coin) => (
                <tr
                  key={coin.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {coin.market_cap_rank}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Link to={`/coin/${coin.id}`} className="flex items-center space-x-3">
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="h-8 w-8 rounded-full"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {coin.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 uppercase">
                          {coin.symbol}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {formatPrice(coin.current_price)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`flex items-center text-sm font-medium ${
                      coin.price_change_percentage_24h >= 0
                        ? 'text-crypto-green'
                        : 'text-crypto-red'
                    }`}>
                      {coin.price_change_percentage_24h >= 0 ? (
                        <TrendingUp className="h-4 w-4 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 mr-1" />
                      )}
                      {Math.abs(coin.price_change_percentage_24h)?.toFixed(2)}%
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {formatNumber(coin.market_cap)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {formatNumber(coin.total_volume)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={(e) => handleWatchlist(coin, e)}
                      className={`p-2 rounded-lg transition-colors ${
                        isInWatchlist(coin.id)
                          ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                          : 'text-gray-400 hover:text-red-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      {isInWatchlist(coin.id) ? (
                        <Heart className="h-5 w-5 fill-current" />
                      ) : (
                        <HeartOff className="h-5 w-5" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        hasNextPage={coins.length === coinsPerPage}
      />

      {/* Filter Modal */}
      {showFilters && (
        <FilterModal
          filters={filters}
          setFilters={setFilters}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
