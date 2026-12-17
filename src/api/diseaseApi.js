import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { API_BASE_URL, API_ENDPOINTS } from '@/constants/api.js';

export const diseaseApi = createApi({
  reducerPath: 'diseaseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
  }),
  endpoints: (builder) => ({
    getCountries: builder.query({
      query: () => API_ENDPOINTS.COUNTRIES,
    }),
  }),
});

export const { useGetCountriesQuery } = diseaseApi;
