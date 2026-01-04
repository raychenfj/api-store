import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  APIState,
  APIBasePayload,
  FetchAPIPayload,
  APISuccessPayload,
  APISFailurePayload,
} from "./types";

const initialState: APIState = {
  res: {},
  count: {},
  loading: {},
  loaded: {},
  errors: {},
};

const apiSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    increaseCount: (state, action: PayloadAction<APIBasePayload>) => {
      const { key } = action.payload;
      if (!state.count[key]) {
        state.count[key] = 0;
      }
      state.count[key]++;
    },
    decreaseCount: (state, action: PayloadAction<APIBasePayload>) => {
      const { key } = action.payload;
      if (state.count[key]) {
        state.count[key]--;
      }
      if (!state.count[key]) {
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        delete state.res[key],
          state.loaded[key],
          state.loading[key],
          state.errors[key];
      }
    },
    fetchAPI: (state: APIState, action: PayloadAction<FetchAPIPayload>) => {
      const { key } = action.payload;
      state.loading[key] = false;
      state.loaded[key] = false;
      state.errors[key] = null;
    },
    fetchAPIStart: (state: APIState, action: PayloadAction<APIBasePayload>) => {
      const { key } = action.payload;
      state.loading[key] = true;
      state.loaded[key] = false;
      state.errors[key] = null;
    },
    fetchAPISuccess: (state, action: PayloadAction<APISuccessPayload>) => {
      const { key, res } = action.payload;
      state.res[key] = res;
      state.loading[key] = false;
      state.loaded[key] = true;
      state.errors[key] = null;
    },
    fetchAPIFailure: (state, action: PayloadAction<APISFailurePayload>) => {
      const { key, error } = action.payload;
      state.res[key] = null;
      state.loading = { ...state.loading, [key]: false };
      state.loaded[key] = true;
      state.errors[key] = error;
    },
  },
});

export const {
  increaseCount,
  decreaseCount,
  fetchAPI,
  fetchAPIStart,
  fetchAPISuccess,
  fetchAPIFailure,
} = apiSlice.actions;

export const apiReducer = apiSlice.reducer;
