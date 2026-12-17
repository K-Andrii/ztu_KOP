import Button from '@/components/atoms/Button/Button.jsx';
import Card from '@/components/atoms/Card/Card.jsx';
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

    let flagElement = <span className={styles.flagPlaceholder} />;
    if (flagUrl) {
      flagElement = (
        <img
          src={flagUrl}
          alt={`Прапор ${countryName}`}
          className={styles.flag}
          loading="lazy"
        />
      );
    }

    return (
      <div className={styles.countryCell}>
        {flagElement}
        <span className={styles.countryName}>{countryName}</span>
      </div>
    );
  }

  if (column.type === 'text') {
    return country?.[column.key]?.trim() || '-';
  }

  return formatNumber(country?.[column.key]);
}

export default function CountryTable({
  countries,
  favorites = [],
  sortConfig,
  onSort,
  onCountrySelect,
  onToggleFavorite,
}) {
  const favoriteSet = new Set(Array.isArray(favorites) ? favorites : []);

  const rowClass = onCountrySelect
    ? `${styles.row} ${styles.clickableRow}`
    : styles.row;

  function handleRowClick(countryName) {
    if (onCountrySelect) {
      onCountrySelect(countryName);
    }
  }

  function handleFavoriteClick(event, countryName) {
    event.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(countryName);
    }
  }

  return (
    <Card padding="none" className={styles.tableContainer}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={`${styles.th} ${styles.favoriteCol}`}>★</th>
              {COUNTRY_TABLE_COLUMNS.map((col) => {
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

                let sortIcon = '↕';
                if (isActive) {
                  sortIcon = sortConfig.direction === 'asc' ? '▲' : '▼';
                }

                return (
                  <th key={col.key} className={`${styles.th} ${alignClass}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      active={isActive}
                      className={styles.sortBtn}
                      onClick={() => onSort(col.key)}
                    >
                      <span>{col.label}</span>
                      <span className={styles.sortIndicator}>{sortIcon}</span>
                    </Button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {countries.map((country) => {
              const isFavorite = favoriteSet.has(country.country);
              const starClass = isFavorite
                ? `${styles.favoriteBtn} ${styles.favoriteActive}`
                : styles.favoriteBtn;
              const starSymbol = isFavorite ? '★' : '☆';

              return (
                <tr
                  key={country.country}
                  className={rowClass}
                  onClick={() => handleRowClick(country.country)}
                >
                  <td className={`${styles.td} ${styles.favoriteCol}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={starClass}
                      onClick={(event) =>
                        handleFavoriteClick(event, country.country)
                      }
                    >
                      {starSymbol}
                    </Button>
                  </td>
                  {COUNTRY_TABLE_COLUMNS.map((col) => {
                    let alignClass = styles.alignLeft;
                    if (col.align === 'right') {
                      alignClass = styles.alignRight;
                    }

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
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
