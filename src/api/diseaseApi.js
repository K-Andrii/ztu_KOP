import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_BASE_URL, API_ENDPOINTS } from '@/constants/api.js';
import { HISTORICAL_DAYS } from '@/constants/chart.js';

export const diseaseApi = createApi({
  reducerPath: 'diseaseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
  }),
  endpoints: (builder) => ({
    getCountries: builder.query({
      query: () => API_ENDPOINTS.COUNTRIES,
    }),
    getCountryByName: builder.query({
      query: (name) => API_ENDPOINTS.countryByName(name),
    }),
    getCountryHistory: builder.query({
      query: (name) =>
        `${API_ENDPOINTS.HISTORICAL}/${encodeURIComponent(name)}?lastdays=${HISTORICAL_DAYS}`,
    }),
  }),
});

export const {
  useGetCountriesQuery,
  useGetCountryByNameQuery,
  useGetCountryHistoryQuery,
} = diseaseApi;
