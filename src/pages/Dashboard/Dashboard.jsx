import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import CountryTable from '@/components/CountryTable/CountryTable.jsx';
import FilterPanel from '@/components/FilterPanel/FilterPanel.jsx';
import KpiCard from '@/components/KpiCard/KpiCard.jsx';
import QueryStatus from '@/components/QueryStatus/QueryStatus.jsx';
import ViewToggle from '@/components/ViewToggle/ViewToggle.jsx';
import { DEBOUNCE_DELAY_MS } from '@/constants/filters.js';
import { DEFAULT_SORT_CONFIG } from '@/constants/table.js';
import { getNextSortConfig, hasActiveFilters } from '@/helpers/statsHelpers.js';
import { useCountriesData } from '@/hooks/useCountriesData.js';
import { useDebounce } from '@/hooks/useDebounce.js';
import {
  resetFilters,
  selectFilters,
  setContinent,
  setMinCases,
  setSearch,
} from '@/store/slices/filtersSlice.js';

import styles from './Dashboard.module.css';

export default function Dashboard() {
  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);

  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [sortConfig, setSortConfig] = useState(DEFAULT_SORT_CONFIG);

  const debouncedSearch = useDebounce(filters.search, DEBOUNCE_DELAY_MS);
  const activeFilters = {
    ...filters,
    search: debouncedSearch,
  };

  const {
    data: countries,
    totalCount,
    filteredCount,
    kpis,
    loading,
    error,
    isEmpty,
    refetch,
  } = useCountriesData({
    filters: activeFilters,
    sortConfig,
  });

  function handleToggleTheme() {
    setIsDarkTheme((prev) => !prev);
  }

  function handleSort(key) {
    setSortConfig((prev) => getNextSortConfig(prev, key));
  }

  function handleSearchChange(value) {
    dispatch(setSearch(value));
  }

  function handleContinentChange(value) {
    dispatch(setContinent(value));
  }

  function handleMinCasesChange(value) {
    dispatch(setMinCases(value));
  }

  function handleResetFilters() {
    dispatch(resetFilters());
  }

  const canReset = hasActiveFilters(filters);

  let emptyMessage = 'Дані по країнах відсутні.';
  if (totalCount > 0 && hasActiveFilters(activeFilters)) {
    emptyMessage = 'За обраними фільтрами країн не знайдено.';
  }

  let tableContent = (
    <CountryTable
      countries={countries}
      sortConfig={sortConfig}
      onSort={handleSort}
    />
  );

  if (loading || error || isEmpty) {
    tableContent = (
      <QueryStatus
        isLoading={loading}
        isError={error}
        isEmpty={isEmpty}
        emptyMessage={emptyMessage}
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
            value={loading ? '...' : kpis.casesValue}
            trend={loading ? 'Завантаження...' : kpis.casesTrend}
          />
          <KpiCard
            title="Одужань"
            value={loading ? '...' : kpis.recoveredValue}
            trend={loading ? 'Завантаження...' : kpis.recoveredTrend}
          />
          <KpiCard
            title="Смертей"
            value={loading ? '...' : kpis.deathsValue}
            trend={loading ? 'Завантаження...' : kpis.deathsTrend}
          />
        </section>

        <FilterPanel
          filters={filters}
          filteredCount={filteredCount}
          totalCount={totalCount}
          canReset={canReset}
          onSearchChange={handleSearchChange}
          onContinentChange={handleContinentChange}
          onMinCasesChange={handleMinCasesChange}
          onReset={handleResetFilters}
        />

        <section className={styles.tableSection}>{tableContent}</section>
      </div>
    </div>
  );
}
