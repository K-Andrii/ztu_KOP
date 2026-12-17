import { Link, useParams } from 'react-router';

import { useGetCountryByNameQuery } from '@/api/diseaseApi.js';
import KpiCard from '@/components/KpiCard/KpiCard.jsx';
import QueryStatus from '@/components/QueryStatus/QueryStatus.jsx';
import { ROUTES } from '@/constants/routes.js';
import { formatNumber, formatUpdatedDate } from '@/helpers/statsHelpers.js';

import styles from './CountryDetails.module.css';

export default function CountryDetails() {
  const { name } = useParams();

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
        {flagElement}
        <div className={styles.heroInfo}>
          <h1 className={styles.countryTitle}>{countryName}</h1>
          <p className={styles.metaText}>Континент: {continent}</p>
        </div>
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
