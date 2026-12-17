export const ROUTES = {
  HOME: '/',
  COUNTRY_BASE: '/country',
  COUNTRY_DETAILS: '/country/:name',
};

export function getCountryPath(countryName) {
  return `${ROUTES.COUNTRY_BASE}/${encodeURIComponent(countryName)}`;
}
