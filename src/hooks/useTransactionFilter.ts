// src/hooks/useTransactionFilter.ts
import { useState, useMemo } from 'react';
import { useTransactions } from './useTransactions';
import { TransactionType, TransactionCategory } from '../types';

export const useTransactionFilter = () => {
  const allTransactions = useTransactions();

  const [search, setSearch]     = useState('');
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<TransactionCategory | 'all'>('all');

  const filtered = useMemo(() => {
    return allTransactions
      .filter(t => typeFilter === 'all' || t.type === typeFilter)
      .filter(t => categoryFilter === 'all' || t.category === categoryFilter)
      .filter(t => {
        if (!search.trim()) return true;
        const query = search.toLowerCase();
        return (
          t.title.toLowerCase().includes(query) ||
          t.merchant?.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query)
        );
      });
  }, [allTransactions, search, typeFilter, categoryFilter]);

  const resetFilters = () => {
    setSearch('');
    setTypeFilter('all');
    setCategoryFilter('all');
  };

  return {
    filtered,
    search, setSearch,
    typeFilter, setTypeFilter,
    categoryFilter, setCategoryFilter,
    resetFilters,
  };
};