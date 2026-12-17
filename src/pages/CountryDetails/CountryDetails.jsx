import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router';

import {
  useGetCountryByNameQuery,
  useGetCountryHistoryQuery,
} from '@/api/diseaseApi.js';
import KpiCard from '@/components/KpiCard/KpiCard.jsx';
import QueryStatus from '@/components/QueryStatus/QueryStatus.jsx';
import StatsChart from '@/components/StatsChart/StatsChart.jsx';
import { HISTORICAL_DAYS, HISTORICAL_SERIES } from '@/constants/chart.js';
import { ROUTES } from '@/constants/routes.js';
import { buildHistoricalChartData } from '@/helpers/chartHelpers.js';
import { formatNumber, formatUpdatedDate } from '@/helpers/statsHelpers.js';
import { selectChartType, setChartType } from '@/store/slices/chartSlice.js';
import {
  selectFavorites,
  toggleFavorite,
} from '@/store/slices/favoritesSlice.js';

import styles from './CountryDetails.module.css';

export default function CountryDetails() {
  const { name } = useParams();
  const dispatch = useDispatch();

  const favorites = useSelector(selectFavorites);
  const chartType = useSelector(selectChartType);

  const {
    data: country,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetCountryByNameQuery(name, {
    skip: !name,
  });

  const {
    data: historyData,
    isLoading: isHistoryLoading,
    isFetching: isHistoryFetching,
    isError: isHistoryError,
    error: historyError,
    refetch: refetchHistory,
  } = useGetCountryHistoryQuery(name, {
    skip: !name,
  });

  if (isLoading || isFetching) {
    return (
      <div className={styles.page}>
        <Link to={ROUTES.HOME} className={styles.backLink}>
          ← Назад до дашборду
        </Link>
        <QueryStatus isLoading />
      </div>
    );
  }

  if (isError && error?.status !== 404) {
    return (
      <div className={styles.page}>
        <Link to={ROUTES.HOME} className={styles.backLink}>
          ← Назад до дашборду
        </Link>
        <QueryStatus isError onRetry={refetch} />
      </div>
    );
  }

  if (error?.status === 404 || !country) {
    return (
      <div className={styles.page}>
        <section className={styles.notFoundBox}>
          <h1 className={styles.notFoundTitle}>Країну не знайдено</h1>
          <p className={styles.notFoundText}>
            Дані для запитаної країни відсутні у базі disease.sh.
          </p>
          <Link to={ROUTES.HOME} className={styles.primaryLink}>
            Назад до дашборду
          </Link>
        </section>
      </div>
    );
  }

  const countryName = country.country || name;
  const continent = country.continent?.trim() || '-';
  const flagUrl = country.countryInfo?.flag;
  const isFavorite = favorites.includes(countryName);

  function handleToggleFavorite() {
    dispatch(toggleFavorite(countryName));
  }

  function handleChartTypeChange(nextType) {
    dispatch(setChartType(nextType));
  }

  let flagElement = <div className={styles.flagPlaceholder} />;
  if (flagUrl) {
    flagElement = (
      <img
        src={flagUrl}
        alt={`Прапор ${countryName}`}
        className={styles.flag}
      />
    );
  }

  const favoriteBtnClass = isFavorite
    ? `${styles.favoriteBtn} ${styles.favoriteBtnActive}`
    : styles.favoriteBtn;
  const favoriteBtnText = isFavorite ? 'В обраному ★' : 'Додати в обране ☆';

  let historySection = null;
  if (isHistoryLoading || isHistoryFetching) {
    historySection = <QueryStatus isLoading />;
  } else if (isHistoryError && historyError?.status !== 404) {
    historySection = <QueryStatus isError onRetry={refetchHistory} />;
  } else {
    const historicalChartData = buildHistoricalChartData(historyData);
    historySection = (
      <StatsChart
        title={`Історична динаміка за останні ${HISTORICAL_DAYS} днів`}
        data={historicalChartData}
        xKey="date"
        series={HISTORICAL_SERIES}
        chartType={chartType}
        onChartTypeChange={handleChartTypeChange}
        emptyMessage="Історичні дані для цієї країни відсутні."
      />
    );
  }

  const extendedMetrics = [
    { label: 'Населення', value: formatNumber(country.population) },
    { label: 'Усього тестів', value: formatNumber(country.tests) },
    { label: 'Критичні випадки', value: formatNumber(country.critical) },
    {
      label: 'Випадків на 1 млн',
      value: formatNumber(country.casesPerOneMillion),
    },
    {
      label: 'Смертей на 1 млн',
      value: formatNumber(country.deathsPerOneMillion),
    },
    {
      label: 'Тестів на 1 млн',
      value: formatNumber(country.testsPerOneMillion),
    },
    { label: 'Випадків за сьогодні', value: formatNumber(country.todayCases) },
    {
      label: 'Одужало за сьогодні',
      value: formatNumber(country.todayRecovered),
    },
    { label: 'Смертей за сьогодні', value: formatNumber(country.todayDeaths) },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <Link to={ROUTES.HOME} className={styles.backLink}>
          ← Назад до дашборду
        </Link>
        <span className={styles.updatedAt}>
          Оновлено: {formatUpdatedDate(country.updated)}
        </span>
      </div>

      <section className={styles.heroCard}>
        <div className={styles.heroMain}>
          {flagElement}
          <div className={styles.heroInfo}>
            <h1 className={styles.countryTitle}>{countryName}</h1>
            <p className={styles.metaText}>Континент: {continent}</p>
          </div>
        </div>

        <button
          type="button"
          className={favoriteBtnClass}
          onClick={handleToggleFavorite}
        >
          {favoriteBtnText}
        </button>
      </section>

      <section className={styles.kpiGrid}>
        <KpiCard
          title="Усього випадків"
          value={formatNumber(country.cases)}
          trend={`+${formatNumber(country.todayCases)} за сьогодні`}
        />
        <KpiCard
          title="Одужало"
          value={formatNumber(country.recovered)}
          trend={`+${formatNumber(country.todayRecovered)} за сьогодні`}
        />
        <KpiCard
          title="Смертей"
          value={formatNumber(country.deaths)}
          trend={`+${formatNumber(country.todayDeaths)} за сьогодні`}
        />
        <KpiCard
          title="Активні"
          value={formatNumber(country.active)}
          trend={`Критичних: ${formatNumber(country.critical)}`}
        />
      </section>

      {historySection}

      <section className={styles.detailsSection}>
        <h2 className={styles.sectionTitle}>Розширені показники</h2>
        <div className={styles.metricsGrid}>
          {extendedMetrics.map((metric) => (
            <div key={metric.label} className={styles.metricItem}>
              <span className={styles.metricLabel}>{metric.label}</span>
              <span className={styles.metricValue}>{metric.value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
