export const API_BASE_URL = 'https://disease.sh/v3/covid-19/';

export const API_ENDPOINTS = {
  COUNTRIES: '/countries',
  HISTORICAL: '/historical',
  countryByName: (name) => `/countries/${encodeURIComponent(name)}?strict=true`,
};
