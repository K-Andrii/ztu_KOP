import { DEFAULT_FILTERS } from '@/constants/filters.js';

export function toSafeNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatNumber(value) {
  return toSafeNumber(value).toLocaleString('uk-UA');
}

export function formatUpdatedDate(timestamp) {
  const parsed = Number(timestamp);
  if (!timestamp || !Number.isFinite(parsed) || parsed <= 0) {
    return '-';
  }

  const date = new Date(parsed);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  return date.toLocaleString('uk-UA');
}

export function filterCountries(countries, filters, favorites = []) {
  if (!Array.isArray(countries) || countries.length === 0) {
    return [];
  }

  const {
    search = DEFAULT_FILTERS.search,
    continent = DEFAULT_FILTERS.continent,
    minCases = DEFAULT_FILTERS.minCases,
    onlyFavorites = DEFAULT_FILTERS.onlyFavorites,
  } = filters ?? {};

  const normalizedSearch = String(search).trim().toLowerCase();
  const minCasesThreshold = toSafeNumber(minCases);
  const favoriteSet = new Set(Array.isArray(favorites) ? favorites : []);

  return countries.filter((item) => {
    if (onlyFavorites && !favoriteSet.has(item?.country)) {
      return false;
    }

    if (normalizedSearch) {
      const countryName = String(item?.country ?? '').toLowerCase();
      if (!countryName.includes(normalizedSearch)) {
        return false;
      }
    }

    if (continent !== 'All' && item?.continent !== continent) {
      return false;
    }

    return toSafeNumber(item?.cases) >= minCasesThreshold;
  });
}

export function hasActiveFilters(filters) {
  if (!filters) {
    return false;
  }

  const searchChanged =
    (filters.search ?? DEFAULT_FILTERS.search) !== DEFAULT_FILTERS.search;
  const continentChanged =
    (filters.continent ?? DEFAULT_FILTERS.continent) !==
    DEFAULT_FILTERS.continent;
  const minCasesChanged =
    toSafeNumber(filters.minCases) !== DEFAULT_FILTERS.minCases;
  const favoritesChanged =
    Boolean(filters.onlyFavorites) !== DEFAULT_FILTERS.onlyFavorites;

  return (
    searchChanged || continentChanged || minCasesChanged || favoritesChanged
  );
}

export function calculateKpis(countries) {
  const list = Array.isArray(countries) ? countries : [];

  const totals = list.reduce(
    (acc, item) => ({
      cases: acc.cases + toSafeNumber(item?.cases),
      todayCases: acc.todayCases + toSafeNumber(item?.todayCases),
      recovered: acc.recovered + toSafeNumber(item?.recovered),
      deaths: acc.deaths + toSafeNumber(item?.deaths),
    }),
    { cases: 0, todayCases: 0, recovered: 0, deaths: 0 },
  );

  let recoveryRate = '0.0';
  let fatalityRate = '0.00';

  if (totals.cases > 0) {
    recoveryRate = ((totals.recovered / totals.cases) * 100).toFixed(1);
    fatalityRate = ((totals.deaths / totals.cases) * 100).toFixed(2);
  }

  return {
    totals,
    casesValue: formatNumber(totals.cases),
    recoveredValue: formatNumber(totals.recovered),
    deathsValue: formatNumber(totals.deaths),
    casesTrend: `+${formatNumber(totals.todayCases)} за сьогодні`,
    recoveredTrend: `${recoveryRate}% одужань`,
    deathsTrend: `${fatalityRate}% летальність`,
  };
}

export function getNextSortConfig(prevConfig, key) {
  if (prevConfig?.key === key) {
    return {
      key,
      direction: prevConfig.direction === 'asc' ? 'desc' : 'asc',
    };
  }

  return {
    key,
    direction: key === 'country' ? 'asc' : 'desc',
  };
}

// Імутабельне сортування
export function sortCountries(countries, sortConfig) {
  if (!Array.isArray(countries) || countries.length === 0) {
    return [];
  }

  const { key = 'cases', direction = 'desc' } = sortConfig ?? {};
  const order = direction === 'asc' ? 1 : -1;

  return [...countries].sort((a, b) => {
    if (key === 'country') {
      const nameA = String(a?.country ?? '');
      const nameB = String(b?.country ?? '');
      return nameA.localeCompare(nameB, 'uk-UA') * order;
    }

    const diff = toSafeNumber(a?.[key]) - toSafeNumber(b?.[key]);
    if (diff !== 0) {
      return diff * order;
    }

    return String(a?.country ?? '').localeCompare(
      String(b?.country ?? ''),
      'uk-UA',
    );
  });
}
