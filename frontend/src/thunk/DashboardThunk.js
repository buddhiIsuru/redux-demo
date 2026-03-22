import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

export const fetchDashboardSummery = createAsyncThunk(
  "dashboard/fetchSummery",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/dashboard/summery");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchRecentOrders = createAsyncThunk(
  "dashboard/fetchRecentOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/dashboard/recent-orders");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);