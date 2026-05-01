import { useNavigate } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className={styles.container} id="not-found-page">
      <div className={styles.code}>404</div>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.message}>The page you're looking for doesn't exist or has been moved.</p>
      <button className={styles.btn} onClick={() => navigate('/')}>🌍 Back to Explore</button>
    </div>
  );
}
