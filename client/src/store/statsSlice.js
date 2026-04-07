import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../Services/api';

export const fetchDashboardStats = createAsyncThunk(
  'stats/fetchDashboard',
  async (params, { rejectWithValue }) => {
    try {
      const { month, year } = params || {};
      const query = month !== undefined ? `?month=${month}&year=${year}` : '';
      const response = await API.get(`/dashboard/stats${query}`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch dashboard stats');
    }
  }
);

export const fetchYearlyStats = createAsyncThunk(
  'stats/fetchYearly',
  async (year, { rejectWithValue }) => {
    try {
      const response = await API.get(`/dashboard/yearly?year=${year}`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch yearly stats');
    }
  }
);

const statsSlice = createSlice({
  name: 'stats',
  initialState: {
    totalExpense: 0,
    totalBudget: 0,
    remainingBudget: 0,
    categoryData: [],
    dailyData: [],
    recentExpenses: [],
    selectedMonth: new Date().getMonth(),
    selectedYear: new Date().getFullYear(),
    canAddExpense: true,
    yearlyData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setDate: (state, action) => {
      state.selectedMonth = action.payload.month;
      state.selectedYear = action.payload.year;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.totalExpense = action.payload.totalExpense;
        state.totalBudget = action.payload.totalBudget;
        state.remainingBudget = action.payload.remainingBudget;
        state.categoryData = action.payload.categoryData;
        state.dailyData = action.payload.dailyData;
        state.recentExpenses = action.payload.recentExpenses;
        state.selectedMonth = action.payload.selectedMonth;
        state.selectedYear = action.payload.selectedYear;
        state.canAddExpense = !action.payload.isFuture;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchYearlyStats.fulfilled, (state, action) => {
        state.yearlyData = action.payload;
      });
  },
});

export const { setDate } = statsSlice.actions;

export default statsSlice.reducer;
