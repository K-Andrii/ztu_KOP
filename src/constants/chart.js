export const CHART_TYPES = {
  BAR: 'bar',
  LINE: 'line',
};

export const DEFAULT_CHART_TYPE = 'bar';

export const TOP_COUNTRIES_LIMIT = 10;

export const HISTORICAL_DAYS = 30;

export const TOP_COUNTRIES_SERIES = [
  { dataKey: 'cases', label: 'Випадки', color: 'var(--color-accent)' },
  { dataKey: 'recovered', label: 'Одужало', color: 'var(--color-success)' },
];

export const HISTORICAL_SERIES = [
  { dataKey: 'cases', label: 'Випадки', color: 'var(--color-accent)' },
  { dataKey: 'deaths', label: 'Смерті', color: 'var(--color-error)' },
];
