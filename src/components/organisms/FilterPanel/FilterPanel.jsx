import Badge from '@/components/atoms/Badge/Badge.jsx';
import Button from '@/components/atoms/Button/Button.jsx';
import Card from '@/components/atoms/Card/Card.jsx';
import Checkbox from '@/components/atoms/Checkbox/Checkbox.jsx';
import Input from '@/components/atoms/Input/Input.jsx';
import Select from '@/components/atoms/Select/Select.jsx';
import FormField from '@/components/molecules/FormField/FormField.jsx';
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
    <Card padding="md" className={styles.panel}>
      <div className={styles.controls}>
        <FormField label="Пошук країни" htmlFor="country-search">
          <Input
            id="country-search"
            type="search"
            placeholder="Введіть назву країни..."
            value={filters.search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </FormField>

        <FormField label="Континент" htmlFor="continent-filter">
          <Select
            id="continent-filter"
            value={filters.continent}
            options={CONTINENT_OPTIONS}
            onChange={(event) => onContinentChange(event.target.value)}
          />
        </FormField>

        <FormField label="Мінімум випадків" htmlFor="min-cases-filter">
          <Select
            id="min-cases-filter"
            value={filters.minCases}
            options={MIN_CASES_OPTIONS}
            onChange={(event) => onMinCasesChange(Number(event.target.value))}
          />
        </FormField>
      </div>

      <div className={styles.footer}>
        <div className={styles.footerLeft}>
          <Badge variant="default">
            Знайдено: {filteredCount} із {totalCount}
          </Badge>

          <Checkbox
            id="only-favorites-filter"
            checked={Boolean(filters.onlyFavorites)}
            label={favoritesLabel}
            onChange={(event) => onOnlyFavoritesChange(event.target.checked)}
          />
        </div>

        <Button
          variant="secondary"
          size="sm"
          disabled={!canReset}
          onClick={onReset}
        >
          Скинути фільтри
        </Button>
      </div>
    </Card>
  );
}
