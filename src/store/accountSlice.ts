import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { AccountProfile, AccountStatus } from '../constants/accountProfile';
import { parseAccountProfile } from './accountApi';

type AccountState = {
  profile: AccountProfile | null;
  status: AccountStatus;
  error: string | null;
};

const initialState: AccountState = {
  profile: null,
  status: 'idle',
  error: null,
};

export const fetchAccount = createAsyncThunk('account/fetch', async () => {
  const accountUrl = process.env.EXPO_PUBLIC_ACCOUNT_API_URL;
  if (!accountUrl) {
    throw new Error('Missing EXPO_PUBLIC_ACCOUNT_API_URL. Copy .env.example to .env and restart Expo.');
  }

  const response = await fetch(accountUrl);
  if (!response.ok) {
    throw new Error(`Account request failed with status ${response.status}`);
  }

  const payload: unknown = await response.json();
  return parseAccountProfile(payload);
});

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccount.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAccount.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchAccount.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Unable to load account details.';
      });
  },
});

export default accountSlice.reducer;
