import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import KpiCard from '@/components/molecules/KpiCard/KpiCard.jsx';
import QueryStatus from '@/components/molecules/QueryStatus/QueryStatus.jsx';
import CountryTable from '@/components/organisms/CountryTable/CountryTable.jsx';
import FilterPanel from '@/components/organisms/FilterPanel/FilterPanel.jsx';
import StatsChart from '@/components/organisms/StatsChart/StatsChart.jsx';
import {
  TOP_COUNTRIES_LIMIT,
  TOP_COUNTRIES_SERIES,
} from '@/constants/chart.js';
import { DEBOUNCE_DELAY_MS } from '@/constants/filters.js';
import { getCountryPath } from '@/constants/routes.js';
import { DEFAULT_SORT_CONFIG } from '@/constants/table.js';
import { buildTopCountriesChartData } from '@/helpers/chartHelpers.js';
import { getNextSortConfig, hasActiveFilters } from '@/helpers/statsHelpers.js';
import { useCountriesData } from '@/hooks/useCountriesData.js';
import { useDebounce } from '@/hooks/useDebounce.js';
import { selectChartType, setChartType } from '@/store/slices/chartSlice.js';
import {
  selectFavorites,
  toggleFavorite,
} from '@/store/slices/favoritesSlice.js';
import {
  resetFilters,
  selectFilters,
  setContinent,
  setMinCases,
  setOnlyFavorites,
  setSearch,
} from '@/store/slices/filtersSlice.js';

import styles from './Dashboard.module.css';

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filters = useSelector(selectFilters);
  const favorites = useSelector(selectFavorites);
  const chartType = useSelector(selectChartType);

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
    favorites,
    sortConfig,
  });

  function handleSort(key) {
    setSortConfig((prev) => getNextSortConfig(prev, key));
  }

  function handleCountrySelect(countryName) {
    if (countryName) {
      navigate(getCountryPath(countryName));
    }
  }

  function handleToggleFavorite(countryName) {
    dispatch(toggleFavorite(countryName));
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

  function handleOnlyFavoritesChange(checked) {
    dispatch(setOnlyFavorites(checked));
  }

  function handleResetFilters() {
    dispatch(resetFilters());
  }

  function handleChartTypeChange(nextType) {
    dispatch(setChartType(nextType));
  }

  const canReset = hasActiveFilters(filters);
  const topChartData = buildTopCountriesChartData(
    countries,
    TOP_COUNTRIES_LIMIT,
  );

  let emptyMessage = 'Дані по країнах відсутні.';
  if (totalCount > 0 && hasActiveFilters(activeFilters)) {
    emptyMessage = 'За обраними фільтрами країн не знайдено.';
  }

  let tableContent = (
    <CountryTable
      countries={countries}
      favorites={favorites}
      sortConfig={sortConfig}
      onSort={handleSort}
      onCountrySelect={handleCountrySelect}
      onToggleFavorite={handleToggleFavorite}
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

  let chartSection = null;
  if (!loading && !error) {
    chartSection = (
      <StatsChart
        title="Топ-10 країн за кількістю випадків"
        data={topChartData}
        xKey="name"
        series={TOP_COUNTRIES_SERIES}
        chartType={chartType}
        onChartTypeChange={handleChartTypeChange}
        emptyMessage="Немає даних для побудови графіка за поточними фільтрами."
      />
    );
  }

  return (
    <div className={styles.dashboard}>
      <section className={styles.kpiSection}>
        <KpiCard
          title="Усього випадків"
          value={loading ? '...' : kpis.casesValue}
          trend={loading ? 'Завантаження...' : kpis.casesTrend}
          trendVariant="accent"
        />
        <KpiCard
          title="Одужань"
          value={loading ? '...' : kpis.recoveredValue}
          trend={loading ? 'Завантаження...' : kpis.recoveredTrend}
          trendVariant="success"
        />
        <KpiCard
          title="Смертей"
          value={loading ? '...' : kpis.deathsValue}
          trend={loading ? 'Завантаження...' : kpis.deathsTrend}
          trendVariant="danger"
        />
      </section>

      <FilterPanel
        filters={filters}
        filteredCount={filteredCount}
        totalCount={totalCount}
        favoritesCount={favorites.length}
        canReset={canReset}
        onSearchChange={handleSearchChange}
        onContinentChange={handleContinentChange}
        onMinCasesChange={handleMinCasesChange}
        onOnlyFavoritesChange={handleOnlyFavoritesChange}
        onReset={handleResetFilters}
      />

      {chartSection}

      <section className={styles.tableSection}>{tableContent}</section>
    </div>
  );
}
