import React from 'react';
import { X } from 'lucide-react';

const FilterModal = ({ filters, setFilters, onClose }) => {
  const handleInputChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCheckboxChange = (field) => {
    setFilters(prev => ({
      ...prev,
      [field]: !prev[field],
      // Ensure only one of gainers/losers can be selected
      ...(field === 'showGainersOnly' && !prev[field] ? { showLosersOnly: false } : {}),
      ...(field === 'showLosersOnly' && !prev[field] ? { showGainersOnly: false } : {})
    }));
  };

  const clearFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      minMarketCap: '',
      maxMarketCap: '',
      showGainersOnly: false,
      showLosersOnly: false
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Filter Cryptocurrencies
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Price Range ($)
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                placeholder="Min price"
                value={filters.minPrice}
                onChange={(e) => handleInputChange('minPrice', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="number"
                placeholder="Max price"
                value={filters.maxPrice}
                onChange={(e) => handleInputChange('maxPrice', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          {/* Market Cap Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Market Cap Range ($)
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                placeholder="Min market cap"
                value={filters.minMarketCap}
                onChange={(e) => handleInputChange('minMarketCap', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <input
                type="number"
                placeholder="Max market cap"
                value={filters.maxMarketCap}
                onChange={(e) => handleInputChange('maxMarketCap', e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          {/* Performance Filters */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Performance (24h)
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.showGainersOnly}
                  onChange={() => handleCheckboxChange('showGainersOnly')}
                  className="h-4 w-4 text-crypto-blue border-gray-300 dark:border-gray-600 rounded focus:ring-crypto-blue"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Show only gainers
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.showLosersOnly}
                  onChange={() => handleCheckboxChange('showLosersOnly')}
                  className="h-4 w-4 text-crypto-blue border-gray-300 dark:border-gray-600 rounded focus:ring-crypto-blue"
                />
                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Show only losers
                </span>
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={clearFilters}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Clear All
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-crypto-blue rounded-lg hover:bg-blue-600"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
