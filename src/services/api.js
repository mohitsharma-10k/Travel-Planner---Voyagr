import axios from 'axios';

const apiKeys = {
  unsplash: import.meta.env.VITE_UNSPLASH_KEY,
  openWeather: import.meta.env.VITE_OPENWEATHER_KEY,
  openTripMap: import.meta.env.VITE_OPENTRIPMAP_KEY,
  exchangeRate: import.meta.env.VITE_EXCHANGERATE_KEY,
};

// 1. Unsplash API - Search destination images
export const fetchDestinationImages = async (query) => {
  if (!apiKeys.unsplash) {
    console.warn('Unsplash API key missing. Using mock images.');
    return null;
  }
  try {
    const response = await axios.get(`https://api.unsplash.com/search/photos`, {
      params: { query, per_page: 5, orientation: 'landscape' },
      headers: { Authorization: `Client-ID ${apiKeys.unsplash}` },
    });
    return response.data.results.map((img) => img.urls.regular);
  } catch (error) {
    console.error('Error fetching from Unsplash:', error);
    return null;
  }
};

// 2. OpenWeatherMap API - Current weather
export const fetchWeather = async (lat, lon) => {
  if (!apiKeys.openWeather) {
    console.warn('OpenWeather API key missing. Using mock weather.');
    return { temp: 28, description: 'Sunny' };
  }
  try {
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
      params: { lat, lon, appid: apiKeys.openWeather, units: 'metric' },
    });
    return {
      temp: Math.round(response.data.main.temp),
      description: response.data.weather[0].main,
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    return { temp: 28, description: 'Sunny' };
  }
};

// 3. OpenTripMap API - Places of Interest
export const fetchAttractions = async (lat, lon) => {
  if (!apiKeys.openTripMap) {
    console.warn('OpenTripMap API key missing. Using mock attractions.');
    return null;
  }
  try {
    const response = await axios.get(
      `https://api.opentripmap.com/0.1/en/places/radius`,
      { params: { radius: 10000, lon, lat, apikey: apiKeys.openTripMap, format: 'json', limit: 5 } }
    );
    return response.data.filter(p => p.name).map(p => p.name);
  } catch (error) {
    console.error('Error fetching attractions:', error);
    return null;
  }
};

// 4. ExchangeRate API
export const fetchExchangeRates = async (base = 'INR') => {
  if (!apiKeys.exchangeRate) {
    console.warn('ExchangeRate API key missing. Using mock rates.');
    return { USD: 0.012, EUR: 0.011, GBP: 0.0094 };
  }
  try {
    const response = await axios.get(`https://v6.exchangerate-api.com/v6/${apiKeys.exchangeRate}/latest/${base}`);
    return response.data.conversion_rates;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    return { USD: 0.012, EUR: 0.011, GBP: 0.0094 };
  }
};
