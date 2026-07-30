// src/store/selectors/index.ts
import { createSelector } from 'reselect';
import { RootState }      from '../index';

// Wallet selectors
export const selectBalance         = (state: RootState) => state.wallet.balance;
export const selectIsBalanceHidden = (state: RootState) => state.wallet.isBalanceHidden;

// Transaction selectors — memoized
export const selectAllTransactions = createSelector(
  (state: RootState) => state.transactions.byId,
  (state: RootState) => state.transactions.allIds,
  (byId, allIds) => allIds.map(id => byId[id])
);

export const selectRecentTransactions = createSelector(
  selectAllTransactions,
  (transactions) => transactions.slice(0, 5)
);

export const selectTransactionsByType = createSelector(
  selectAllTransactions,
  (_: RootState, type: 'credit' | 'debit') => type,
  (transactions, type) => transactions.filter(t => t.type === type)
);

export const selectTotalSpent = createSelector(
  selectAllTransactions,
  (transactions) => transactions
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + t.amount, 0)
);

// ── Notification selectors ──────────────────────────────────
export const selectNotifications = (state: RootState) => state.notifications.items;
export const selectUnreadCount = createSelector(
  selectNotifications,
  (notifications) => notifications.filter(n => !n.read).length
);

// User selectors
export const selectUser            = (state: RootState) => state.user.data;
export const selectIsAuthenticated = (state: RootState) => state.user.isAuthenticated;