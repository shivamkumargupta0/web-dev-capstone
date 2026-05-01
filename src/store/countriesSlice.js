import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAllCountries } from '../api/countries';

// Async thunk to fetch countries from REST Countries API
export const loadCountries = createAsyncThunk(
  'countries/loadCountries',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchAllCountries();
      return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to load countries.');
    }
  }
);

// Load persisted favorites from localStorage
const loadPersistedFavorites = () => {
  try {
    const saved = localStorage.getItem('globescope_favorites');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

// Load persisted dark mode from localStorage
const loadPersistedDarkMode = () => {
  try {
    const saved = localStorage.getItem('globescope_darkmode');
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
  } catch {
    return true;
  }
};

const initialState = {
  countries: [],
  favorites: loadPersistedFavorites(),
  selectedCountry: null,
  darkMode: loadPersistedDarkMode(),
  loading: false,
  error: '',
};

const countriesSlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {
    addFavorite(state, action) {
      const country = action.payload;
      if (!state.favorites.find((f) => f.cca3 === country.cca3)) {
        state.favorites.push(country);
        localStorage.setItem('globescope_favorites', JSON.stringify(state.favorites));
      }
    },
    removeFavorite(state, action) {
      const cca3 = action.payload;
      state.favorites = state.favorites.filter((f) => f.cca3 !== cca3);
      localStorage.setItem('globescope_favorites', JSON.stringify(state.favorites));
    },
    setSelectedCountry(state, action) {
      state.selectedCountry = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
      localStorage.setItem('globescope_darkmode', JSON.stringify(state.darkMode));
    },
    clearError(state) {
      state.error = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCountries.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(loadCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.countries = action.payload;
      })
      .addCase(loadCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load countries.';
      });
  },
});

export const {
  addFavorite,
  removeFavorite,
  setSelectedCountry,
  toggleDarkMode,
  clearError,
} = countriesSlice.actions;

export default countriesSlice.reducer;
