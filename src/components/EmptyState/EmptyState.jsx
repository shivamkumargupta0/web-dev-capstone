import styles from './EmptyState.module.css';

export default function EmptyState({
  icon = '🌐',
  title = 'Nothing here yet',
  message = '',
  actionLabel,
  onAction,
}) {
  return (
    <div className={styles.container} id="empty-state">
      <div className={styles.icon}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      {message && <p className={styles.message}>{message}</p>}
      {actionLabel && onAction && (
        <button className={styles.actionBtn} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
