import axios from 'axios';

const OWM_BASE = 'https://api.openweathermap.org/data/2.5';

const weatherApi = axios.create({
  baseURL: OWM_BASE,
  timeout: 10000,
});

/**
 * Fetch current weather for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} Weather data
 */
export const fetchWeather = async (city) => {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!apiKey || apiKey === 'your_openweathermap_api_key_here') {
    throw new Error('API_KEY_MISSING');
  }
  const { data } = await weatherApi.get('/weather', {
    params: {
      q: city,
      appid: apiKey,
      units: 'metric',
    },
  });
  return data;
};
