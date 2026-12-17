import { configureStore } from '@reduxjs/toolkit';

import { diseaseApi } from '@/api/diseaseApi.js';
import { filtersSlice } from '@/store/slices/filtersSlice.js';
import { themeSlice } from '@/store/slices/themeSlice.js';

export const store = configureStore({
  reducer: {
    [diseaseApi.reducerPath]: diseaseApi.reducer,
    filters: filtersSlice.reducer,
    theme: themeSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(diseaseApi.middleware),
});
