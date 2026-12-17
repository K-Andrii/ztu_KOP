import { useState } from 'react';

import { useGetCountriesQuery } from '@/api/diseaseApi.js';
import CountryTable from '@/components/CountryTable/CountryTable.jsx';
import KpiCard from '@/components/KpiCard/KpiCard.jsx';
import QueryStatus from '@/components/QueryStatus/QueryStatus.jsx';
import ViewToggle from '@/components/ViewToggle/ViewToggle.jsx';
import { DEFAULT_SORT_CONFIG } from '@/constants/table.js';
import {
  calculateKpis,
  getNextSortConfig,
  sortCountries,
} from '@/helpers/statsHelpers.js';

import styles from './Dashboard.module.css';

export default function Dashboard() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [sortConfig, setSortConfig] = useState(DEFAULT_SORT_CONFIG);

  const {
    data: countries = [],
    isLoading,
    isError,
    refetch,
  } = useGetCountriesQuery();

  function handleToggleTheme() {
    setIsDarkTheme((prev) => !prev);
  }

  function handleSort(key) {
    setSortConfig((prev) => getNextSortConfig(prev, key));
  }

  const kpis = calculateKpis(countries);
  const sortedCountries = sortCountries(countries, sortConfig);
  const isEmpty = !isLoading && !isError && sortedCountries.length === 0;

  let tableContent = (
    <CountryTable
      countries={sortedCountries}
      sortConfig={sortConfig}
      onSort={handleSort}
    />
  );

  if (isLoading || isError || isEmpty) {
    tableContent = (
      <QueryStatus
        isLoading={isLoading}
        isError={isError}
        isEmpty={isEmpty}
        onRetry={refetch}
      />
    );
  }

  return (
    <div
      className={styles.dashboardWrapper}
      data-theme={isDarkTheme ? 'dark' : 'light'}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.heading}>Епідемстатистика Dashboard</h1>
          <ViewToggle isDark={isDarkTheme} onToggle={handleToggleTheme} />
        </header>

        <section className={styles.kpiSection}>
          <KpiCard
            title="Усього випадків"
            value={isLoading ? '...' : kpis.casesValue}
            trend={isLoading ? 'Завантаження...' : kpis.casesTrend}
          />
          <KpiCard
            title="Одужань"
            value={isLoading ? '...' : kpis.recoveredValue}
            trend={isLoading ? 'Завантаження...' : kpis.recoveredTrend}
          />
          <KpiCard
            title="Смертей"
            value={isLoading ? '...' : kpis.deathsValue}
            trend={isLoading ? 'Завантаження...' : kpis.deathsTrend}
          />
        </section>

        <section className={styles.tableSection}>{tableContent}</section>
      </div>
    </div>
  );
}
