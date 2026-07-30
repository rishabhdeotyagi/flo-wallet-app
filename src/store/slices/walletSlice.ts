// src/store/slices/walletSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Wallet } from '../../types';

const initialState: Wallet = {
  balance:         24850.75,
  currency:        'INR',
  lastUpdated:     new Date().toISOString(),
  isBalanceHidden: false,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    updateBalance: (state, action: PayloadAction<number>) => {
      state.balance     = action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    addFunds: (state, action: PayloadAction<number>) => {
      state.balance    += action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    deductFunds: (state, action: PayloadAction<number>) => {
      state.balance    -= action.payload;
      state.lastUpdated = new Date().toISOString();
    },
    toggleBalanceVisibility: (state) => {
      state.isBalanceHidden = !state.isBalanceHidden;
    },
  },
});

export const {
  updateBalance,
  addFunds,
  deductFunds,
  toggleBalanceVisibility,
} = walletSlice.actions;

export default walletSlice.reducer;