import { useState } from 'react';

import CountryTable from '@/components/CountryTable/CountryTable.jsx';
import KpiCard from '@/components/KpiCard/KpiCard.jsx';
import QueryStatus from '@/components/QueryStatus/QueryStatus.jsx';
import ViewToggle from '@/components/ViewToggle/ViewToggle.jsx';
import { useGetCountriesQuery } from '@/store/api/diseaseApi.js';

import styles from './Dashboard.module.css';

export default function Dashboard() {
  const [themeIsBlack, setThemeIsBlack] = useState(false);
  const [sortConfig, setSortConfig] = useState({
    key: 'cases',
    direction: 'desc',
  });

  // Отримання даних країн через RTK Query
  const {
    data: countries = [],
    isLoading,
    isError,
    refetch,
  } = useGetCountriesQuery();

  // Перемикання теми дашборду
  function toggleTheme() {
    setThemeIsBlack((prev) => !prev);
  }

  // Зміна колонки та напрямку сортування
  function handleSort(key) {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key
          ? prev.direction === 'asc'
            ? 'desc'
            : 'asc'
          : key === 'country'
            ? 'asc'
            : 'desc',
    }));
  }

  // Агрегація глобальних показників KPI
  const totals = countries.reduce(
    (acc, item) => ({
      cases: acc.cases + (item.cases ?? 0),
      todayCases: acc.todayCases + (item.todayCases ?? 0),
      recovered: acc.recovered + (item.recovered ?? 0),
      deaths: acc.deaths + (item.deaths ?? 0),
    }),
    { cases: 0, todayCases: 0, recovered: 0, deaths: 0 },
  );

  // Похідні показники трендів
  const recoveryRate =
    totals.cases > 0
      ? ((totals.recovered / totals.cases) * 100).toFixed(1)
      : '0.0';
  const fatalityRate =
    totals.cases > 0
      ? ((totals.deaths / totals.cases) * 100).toFixed(2)
      : '0.00';

  // Сортування копії масиву без мутації кешу RTK Query
  const sortedCountries = [...countries].sort((a, b) => {
    const order = sortConfig.direction === 'asc' ? 1 : -1;

    if (sortConfig.key === 'country') {
      return (a.country ?? '').localeCompare(b.country ?? '') * order;
    }

    return ((a[sortConfig.key] ?? 0) - (b[sortConfig.key] ?? 0)) * order;
  });

  const isEmpty = !isLoading && !isError && sortedCountries.length === 0;

  return (
    <div
      className={styles.dashboardWrapper}
      data-theme={themeIsBlack ? 'dark' : 'light'}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.heading}>Епідемстатистика Dashboard</h1>
          <ViewToggle isDark={themeIsBlack} onToggle={toggleTheme} />
        </header>

        <section className={styles.kpiSection}>
          <KpiCard
            title="Усього випадків"
            value={isLoading ? '...' : totals.cases.toLocaleString('uk-UA')}
            trend={
              isLoading
                ? 'Завантаження...'
                : `+${totals.todayCases.toLocaleString('uk-UA')} за сьогодні`
            }
          />
          <KpiCard
            title="Одужань"
            value={isLoading ? '...' : totals.recovered.toLocaleString('uk-UA')}
            trend={isLoading ? 'Завантаження...' : `${recoveryRate}% одужань`}
          />
          <KpiCard
            title="Смертей"
            value={isLoading ? '...' : totals.deaths.toLocaleString('uk-UA')}
            trend={
              isLoading ? 'Завантаження...' : `${fatalityRate}% летальність`
            }
          />
        </section>

        <div className={styles.widgetsGrid}>
          {isLoading || isError || isEmpty ? (
            <QueryStatus
              isLoading={isLoading}
              isError={isError}
              isEmpty={isEmpty}
              onRetry={refetch}
            />
          ) : (
            <CountryTable
              countries={sortedCountries}
              sortConfig={sortConfig}
              onSort={handleSort}
            />
          )}
        </div>
      </div>
    </div>
  );
}
