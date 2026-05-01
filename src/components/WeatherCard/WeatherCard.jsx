import { getWeatherIcon } from '../../utils/formatters';
import styles from './WeatherCard.module.css';

export default function WeatherCard({ weather, capitalName, loading, error }) {
  if (error === 'API_KEY_MISSING') {
    return (
      <div className={styles.card}>
        <div className={styles.label}>Live Weather — {capitalName || 'Capital'}</div>
        <div className={styles.notice}>
          🔑 Add your <b>OpenWeatherMap API key</b> in the <code>.env</code> file to see live weather.
          <br />
          Get a free key at <b>openweathermap.org/api</b>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.card}>
        <div className={styles.label}>Live Weather — {capitalName || 'Capital'}</div>
        <div className={styles.error}>⚠️ {error}</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={styles.card}>
        <div className={styles.label}>Live Weather — {capitalName || 'Capital'}</div>
        <div className={styles.loading}>
          <div className={styles.spin} />
        </div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className={styles.card}>
        <div className={styles.label}>Live Weather — {capitalName || 'Capital'}</div>
        <div className={styles.muted}>No weather data available</div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.label}>Live Weather — {capitalName || 'Capital'}</div>

      <div className={styles.top}>
        <span className={styles.icon}>{getWeatherIcon(weather.weather?.[0]?.id)}</span>
        <div>
          <div className={styles.temp}>{Math.round(weather.main?.temp)}°C</div>
          <div className={styles.desc}>{weather.weather?.[0]?.description}</div>
        </div>
      </div>

      <div className={styles.grid}>
        {[
          ['Feels Like', `${Math.round(weather.main?.feels_like)}°C`],
          ['Humidity', `${weather.main?.humidity}%`],
          ['Wind Speed', `${weather.wind?.speed} m/s`],
          ['Visibility', `${((weather.visibility || 0) / 1000).toFixed(1)} km`],
          ['Min Temp', `${Math.round(weather.main?.temp_min)}°C`],
          ['Max Temp', `${Math.round(weather.main?.temp_max)}°C`],
        ].map(([label, value]) => (
          <div key={label} className={styles.stat}>
            <div className={styles.statLabel}>{label}</div>
            <div className={styles.statValue}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
