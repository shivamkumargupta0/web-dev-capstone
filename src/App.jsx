import { lazy, Suspense } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import Navbar from './components/Navbar/Navbar';
import ErrorFallback from './components/ErrorFallback/ErrorFallback';
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner';

// Lazy-loaded pages for performance
const ExplorePage = lazy(() => import('./pages/ExplorePage/ExplorePage'));
const DetailsPage = lazy(() => import('./pages/DetailsPage/DetailsPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage/FavoritesPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage/DashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage/NotFoundPage'));

function Layout() {
  const darkMode = useSelector((s) => s.countries.darkMode);

  // Apply theme attribute to <html> for CSS variable switching
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <>
      <Navbar />
      <main style={{ flex: 1 }}>
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => window.location.reload()}>
          <Suspense fallback={<LoadingSpinner message="Loading page…" />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ExplorePage />} />
        <Route path="/details/:countryName" element={<DetailsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
