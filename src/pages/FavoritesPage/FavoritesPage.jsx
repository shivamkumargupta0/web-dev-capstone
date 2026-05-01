import { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeFavorite, setSelectedCountry } from '../../store/countriesSlice';
import { formatNumber } from '../../utils/formatters';
import EmptyState from '../../components/EmptyState/EmptyState';
import styles from './FavoritesPage.module.css';

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favorites = useSelector((s) => s.countries.favorites);

  const handleView = useCallback(
    (country) => {
      dispatch(setSelectedCountry(country));
      navigate(`/details/${encodeURIComponent(country.name.common)}`);
    },
    [dispatch, navigate]
  );

  if (!favorites.length) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Favorites<span className={styles.accent}>.</span></h1>
        <EmptyState
          icon="🤍"
          title="No saved countries yet"
          message="Browse countries and click Save to add them here"
          actionLabel="🌍 Browse Countries"
          onAction={() => navigate('/')}
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Favorites<span className={styles.accent}>.</span></h1>
        <span className={styles.count}>{favorites.length} saved</span>
      </div>
      <div className={styles.grid}>
        {favorites.map((c) => (
          <div key={c.cca3} className={styles.card} id={`fav-card-${c.cca3}`}>
            {c.flags?.png ? (
              <div className={styles.imgWrap}>
                <img className={styles.img} src={c.flags.png} alt={c.name.common} loading="lazy" />
              </div>
            ) : (
              <div className={styles.fallback}>{c.flag}</div>
            )}
            <div className={styles.body}>
              <h3 className={styles.name}>{c.name.common}</h3>
              <div className={styles.meta}>
                <div className={styles.metaRow}>
                  <span className={styles.metaLabel}>Capital</span>
                  <span className={styles.metaValue}>{c.capital?.[0] || 'N/A'}</span>
                </div>
                <div className={styles.metaRow}>
                  <span className={styles.metaLabel}>Region</span>
                  <span className={styles.metaValue}>{c.region}</span>
                </div>
                <div className={styles.metaRow}>
                  <span className={styles.metaLabel}>Population</span>
                  <span className={styles.metaValue}>{formatNumber(c.population)}</span>
                </div>
              </div>
              <div className={styles.actions}>
                <button className={styles.viewBtn} onClick={() => handleView(c)}>View Details →</button>
                <button className={styles.removeBtn} onClick={() => dispatch(removeFavorite(c.cca3))}>🗑️ Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
