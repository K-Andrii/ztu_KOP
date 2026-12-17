import { configureStore } from '@reduxjs/toolkit';

import { diseaseApi } from '@/api/diseaseApi.js';
import { chartSlice } from '@/store/slices/chartSlice.js';
import { favoritesSlice } from '@/store/slices/favoritesSlice.js';
import { filtersSlice } from '@/store/slices/filtersSlice.js';
import { themeSlice } from '@/store/slices/themeSlice.js';

export const store = configureStore({
  reducer: {
    [diseaseApi.reducerPath]: diseaseApi.reducer,
    filters: filtersSlice.reducer,
    theme: themeSlice.reducer,
    favorites: favoritesSlice.reducer,
    chart: chartSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(diseaseApi.middleware),
});
