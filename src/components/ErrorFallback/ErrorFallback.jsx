import styles from './ErrorFallback.module.css';

export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className={styles.container} role="alert" id="error-fallback">
      <div className={styles.icon}>💥</div>
      <h2 className={styles.title}>Something went wrong</h2>
      <p className={styles.message}>
        {error?.message || 'An unexpected error occurred. Please try again.'}
      </p>
      <button
        className={styles.retryBtn}
        onClick={resetErrorBoundary}
        id="error-retry-btn"
      >
        🔄 Try Again
      </button>
    </div>
  );
}
