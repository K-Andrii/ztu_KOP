import { TOP_COUNTRIES_LIMIT } from '@/constants/chart.js';
import { toSafeNumber } from '@/helpers/statsHelpers.js';

function formatTimelineDate(dateStr) {
  const parts = String(dateStr).split('/');
  if (parts.length !== 3) {
    return String(dateStr);
  }

  const [month, day, year] = parts;
  return `${day.padStart(2, '0')}.${month.padStart(2, '0')}.${year}`;
}

export function buildTopCountriesChartData(
  countries,
  limit = TOP_COUNTRIES_LIMIT,
) {
  if (!Array.isArray(countries) || countries.length === 0) {
    return [];
  }

  return [...countries]
    .sort((a, b) => toSafeNumber(b?.cases) - toSafeNumber(a?.cases))
    .slice(0, limit)
    .map((item) => ({
      name: String(item?.country ?? '-'),
      cases: toSafeNumber(item?.cases),
      recovered: toSafeNumber(item?.recovered),
      deaths: toSafeNumber(item?.deaths),
    }));
}

export function buildHistoricalChartData(historyData) {
  const timeline = historyData?.timeline;
  const casesByDate = timeline?.cases;

  if (!casesByDate || typeof casesByDate !== 'object') {
    return [];
  }

  const deathsByDate = timeline?.deaths ?? {};
  const recoveredByDate = timeline?.recovered ?? {};

  return Object.keys(casesByDate).map((dateKey) => ({
    date: formatTimelineDate(dateKey),
    cases: toSafeNumber(casesByDate[dateKey]),
    deaths: toSafeNumber(deathsByDate[dateKey]),
    recovered: toSafeNumber(recoveredByDate[dateKey]),
  }));
}

export function formatCompactNumber(value) {
  const num = toSafeNumber(value);
  const abs = Math.abs(num);

  if (abs >= 1_000_000_000) {
    const formatted = (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '');
    return `${formatted} млрд`;
  }

  if (abs >= 1_000_000) {
    const formatted = (num / 1_000_000).toFixed(1).replace(/\.0$/, '');
    return `${formatted} млн`;
  }

  if (abs >= 1_000) {
    const formatted = (num / 1_000).toFixed(1).replace(/\.0$/, '');
    return `${formatted} тис.`;
  }

  return num.toLocaleString('uk-UA');
}
