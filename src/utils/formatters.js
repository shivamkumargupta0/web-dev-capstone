/**
 * Format a large number into human-readable abbreviated form
 * @param {number} n - Number to format
 * @returns {string} Formatted string (e.g., "1.4B", "3.2M", "45K")
 */
export const formatNumber = (n) => {
  if (!n && n !== 0) return 'N/A';
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(0) + 'K';
  return n.toString();
};

/**
 * Get weather emoji based on weather code
 * @param {number} code - OpenWeatherMap weather condition code
 * @returns {string} Weather emoji
 */
export const getWeatherIcon = (code) => {
  if (!code) return '🌡️';
  if (code < 300) return '⛈️';
  if (code < 400) return '🌦️';
  if (code < 600) return '🌧️';
  if (code < 700) return '❄️';
  if (code < 800) return '🌫️';
  if (code === 800) return '☀️';
  return '⛅';
};

/** Color palette for chart regions */
export const REGION_COLORS = [
  '#F5A623',
  '#00C9A7',
  '#FF6B6B',
  '#4ECDC4',
  '#A8E6CF',
  '#74B9FF',
  '#FDA7DF',
  '#FFEAA7',
];

/** Sort options for country listing */
export const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
  { value: 'pop-desc', label: 'Population ↓' },
  { value: 'pop-asc', label: 'Population ↑' },
  { value: 'area-desc', label: 'Area ↓' },
  { value: 'area-asc', label: 'Area ↑' },
];

/**
 * Sort an array of countries by the given sort key
 * @param {Array} countries - Array of country objects
 * @param {string} sortKey - Sort key from SORT_OPTIONS
 * @returns {Array} Sorted copy of the array
 */
export const sortCountries = (countries, sortKey) => {
  const sorted = [...countries];
  switch (sortKey) {
    case 'name-asc':
      return sorted.sort((a, b) => a.name.common.localeCompare(b.name.common));
    case 'name-desc':
      return sorted.sort((a, b) => b.name.common.localeCompare(a.name.common));
    case 'pop-desc':
      return sorted.sort((a, b) => (b.population || 0) - (a.population || 0));
    case 'pop-asc':
      return sorted.sort((a, b) => (a.population || 0) - (b.population || 0));
    case 'area-desc':
      return sorted.sort((a, b) => (b.area || 0) - (a.area || 0));
    case 'area-asc':
      return sorted.sort((a, b) => (a.area || 0) - (b.area || 0));
    default:
      return sorted;
  }
};
