import { useState, useEffect } from 'react';

/**
 * Debounce a value by the specified delay
 * @param {*} value - Value to debounce
 * @param {number} delay - Delay in milliseconds (default 400)
 * @returns {*} Debounced value
 */
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
