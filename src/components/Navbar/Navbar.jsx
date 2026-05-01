import { memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { toggleDarkMode } from '../../store/countriesSlice';
import { useState } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
  { to: '/', label: '🌍 Explore', end: true },
  { to: '/favorites', label: '❤️ Favorites' },
  { to: '/dashboard', label: '📊 Dashboard' },
];

const Navbar = memo(function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const darkMode = useSelector((s) => s.countries.darkMode);
  const favCount = useSelector((s) => s.countries.favorites.length);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav} id="main-navbar">
      <span
        className={styles.logo}
        onClick={() => navigate('/')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && navigate('/')}
      >
        <span className={styles.logoIcon}>🌐</span>
        GlobeScope
      </span>

      {/* Hamburger button for mobile */}
      <button
        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Toggle navigation menu"
        id="nav-hamburger"
      >
        <span />
        <span />
        <span />
      </button>

      {/* Navigation links */}
      <div className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
        {navLinks.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `${styles.navBtn} ${isActive ? styles.navBtnActive : ''}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Right section */}
      <div className={styles.right}>
        {favCount > 0 && (
          <span className={styles.badge} id="fav-badge">
            ❤️ {favCount}
          </span>
        )}
        <button
          className={styles.modeBtn}
          onClick={() => dispatch(toggleDarkMode())}
          id="dark-mode-toggle"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className={styles.overlay}
          onClick={() => setMenuOpen(false)}
        />
      )}
    </nav>
  );
});

export default Navbar;
