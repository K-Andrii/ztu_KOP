import { createSlice } from '@reduxjs/toolkit';

import { DEFAULT_FILTERS } from '@/constants/filters.js';

export const filtersSlice = createSlice({
  name: 'filters',
  initialState: DEFAULT_FILTERS,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setContinent(state, action) {
      state.continent = action.payload;
    },
    setMinCases(state, action) {
      const parsed = Number(action.payload);
      state.minCases = Number.isFinite(parsed) ? parsed : 0;
    },
    setOnlyFavorites(state, action) {
      state.onlyFavorites = Boolean(action.payload);
    },
    resetFilters() {
      return DEFAULT_FILTERS;
    },
  },
});

export const {
  setSearch,
  setContinent,
  setMinCases,
  setOnlyFavorites,
  resetFilters,
} = filtersSlice.actions;

export const selectFilters = (state) => state.filters;

export default filtersSlice.reducer;
