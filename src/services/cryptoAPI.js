import axios from 'axios';

const BASE_URL = 'https://api.coingecko.com/api/v3';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const cryptoAPI = {
  // Get all coins with pagination
  getCoinsMarkets: async (page = 1, perPage = 50, order = 'market_cap_desc') => {
    try {
      const response = await api.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          page,
          per_page: perPage,
          order,
          sparkline: false,
          price_change_percentage: '24h,7d'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching coins markets:', error);
      throw error;
    }
  },

  // Get coin details
  getCoinDetails: async (id) => {
    try {
      const response = await api.get(`/coins/${id}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
          sparkline: false
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching coin details:', error);
      throw error;
    }
  },

  // Get coin market chart
  getCoinChart: async (id, days = 7) => {
    try {
      const response = await api.get(`/coins/${id}/market_chart`, {
        params: {
          vs_currency: 'usd',
          days,
          interval: days <= 1 ? 'hourly' : 'daily'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching coin chart:', error);
      throw error;
    }
  },

  // Search coins
  searchCoins: async (query) => {
    try {
      const response = await api.get('/search', {
        params: { query }
      });
      return response.data.coins;
    } catch (error) {
      console.error('Error searching coins:', error);
      throw error;
    }
  },

  // Get trending coins
  getTrendingCoins: async () => {
    try {
      const response = await api.get('/search/trending');
      return response.data.coins;
    } catch (error) {
      console.error('Error fetching trending coins:', error);
      throw error;
    }
  },

  // Get global market data
  getGlobalData: async () => {
    try {
      const response = await api.get('/global');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching global data:', error);
      throw error;
    }
  }
};

export default cryptoAPI;
