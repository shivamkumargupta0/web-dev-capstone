import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({ message = 'Loading…' }) {
  return (
    <div className={styles.container} id="loading-spinner">
      <div className={styles.spinner}>
        <div className={styles.ring} />
        <span className={styles.globe}>🌍</span>
      </div>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
