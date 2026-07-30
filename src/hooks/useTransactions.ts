// src/hooks/useTransactions.ts
import { useSelector } from 'react-redux';
import { selectAllTransactions, selectRecentTransactions } from '../store/selectors';

export const useTransactions = () => {
  return useSelector(selectAllTransactions);
};

export const useRecentTransactions = () => {
  return useSelector(selectRecentTransactions);
};