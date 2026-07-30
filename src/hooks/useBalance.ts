// src/hooks/useBalance.ts
import { useSelector } from 'react-redux';
import { selectBalance, selectIsBalanceHidden } from '../store/selectors';

export const useBalance = () => {
  const balance         = useSelector(selectBalance);
  const isBalanceHidden = useSelector(selectIsBalanceHidden);
  return { balance, isBalanceHidden };
};