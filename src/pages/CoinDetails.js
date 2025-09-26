import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, HeartOff, TrendingUp, TrendingDown, Globe, ExternalLink } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { cryptoAPI } from '../services/cryptoAPI';
import { useWatchlist } from '../context/WatchlistContext';
import { useTheme } from '../context/ThemeContext';
import LoadingSpinner from '../components/LoadingSpinner';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const CoinDetails = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartPeriod, setChartPeriod] = useState(7);
  const [chartLoading, setChartLoading] = useState(false);
  
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const { isDark } = useTheme();

  useEffect(() => {
    fetchCoinDetails();
    fetchChartData();
  }, [id]);

  useEffect(() => {
    fetchChartData();
  }, [chartPeriod]);

  const fetchCoinDetails = async () => {
    try {
      setLoading(true);
      const data = await cryptoAPI.getCoinDetails(id);
      setCoin(data);
    } catch (error) {
      console.error('Error fetching coin details:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchChartData = async () => {
    try {
      setChartLoading(true);
      const data = await cryptoAPI.getCoinChart(id, chartPeriod);
      
      const prices = data.prices.map(price => ({
        x: new Date(price[0]),
        y: price[1]
      }));

      setChartData({
        labels: prices.map(price => price.x.toLocaleDateString()),
        datasets: [
          {
            label: `Price (USD)`,
            data: prices.map(price => price.y),
            borderColor: '#3b82f6',
            backgroundColor: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
            fill: true,
            tension: 0.4,
          }
        ]
      });
    } catch (error) {
      console.error('Error fetching chart data:', error);
    } finally {
      setChartLoading(false);
    }
  };

  const handleWatchlist = () => {
    if (!coin) return;
    
    if (isInWatchlist(coin.id)) {
      removeFromWatchlist(coin.id);
    } else {
      addToWatchlist({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        image: coin.image.small,
        current_price: coin.market_data.current_price.usd,
        price_change_percentage_24h: coin.market_data.price_change_percentage_24h,
        market_cap: coin.market_data.market_cap.usd,
        market_cap_rank: coin.market_cap_rank
      });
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

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: isDark ? '#374151' : '#ffffff',
        titleColor: isDark ? '#ffffff' : '#000000',
        bodyColor: isDark ? '#ffffff' : '#000000',
        borderColor: isDark ? '#4b5563' : '#e5e7eb',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        display: true,
        grid: {
          color: isDark ? '#374151' : '#f3f4f6',
        },
        ticks: {
          color: isDark ? '#9ca3af' : '#6b7280',
          maxTicksLimit: 7,
        },
      },
      y: {
        display: true,
        grid: {
          color: isDark ? '#374151' : '#f3f4f6',
        },
        ticks: {
          color: isDark ? '#9ca3af' : '#6b7280',
          callback: function(value) {
            return formatPrice(value);
          },
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!coin) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-400">Coin not found</p>
        <Link to="/" className="text-crypto-blue hover:underline mt-2 inline-block">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center text-crypto-blue hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Dashboard
        </Link>
        
        <button
          onClick={handleWatchlist}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            isInWatchlist(coin.id)
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          {isInWatchlist(coin.id) ? (
            <>
              <Heart className="h-5 w-5 fill-current" />
              <span>Remove from Watchlist</span>
            </>
          ) : (
            <>
              <HeartOff className="h-5 w-5" />
              <span>Add to Watchlist</span>
            </>
          )}
        </button>
      </div>

      {/* Coin Info */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
        <div className="flex items-center space-x-4 mb-6">
          <img
            src={coin.image.large}
            alt={coin.name}
            className="h-16 w-16 rounded-full"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {coin.name}
            </h1>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500 dark:text-gray-400 uppercase text-lg">
                {coin.symbol}
              </span>
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded text-sm">
                #{coin.market_cap_rank}
              </span>
            </div>
          </div>
        </div>

        {/* Price and Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div>
            <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">Current Price</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatPrice(coin.market_data.current_price.usd)}
            </p>
          </div>
          
          <div>
            <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">24h Change</h3>
            <div className={`flex items-center text-lg font-semibold ${
              coin.market_data.price_change_percentage_24h >= 0
                ? 'text-crypto-green'
                : 'text-crypto-red'
            }`}>
              {coin.market_data.price_change_percentage_24h >= 0 ? (
                <TrendingUp className="h-5 w-5 mr-1" />
              ) : (
                <TrendingDown className="h-5 w-5 mr-1" />
              )}
              {Math.abs(coin.market_data.price_change_percentage_24h)?.toFixed(2)}%
            </div>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">Market Cap</h3>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {formatNumber(coin.market_data.market_cap.usd)}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">24h Volume</h3>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {formatNumber(coin.market_data.total_volume.usd)}
            </p>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">24h High</h3>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {formatPrice(coin.market_data.high_24h.usd)}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">24h Low</h3>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {formatPrice(coin.market_data.low_24h.usd)}
            </p>
          </div>

          <div>
            <h3 className="text-sm text-gray-500 dark:text-gray-400 mb-1">Circulating Supply</h3>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {coin.market_data.circulating_supply?.toLocaleString()} {coin.symbol.toUpperCase()}
            </p>
          </div>
        </div>
      </div>

      {/* Price Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Price Chart
          </h2>
          
          <div className="flex space-x-2">
            {[
              { label: '24H', value: 1 },
              { label: '7D', value: 7 },
              { label: '30D', value: 30 },
              { label: '90D', value: 90 },
              { label: '1Y', value: 365 }
            ].map((period) => (
              <button
                key={period.value}
                onClick={() => setChartPeriod(period.value)}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  chartPeriod === period.value
                    ? 'bg-crypto-blue text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-96">
          {chartLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-crypto-blue"></div>
            </div>
          ) : chartData ? (
            <Line data={chartData} options={chartOptions} />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
              Chart data unavailable
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      {coin.description.en && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            About {coin.name}
          </h2>
          <div
            className="prose dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{
              __html: coin.description.en.slice(0, 1000) + 
                (coin.description.en.length > 1000 ? '...' : '')
            }}
          />
        </div>
      )}

      {/* Links */}
      {coin.links && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Links
          </h2>
          <div className="flex flex-wrap gap-3">
            {coin.links.homepage[0] && (
              <a
                href={coin.links.homepage[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>Website</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            
            {coin.links.blockchain_site.filter(site => site).slice(0, 2).map((site, index) => (
              <a
                key={index}
                href={site}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>Explorer</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoinDetails;
