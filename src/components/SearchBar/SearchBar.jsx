import { SORT_OPTIONS } from '../../utils/formatters';
import styles from './SearchBar.module.css';

export default function SearchBar({
  query,
  onQueryChange,
  region,
  onRegionChange,
  sort,
  onSortChange,
  regions,
  onClear,
}) {
  const hasFilters = query || region || sort !== 'name-asc';

  return (
    <div className={styles.wrapper} id="search-bar">
      {/* Search input */}
      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search by name or capital…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          id="search-input"
          aria-label="Search countries"
        />
        {query && (
          <button
            className={styles.clearInput}
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Filter & Sort row */}
      <div className={styles.filterRow}>
        <select
          className={styles.select}
          value={region}
          onChange={(e) => onRegionChange(e.target.value)}
          id="region-filter"
          aria-label="Filter by region"
        >
          <option value="">All Regions</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          id="sort-select"
          aria-label="Sort countries"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button className={styles.clearBtn} onClick={onClear} id="clear-filters-btn">
            ✕ Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
