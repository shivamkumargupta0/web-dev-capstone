import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  addFavorite,
  removeFavorite,
  setSelectedCountry,
  loadCountries,
} from '../../store/countriesSlice';
import { getCountryByCode } from '../../api/countries';
import { fetchWeather } from '../../api/weather';
import { fetchCountryImage } from '../../api/unsplash';
import { formatNumber } from '../../utils/formatters';
import WeatherCard from '../../components/WeatherCard/WeatherCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import styles from './DetailsPage.module.css';

export default function DetailsPage() {
  const { countryName } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { countries, selectedCountry, favorites } = useSelector((s) => s.countries);

  const [fullCountry, setFullCountry] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [wxLoading, setWxLoading] = useState(false);
  const [wxError, setWxError] = useState('');
  const [image, setImage] = useState(null);
  const [imgLoading, setImgLoading] = useState(false);

  const name = decodeURIComponent(countryName);

  // Ensure countries are loaded (for back navigation)
  useEffect(() => {
    if (!countries.length) {
      dispatch(loadCountries());
    }
  }, [dispatch, countries.length]);

  // Resolve the base country from store
  const baseCountry = useMemo(() => {
    if (selectedCountry?.name?.common === name) return selectedCountry;
    return countries.find((c) => c.name?.common === name) || null;
  }, [selectedCountry, countries, name]);

  // Fetch full country details (subregion, timezones, etc.) from single-country endpoint
  useEffect(() => {
    if (!baseCountry?.cca3) return;
    setDetailLoading(true);
    getCountryByCode(baseCountry.cca3)
      .then((data) => setFullCountry(data))
      .catch(() => setFullCountry(null))
      .finally(() => setDetailLoading(false));
  }, [baseCountry?.cca3]);

  // Use full data if available, otherwise fall back to base
  const country = fullCountry || baseCountry;

  const isFav = !!(country && favorites.find((f) => f.cca3 === country.cca3));

  // Fetch weather
  useEffect(() => {
    if (!country?.capital?.[0]) return;
    setWxLoading(true);
    setWxError('');
    fetchWeather(country.capital[0])
      .then((data) => setWeather(data))
      .catch((err) => setWxError(err.message))
      .finally(() => setWxLoading(false));
  }, [country?.capital?.[0]]);

  // Fetch hero image
  useEffect(() => {
    if (!country?.name?.common) return;
    setImgLoading(true);
    fetchCountryImage(country.name.common + ' landscape')
      .then((url) => setImage(url))
      .catch(() => setImage(null))
      .finally(() => setImgLoading(false));
  }, [country?.name?.common]);

  if (!countries.length) {
    return (
      <div className={styles.page}>
        <LoadingSpinner message="Loading country data…" />
      </div>
    );
  }

  if (!country) {
    return (
      <div className={styles.page}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          ← Back
        </button>
        <div className={styles.error}>Country not found. Please go back and try again.</div>
      </div>
    );
  }

  const currencies =
    Object.values(country.currencies || {})
      .map((c) => `${c.name} (${c.symbol || ''})`)
      .join(', ') || 'N/A';
  const languages =
    Object.values(country.languages || {}).join(', ') || 'N/A';
  const heroSrc = image || country.flags?.png || country.flags?.svg;

  const infoRows = [
    ['Official Name', country.name?.official || 'N/A'],
    ['Capital', country.capital?.[0] || 'N/A'],
    ['Region', country.region || 'N/A'],
    ['Subregion', country.subregion || 'N/A'],
    ['Population', formatNumber(country.population)],
    ['Area', country.area ? country.area.toLocaleString() + ' km²' : 'N/A'],
    ['Currencies', currencies],
    ['Languages', languages],
    ['Timezones', country.timezones?.join(', ') || 'N/A'],
  ];

  return (
    <div className={styles.page}>
      <button
        className={styles.backBtn}
        onClick={() => navigate('/')}
        id="back-btn"
      >
        ← Back to Explore
      </button>

      {/* Hero */}
      <div className={styles.hero}>
        {imgLoading ? (
          <div className={styles.heroLoader}>
            <div className={styles.spin} />
          </div>
        ) : heroSrc ? (
          <img
            src={heroSrc}
            alt={country.name.common}
            className={styles.heroImg}
            style={!image ? { objectFit: 'contain', background: 'var(--bg-elevated)' } : {}}
          />
        ) : (
          <div className={styles.heroLoader} style={{ fontSize: '6rem' }}>
            {country.flag || '🌍'}
          </div>
        )}
        <div className={styles.heroOverlay}>
          <div className={styles.heroTitle}>
            <span className={styles.heroFlag}>{country.flag || '🏳️'}</span>
            {country.name.common}
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className={styles.actions}>
        {isFav ? (
          <button
            className={styles.btnDanger}
            onClick={() => dispatch(removeFavorite(country.cca3))}
            id="remove-fav-btn"
          >
            💔 Remove from Favorites
          </button>
        ) : (
          <button
            className={styles.btnPrimary}
            onClick={() => dispatch(addFavorite(country))}
            id="add-fav-btn"
          >
            ❤️ Add to Favorites
          </button>
        )}
      </div>

      {/* Detail grid */}
      <div className={styles.detGrid}>
        {/* Country info card */}
        <div className={styles.infoCard}>
          <div className={styles.infoLabel}>Country Info</div>
          {detailLoading ? (
            <div className={styles.infoLoading}>
              <div className={styles.spin} />
              <span>Loading details…</span>
            </div>
          ) : (
            infoRows.map(([k, v]) => (
              <div key={k} className={styles.infoRow}>
                <span className={styles.infoKey}>{k}</span>
                <span className={styles.infoValue}>{v}</span>
              </div>
            ))
          )}
        </div>

        {/* Weather card */}
        <WeatherCard
          weather={weather}
          capitalName={country.capital?.[0]}
          loading={wxLoading}
          error={wxError}
        />
      </div>
    </div>
  );
}
