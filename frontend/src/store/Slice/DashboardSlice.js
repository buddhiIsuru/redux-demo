import { createSlice } from "@reduxjs/toolkit";
import { fetchDashboardSummery, fetchRecentOrders } from "../../thunk/DashboardThunk";

const initialState = {
    data: [],
    recentOrders: [],
    loading: false,
    error: null,
};

export const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
    },

    extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardSummery.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardSummery.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDashboardSummery.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchRecentOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRecentOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.recentOrders = action.payload;
      })
      .addCase(fetchRecentOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {} = dashboardSlice.actions;
export const dashboardReducer = dashboardSlice.reducer;