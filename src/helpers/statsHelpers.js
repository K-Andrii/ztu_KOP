function toSafeNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatNumber(value) {
  return toSafeNumber(value).toLocaleString('uk-UA');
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

  const recoveryRate =
    totals.cases > 0
      ? ((totals.recovered / totals.cases) * 100).toFixed(1)
      : '0.0';

  const fatalityRate =
    totals.cases > 0
      ? ((totals.deaths / totals.cases) * 100).toFixed(2)
      : '0.00';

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
