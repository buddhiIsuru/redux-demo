import { configureStore, createSlice } from '@reduxjs/toolkit';
import { dashboardReducer } from './Slice/DashboardSlice';

// Store Configuration
export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
});


