export const DEFAULT_SORT_CONFIG = {
  key: 'cases',
  direction: 'desc',
};

export const COUNTRY_TABLE_COLUMNS = [
  {
    key: 'country',
    label: 'Країна',
    sortable: true,
    align: 'left',
    type: 'country',
  },
  {
    key: 'continent',
    label: 'Континент',
    sortable: false,
    align: 'left',
    type: 'text',
  },
  {
    key: 'cases',
    label: 'Випадки',
    sortable: true,
    align: 'right',
    type: 'number',
  },
  {
    key: 'recovered',
    label: 'Одужало',
    sortable: true,
    align: 'right',
    type: 'recovered',
  },
  {
    key: 'deaths',
    label: 'Смерті',
    sortable: true,
    align: 'right',
    type: 'deaths',
  },
  {
    key: 'active',
    label: 'Активні',
    sortable: true,
    align: 'right',
    type: 'number',
  },
];
