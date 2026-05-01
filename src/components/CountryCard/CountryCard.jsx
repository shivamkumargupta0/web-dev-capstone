import { memo } from 'react';
import { formatNumber } from '../../utils/formatters';
import styles from './CountryCard.module.css';

const CountryCard = memo(function CountryCard({ country, onSelect, onFav, isFav }) {
  const name = country.name?.common || 'Unknown';
  const capital = country.capital?.[0] || 'N/A';
  const region = country.region || 'N/A';
  const flag = country.flags?.png || country.flags?.svg;

  return (
    <div
      className={styles.card}
      onClick={() => onSelect(country)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(country)}
      id={`country-card-${country.cca3}`}
    >
      {flag ? (
        <div className={styles.imgWrap}>
          <img
            className={styles.img}
            src={flag}
            alt={`Flag of ${name}`}
            loading="lazy"
          />
          <div className={styles.imgOverlay}>
            <span className={styles.regionTag}>{region}</span>
          </div>
        </div>
      ) : (
        <div className={styles.fallback}>{country.flag}</div>
      )}
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.meta}>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Capital</span>
            <span className={styles.metaValue}>{capital}</span>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaLabel}>Population</span>
            <span className={styles.metaValue}>{formatNumber(country.population)}</span>
          </div>
        </div>
        <div className={styles.foot}>
          <button
            className={`${styles.favBtn} ${isFav ? styles.favBtnActive : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onFav(country);
            }}
            aria-label={isFav ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
          >
            {isFav ? '❤️ Saved' : '🤍 Save'}
          </button>
        </div>
      </div>
    </div>
  );
});

export default CountryCard;
