import { createSlice } from '@reduxjs/toolkit';

import { DEFAULT_CHART_TYPE } from '@/constants/chart.js';

const initialState = {
  type: DEFAULT_CHART_TYPE,
};

export const chartSlice = createSlice({
  name: 'chart',
  initialState,
  reducers: {
    setChartType(state, action) {
      state.type = action.payload;
    },
  },
});

export const { setChartType } = chartSlice.actions;

export const selectChartType = (state) => state.chart.type;

export default chartSlice.reducer;
