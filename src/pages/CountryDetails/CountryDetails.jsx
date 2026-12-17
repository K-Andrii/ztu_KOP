import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router';

import {
  useGetCountryByNameQuery,
  useGetCountryHistoryQuery,
} from '@/api/diseaseApi.js';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import Button from '@/components/atoms/Button/Button.jsx';
import Card from '@/components/atoms/Card/Card.jsx';
import KpiCard from '@/components/molecules/KpiCard/KpiCard.jsx';
import QueryStatus from '@/components/molecules/QueryStatus/QueryStatus.jsx';
import StatsChart from '@/components/organisms/StatsChart/StatsChart.jsx';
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
        <Card padding="lg" className={styles.notFoundBox}>
          <Badge variant="danger">404</Badge>
          <h1 className={styles.notFoundTitle}>Країну не знайдено</h1>
          <p className={styles.notFoundText}>
            Дані для запитаної країни відсутні у базі disease.sh.
          </p>
          <Link to={ROUTES.HOME} className={styles.primaryLink}>
            Назад до дашборду
          </Link>
        </Card>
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

  const favoriteBtnClass = isFavorite ? styles.favoriteBtnActive : '';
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
        <Badge variant="default">
          Оновлено: {formatUpdatedDate(country.updated)}
        </Badge>
      </div>

      <Card padding="lg" className={styles.heroCard}>
        <div className={styles.heroMain}>
          {flagElement}
          <div className={styles.heroInfo}>
            <h1 className={styles.countryTitle}>{countryName}</h1>
            <div className={styles.metaRow}>
              <Badge variant="accent">Континент: {continent}</Badge>
            </div>
          </div>
        </div>

        <Button
          variant="secondary"
          size="md"
          className={favoriteBtnClass}
          onClick={handleToggleFavorite}
        >
          {favoriteBtnText}
        </Button>
      </Card>

      <section className={styles.kpiGrid}>
        <KpiCard
          title="Усього випадків"
          value={formatNumber(country.cases)}
          trend={`+${formatNumber(country.todayCases)} за сьогодні`}
          trendVariant="accent"
        />
        <KpiCard
          title="Одужало"
          value={formatNumber(country.recovered)}
          trend={`+${formatNumber(country.todayRecovered)} за сьогодні`}
          trendVariant="success"
        />
        <KpiCard
          title="Смертей"
          value={formatNumber(country.deaths)}
          trend={`+${formatNumber(country.todayDeaths)} за сьогодні`}
          trendVariant="danger"
        />
        <KpiCard
          title="Активні"
          value={formatNumber(country.active)}
          trend={`Критичних: ${formatNumber(country.critical)}`}
          trendVariant="default"
        />
      </section>

      {historySection}

      <Card padding="lg" className={styles.detailsSection}>
        <h2 className={styles.sectionTitle}>Розширені показники</h2>
        <div className={styles.metricsGrid}>
          {extendedMetrics.map((metric) => (
            <Card key={metric.label} padding="md" className={styles.metricItem}>
              <span className={styles.metricLabel}>{metric.label}</span>
              <span className={styles.metricValue}>{metric.value}</span>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}
