import { useGetCountriesQuery } from '@/api/diseaseApi.js';
import {
  calculateKpis,
  filterCountries,
  sortCountries,
} from '@/helpers/statsHelpers.js';

export function useCountriesData({ filters, favorites = [], sortConfig } = {}) {
  const {
    data: countries = [],
    isLoading,
    isError,
    refetch,
  } = useGetCountriesQuery();

  const filteredCountries = filterCountries(countries, filters, favorites);
  const sortedCountries = sortCountries(filteredCountries, sortConfig);
  const kpis = calculateKpis(filteredCountries);

  const totalCount = countries.length;
  const filteredCount = filteredCountries.length;
  const isEmpty = !isLoading && !isError && filteredCount === 0;

  return {
    data: sortedCountries,
    totalCount,
    filteredCount,
    kpis,
    loading: isLoading,
    error: isError,
    isEmpty,
    refetch,
  };
}
