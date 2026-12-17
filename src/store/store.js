import { configureStore } from '@reduxjs/toolkit';

import { diseaseApi } from '@/api/diseaseApi.js';

export const store = configureStore({
  reducer: {
    [diseaseApi.reducerPath]: diseaseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(diseaseApi.middleware),
});
