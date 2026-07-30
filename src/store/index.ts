// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import walletReducer        from './slices/walletSlice';
import transactionReducer   from './slices/transactionSlice';
import userReducer          from './slices/userSlice';
import notificationReducer  from './slices/notificationSlice';

export const store = configureStore({
  reducer: {
    wallet:        walletReducer,
    transactions:  transactionReducer,
    user:          userReducer,
    notifications: notificationReducer,
  },
});

export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;