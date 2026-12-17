import { COUNTRY_TABLE_COLUMNS } from '@/constants/table.js';
import { formatNumber } from '@/helpers/statsHelpers.js';

import styles from './CountryTable.module.css';

const CELL_TYPE_CLASS = {
  text: styles.secondaryCell,
  recovered: styles.recoveredCell,
  deaths: styles.deathsCell,
};

function renderCellContent(country, column) {
  if (column.type === 'country') {
    const countryName = country?.country || '-';
    const flagUrl = country?.countryInfo?.flag;

    return (
      <div className={styles.countryCell}>
        {flagUrl ? (
          <img
            src={flagUrl}
            alt={`Прапор ${countryName}`}
            className={styles.flag}
            loading="lazy"
          />
        ) : (
          <span className={styles.flagPlaceholder} aria-hidden="true" />
        )}
        <span className={styles.countryName}>{countryName}</span>
      </div>
    );
  }

  if (column.type === 'text') {
    return country?.[column.key]?.trim() || '-';
  }

  return formatNumber(country?.[column.key]);
}

export default function CountryTable({ countries, sortConfig, onSort }) {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {COUNTRY_TABLE_COLUMNS.map((col) => {
                const isActive = sortConfig.key === col.key;
                const alignClass =
                  col.align === 'right' ? styles.alignRight : styles.alignLeft;

                if (!col.sortable) {
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      className={`${styles.th} ${alignClass}`}
                    >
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
                    scope="col"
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
            {countries.map((country) => (
              <tr key={country.country} className={styles.row}>
                {COUNTRY_TABLE_COLUMNS.map((col) => {
                  const alignClass =
                    col.align === 'right'
                      ? styles.alignRight
                      : styles.alignLeft;
                  const typeClass = CELL_TYPE_CLASS[col.type] ?? '';

                  return (
                    <td
                      key={col.key}
                      className={`${styles.td} ${alignClass} ${typeClass}`.trim()}
                    >
                      {renderCellContent(country, col)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
