import styles from './CountryTable.module.css';

// Конфігурація колонок таблиці
const COLUMNS = [
  { key: 'country', label: 'Країна', sortable: true, align: 'left' },
  { key: 'continent', label: 'Континент', sortable: false, align: 'left' },
  { key: 'cases', label: 'Випадки', sortable: true, align: 'right' },
  { key: 'recovered', label: 'Одужало', sortable: true, align: 'right' },
  { key: 'deaths', label: 'Смерті', sortable: true, align: 'right' },
  { key: 'active', label: 'Активні', sortable: true, align: 'right' },
];

// Форматування числових показників
function formatNumber(value) {
  return (value ?? 0).toLocaleString('uk-UA');
}

export default function CountryTable({ countries, sortConfig, onSort }) {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {COLUMNS.map((col) => {
                const isActive = sortConfig.key === col.key;
                const alignClass =
                  col.align === 'right' ? styles.alignRight : styles.alignLeft;

                if (!col.sortable) {
                  return (
                    <th key={col.key} className={`${styles.th} ${alignClass}`}>
                      {col.label}
                    </th>
                  );
                }

                const ariaSort = isActive
                  ? sortConfig.direction === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none';

                return (
                  <th
                    key={col.key}
                    aria-sort={ariaSort}
                    className={`${styles.th} ${alignClass}`}
                  >
                    <button
                      type="button"
                      className={`${styles.sortBtn} ${isActive ? styles.activeSort : ''}`}
                      onClick={() => onSort(col.key)}
                    >
                      <span>{col.label}</span>
                      <span className={styles.sortIndicator} aria-hidden="true">
                        {isActive
                          ? sortConfig.direction === 'asc'
                            ? '▲'
                            : '▼'
                          : '↕'}
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {countries.map((item) => (
              <tr key={item.country} className={styles.row}>
                <td className={`${styles.td} ${styles.countryCell}`}>
                  {item.countryInfo?.flag && (
                    <img
                      src={item.countryInfo.flag}
                      alt={item.country}
                      className={styles.flag}
                      loading="lazy"
                    />
                  )}
                  <span className={styles.countryName}>{item.country}</span>
                </td>
                <td className={`${styles.td} ${styles.secondaryCell}`}>
                  {item.continent || '-'}
                </td>
                <td className={`${styles.td} ${styles.alignRight}`}>
                  {formatNumber(item.cases)}
                </td>
                <td
                  className={`${styles.td} ${styles.alignRight} ${styles.recoveredCell}`}
                >
                  {formatNumber(item.recovered)}
                </td>
                <td
                  className={`${styles.td} ${styles.alignRight} ${styles.deathsCell}`}
                >
                  {formatNumber(item.deaths)}
                </td>
                <td className={`${styles.td} ${styles.alignRight}`}>
                  {formatNumber(item.active)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
