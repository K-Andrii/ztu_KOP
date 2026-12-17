import { CONTINENT_OPTIONS, MIN_CASES_OPTIONS } from '@/constants/filters.js';

import styles from './FilterPanel.module.css';

export default function FilterPanel({
  filters,
  filteredCount,
  totalCount,
  favoritesCount = 0,
  canReset,
  onSearchChange,
  onContinentChange,
  onMinCasesChange,
  onOnlyFavoritesChange,
  onReset,
}) {
  let favoritesLabel = 'Тільки обране';
  if (favoritesCount > 0) {
    favoritesLabel = `Тільки обране (${favoritesCount})`;
  }

  return (
    <section className={styles.panel}>
      <div className={styles.controls}>
        <div className={styles.field}>
          <label htmlFor="country-search" className={styles.label}>
            Пошук країни
          </label>
          <input
            id="country-search"
            type="search"
            className={styles.input}
            placeholder="Введіть назву країни..."
            value={filters.search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="continent-filter" className={styles.label}>
            Континент
          </label>
          <select
            id="continent-filter"
            className={styles.select}
            value={filters.continent}
            onChange={(event) => onContinentChange(event.target.value)}
          >
            {CONTINENT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="min-cases-filter" className={styles.label}>
            Мінімум випадків
          </label>
          <select
            id="min-cases-filter"
            className={styles.select}
            value={filters.minCases}
            onChange={(event) => onMinCasesChange(Number(event.target.value))}
          >
            {MIN_CASES_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.footerLeft}>
          <p className={styles.counter}>
            Знайдено: <strong>{filteredCount}</strong> із{' '}
            <strong>{totalCount}</strong>
          </p>

          <label htmlFor="only-favorites-filter" className={styles.checkboxRow}>
            <input
              id="only-favorites-filter"
              type="checkbox"
              className={styles.checkbox}
              checked={Boolean(filters.onlyFavorites)}
              onChange={(event) => onOnlyFavoritesChange(event.target.checked)}
            />
            <span>{favoritesLabel}</span>
          </label>
        </div>

        <button
          type="button"
          className={styles.resetBtn}
          disabled={!canReset}
          onClick={onReset}
        >
          Скинути фільтри
        </button>
      </div>
    </section>
  );
}
