export const DEFAULT_FILTERS = {
  search: '',
  continent: 'All',
  minCases: 0,
  onlyFavorites: false,
};

export const DEBOUNCE_DELAY_MS = 400;

export const CONTINENT_OPTIONS = [
  { value: 'All', label: 'Усі континенти' },
  { value: 'Europe', label: 'Європа' },
  { value: 'North America', label: 'Північна Америка' },
  { value: 'South America', label: 'Південна Америка' },
  { value: 'Asia', label: 'Азія' },
  { value: 'Africa', label: 'Африка' },
  { value: 'Australia-Oceania', label: 'Австралія та Океанія' },
];

export const MIN_CASES_OPTIONS = [
  { value: 0, label: 'Будь-яка кількість' },
  { value: 100000, label: '100 тис.+' },
  { value: 1000000, label: '1 млн+' },
  { value: 10000000, label: '10 млн+' },
];
