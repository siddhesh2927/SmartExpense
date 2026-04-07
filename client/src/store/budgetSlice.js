import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../Services/api';

export const fetchBudget = createAsyncThunk('budget/fetch', async (params, { rejectWithValue }) => {
  try {
    const { month, year, isYearly } = params || {};
    const query = new URLSearchParams({
      month: month !== undefined ? month : new Date().getMonth(),
      year: year !== undefined ? year : new Date().getFullYear(),
      isYearly: isYearly || false
    }).toString();
    
    const response = await API.get(`/budget?${query}`);
    return response.data.total || 0;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch budget');
  }
});

export const updateBudget = createAsyncThunk('budget/update', async (budgetData, { rejectWithValue }) => {
  try {
    const response = await API.post('/budget', budgetData);
    return response.data.total;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update budget');
  }
});

const budgetSlice = createSlice({
  name: 'budget',
  initialState: {
    total: 0,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBudget.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBudget.fulfilled, (state, action) => {
        state.loading = false;
        state.total = action.payload;
      })
      .addCase(fetchBudget.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateBudget.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBudget.fulfilled, (state, action) => {
        state.loading = false;
        state.total = action.payload;
      })
      .addCase(updateBudget.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default budgetSlice.reducer;
