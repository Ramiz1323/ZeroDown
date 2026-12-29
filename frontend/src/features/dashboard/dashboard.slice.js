import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { dashboardApi } from "./dashboard.api";

export const runInfraProbe = createAsyncThunk(
  "dashboard/runInfraProbe",
  async (path, { rejectWithValue }) => {
    const start = performance.now();
    try {
      const data = await dashboardApi.probeEndpoint(path);
      return {
        path,
        latencyMs: Math.round(performance.now() - start),
        data
      };
    } catch (err) {
      return rejectWithValue({
        path,
        latencyMs: Math.round(performance.now() - start),
        error: err.message
      });
    }
  },
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    lastResult: null,
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(runInfraProbe.pending, (state) => {
        state.loading = true;
      })
      .addCase(runInfraProbe.fulfilled, (state, action) => {
        state.loading = false;
        state.lastResult = action.payload;
      })
      .addCase(runInfraProbe.rejected, (state, action) => {
        state.loading = false;
        state.lastResult = action.payload;
      });
  },
});

export default dashboardSlice.reducer;