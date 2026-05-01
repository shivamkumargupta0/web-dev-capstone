import axios from 'axios';

const UNSPLASH_BASE = 'https://api.unsplash.com';

const unsplashApi = axios.create({
  baseURL: UNSPLASH_BASE,
  timeout: 10000,
});

/**
 * Search for a landscape photo of a country
 * @param {string} query - Search query (e.g., "India landscape")
 * @returns {Promise<string|null>} URL of the image or null
 */
export const fetchCountryImage = async (query) => {
  const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
  if (!accessKey || accessKey === 'your_unsplash_access_key_here') {
    return null;
  }
  try {
    const { data } = await unsplashApi.get('/search/photos', {
      params: {
        query,
        per_page: 1,
        client_id: accessKey,
      },
    });
    return data.results?.[0]?.urls?.regular || null;
  } catch {
    return null;
  }
};
