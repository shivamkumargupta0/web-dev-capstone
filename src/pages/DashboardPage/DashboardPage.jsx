import { useMemo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadCountries } from '../../store/countriesSlice';
import { formatNumber, REGION_COLORS } from '../../utils/formatters';
import {
  BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { countries, favorites } = useSelector((s) => s.countries);

  useEffect(() => {
    if (!countries.length) dispatch(loadCountries());
  }, [dispatch, countries.length]);

  const regionData = useMemo(() => {
    const m = {};
    countries.forEach((c) => { if (c.region) m[c.region] = (m[c.region] || 0) + 1; });
    return Object.entries(m).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  }, [countries]);

  const top10Pop = useMemo(() =>
    [...countries].sort((a, b) => (b.population || 0) - (a.population || 0)).slice(0, 10)
      .map((c) => ({ name: c.name.common.length > 11 ? c.name.common.slice(0, 9) + '…' : c.name.common, pop: c.population })),
    [countries]
  );

  const totalPop = useMemo(() => countries.reduce((s, c) => s + (c.population || 0), 0), [countries]);

  const tooltipStyle = { background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '10px', color: 'var(--text)', fontSize: '0.82rem' };

  if (!countries.length) {
    return <div className={styles.page}><h1 className={styles.title}>Dashboard<span className={styles.accent}>.</span></h1><LoadingSpinner message="Loading data…" /></div>;
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Dashboard<span className={styles.accent}>.</span></h1>
      <p className={styles.subtitle}>Analytics overview of all countries and your saved favorites</p>

      <div className={styles.statsRow}>
        {[
          ['🌍', countries.length.toLocaleString(), 'Total Countries'],
          ['❤️', favorites.length, 'Saved Favorites'],
          ['👥', formatNumber(totalPop), 'World Population'],
          ['🗺️', regionData.length, 'Regions Covered'],
        ].map(([ico, val, lbl]) => (
          <div key={lbl} className={styles.statCard}>
            <div className={styles.statIcon}>{ico}</div>
            <div className={styles.statNum}>{val}</div>
            <div className={styles.statLabel}>{lbl}</div>
          </div>
        ))}
      </div>

      <div className={styles.chartRow}>
        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Top 10 by Population</div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={top10Pop} margin={{ left: 0, right: 8 }}>
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 10 }} />
              <YAxis tickFormatter={(v) => formatNumber(v)} tick={{ fill: 'var(--muted)', fontSize: 10 }} width={48} />
              <Tooltip formatter={(v) => formatNumber(v)} labelStyle={{ color: 'var(--text)' }} contentStyle={tooltipStyle} />
              <Bar dataKey="pop" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5A623" />
                  <stop offset="100%" stopColor="#E8890C" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Countries by Region</div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={regionData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={95}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                {regionData.map((_, i) => <Cell key={i} fill={REGION_COLORS[i % REGION_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {favorites.length > 1 && (
        <div className={styles.chartCard}>
          <div className={styles.chartTitle}>Saved Countries — Population Comparison</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={favorites.map((c) => ({
              name: c.name.common.length > 10 ? c.name.common.slice(0, 9) + '…' : c.name.common,
              pop: c.population || 0,
            }))}>
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 10 }} />
              <YAxis tickFormatter={(v) => formatNumber(v)} tick={{ fill: 'var(--muted)', fontSize: 10 }} width={48} />
              <Tooltip formatter={(v) => formatNumber(v)} labelStyle={{ color: 'var(--text)' }} contentStyle={tooltipStyle} />
              <Bar dataKey="pop" fill="url(#favGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="favGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00C9A7" />
                  <stop offset="100%" stopColor="#00A389" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
