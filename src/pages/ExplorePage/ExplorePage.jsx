import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  loadCountries,
  addFavorite,
  removeFavorite,
  setSelectedCountry,
} from '../../store/countriesSlice';
import { useDebounce } from '../../hooks/useDebounce';
import { sortCountries } from '../../utils/formatters';
import SearchBar from '../../components/SearchBar/SearchBar';
import CountryCard from '../../components/CountryCard/CountryCard';
import Pagination from '../../components/Pagination/Pagination';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import EmptyState from '../../components/EmptyState/EmptyState';
import styles from './ExplorePage.module.css';

const PER_PAGE = 20;

export default function ExplorePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { countries, favorites, loading, error } = useSelector((s) => s.countries);

  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('');
  const [sort, setSort] = useState('name-asc');
  const [page, setPage] = useState(1);

  const debouncedQuery = useDebounce(query, 400);

  // Fetch countries on mount if not already loaded
  useEffect(() => {
    if (!countries.length) {
      dispatch(loadCountries());
    }
  }, [dispatch, countries.length]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, region, sort]);

  // Extract unique regions
  const regions = useMemo(
    () => [...new Set(countries.map((c) => c.region).filter(Boolean))].sort(),
    [countries]
  );

  // Filter countries
  const filtered = useMemo(() => {
    const s = debouncedQuery.toLowerCase();
    return countries.filter((c) => {
      const nameMatch = c.name?.common?.toLowerCase().includes(s);
      const capitalMatch = c.capital?.[0]?.toLowerCase().includes(s);
      const regionMatch = !region || c.region === region;
      return (nameMatch || capitalMatch) && regionMatch;
    });
  }, [countries, debouncedQuery, region]);

  // Sort filtered countries
  const sorted = useMemo(() => sortCountries(filtered, sort), [filtered, sort]);

  // Paginate
  const totalPages = Math.ceil(sorted.length / PER_PAGE);
  const paged = useMemo(
    () => sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    [sorted, page]
  );

  // Favorite lookup set
  const favSet = useMemo(
    () => new Set(favorites.map((f) => f.cca3)),
    [favorites]
  );

  const handleSelect = useCallback(
    (country) => {
      dispatch(setSelectedCountry(country));
      navigate(`/details/${encodeURIComponent(country.name.common)}`);
    },
    [dispatch, navigate]
  );

  const handleFav = useCallback(
    (country) => {
      if (favSet.has(country.cca3)) {
        dispatch(removeFavorite(country.cca3));
      } else {
        dispatch(addFavorite(country));
      }
    },
    [favSet, dispatch]
  );

  const handleClearFilters = useCallback(() => {
    setQuery('');
    setRegion('');
    setSort('name-asc');
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          Explore Countries
          <span className={styles.titleAccent}>.</span>
        </h1>
        <p className={styles.subtitle}>
          Discover {countries.length.toLocaleString()} countries worldwide — search, filter, and save your favorites
        </p>
      </div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        region={region}
        onRegionChange={setRegion}
        sort={sort}
        onSortChange={setSort}
        regions={regions}
        onClear={handleClearFilters}
      />

      {error && <div className={styles.error}>⚠️ {error}</div>}

      {loading ? (
        <LoadingSpinner message="Loading countries…" />
      ) : (
        <>
          <div className={styles.countLine}>
            Showing {paged.length} of {sorted.length.toLocaleString()} countries
          </div>

          {sorted.length === 0 ? (
            <EmptyState
              icon="🌐"
              title="No countries found"
              message="Try a different search term or remove filters"
              actionLabel="✕ Clear filters"
              onAction={handleClearFilters}
            />
          ) : (
            <div className={styles.grid}>
              {paged.map((c) => (
                <CountryCard
                  key={c.cca3}
                  country={c}
                  onSelect={handleSelect}
                  onFav={handleFav}
                  isFav={favSet.has(c.cca3)}
                />
              ))}
            </div>
          )}

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
