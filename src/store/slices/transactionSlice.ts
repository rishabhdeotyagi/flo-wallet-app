// src/store/slices/transactionSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Transaction } from '../../types';
import { MOCK_TRANSACTIONS } from '../../constants';

// Normalized store — ID keyed dictionary
interface TransactionState {
  byId:    Record<string, Transaction>;
  allIds:  string[];
  loading: boolean;
  error:   string | null;
}

const initialState: TransactionState = {
  byId:    MOCK_TRANSACTIONS.reduce((acc, txn) => {
    acc[txn.id] = txn;
    return acc;
  }, {} as Record<string, Transaction>),
  allIds:  MOCK_TRANSACTIONS.map(t => t.id),
  loading: false,
  error:   null,
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      const txn = action.payload;
      state.byId[txn.id] = txn;
      state.allIds.unshift(txn.id); // newest first
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { addTransaction, setLoading, setError } = transactionSlice.actions;
export default transactionSlice.reducer;