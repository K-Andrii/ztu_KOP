import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const diseaseApi = createApi({
  reducerPath: 'diseaseApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://disease.sh/v3/covid-19/',
  }),
  endpoints: (builder) => ({
    getCountries: builder.query({
      query: () => '/countries',
    }),
  }),
});

export const { useGetCountriesQuery } = diseaseApi;
