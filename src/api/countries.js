import axios from 'axios';

const COUNTRIES_BASE = 'https://restcountries.com/v3.1';

const countriesApi = axios.create({
  baseURL: COUNTRIES_BASE,
  timeout: 15000,
});

/**
 * Fetch all countries with selected fields (max 10 fields allowed by API)
 * Core fields for cards + dashboard: name, capital, population, region, flags, cca3, flag, currencies, languages, area
 * @returns {Promise<Array>} Array of country objects
 */
export const fetchAllCountries = async () => {
  const { data } = await countriesApi.get('/all', {
    params: {
      fields: 'name,capital,population,region,flags,cca3,flag,currencies,languages,area',
    },
  });
  return data;
};

/**
 * Fetch full details for a single country by cca3 code (all fields, no limit)
 * @param {string} code - Country cca3 code
 * @returns {Promise<Object>}
 */
export const getCountryByCode = async (code) => {
  const { data } = await countriesApi.get(`/alpha/${code}`);
  return Array.isArray(data) ? data[0] : data;
};

/**
 * Search countries by name
 * @param {string} name - Country name to search
 * @returns {Promise<Array>}
 */
export const searchCountriesByName = async (name) => {
  const { data } = await countriesApi.get(`/name/${encodeURIComponent(name)}`);
  return data;
};
