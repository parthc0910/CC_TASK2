import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, TrendingUp, TrendingDown, HeartOff } from 'lucide-react';
import { useWatchlist } from '../context/WatchlistContext';

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();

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

  if (watchlist.length === 0) {
    return (
      <div className="text-center py-12">
        <Heart className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Your Watchlist is Empty
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Start adding cryptocurrencies to track their performance
        </p>
        <Link
          to="/"
          className="inline-flex items-center px-4 py-2 bg-crypto-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Browse Cryptocurrencies
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          My Watchlist
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {watchlist.length} cryptocurrency{watchlist.length > 1 ? 's' : ''} in your watchlist
        </p>
      </div>

      {/* Watchlist Table */}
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
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {watchlist.map((coin, index) => (
                <tr
                  key={coin.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {coin.market_cap_rank || index + 1}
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
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/coin/${coin.id}`}
                        className="text-crypto-blue hover:text-blue-600 text-sm font-medium"
                      >
                        View Details
                      </Link>
                      <button
                        onClick={() => removeFromWatchlist(coin.id)}
                        className="text-red-500 hover:text-red-600 p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        title="Remove from watchlist"
                      >
                        <HeartOff className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Total Coins
          </h3>
          <p className="text-3xl font-bold text-crypto-blue">
            {watchlist.length}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Gainers
          </h3>
          <p className="text-3xl font-bold text-crypto-green">
            {watchlist.filter(coin => coin.price_change_percentage_24h > 0).length}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Losers
          </h3>
          <p className="text-3xl font-bold text-crypto-red">
            {watchlist.filter(coin => coin.price_change_percentage_24h < 0).length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Watchlist;
