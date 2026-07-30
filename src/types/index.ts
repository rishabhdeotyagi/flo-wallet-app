// src/types/index.ts

export type TransactionType = 'credit' | 'debit';

export type TransactionCategory =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'bills'
  | 'entertainment'
  | 'health'
  | 'other';

export interface Transaction {
  id:          string;
  type:        TransactionType;
  amount:      number;
  title:       string;
  description: string;
  category:    TransactionCategory;
  timestamp:   string;
  status:      'success' | 'pending' | 'failed';
  reference:   string;
  merchant?:   string;
}

export interface User {
  id:          string;
  name:        string;
  phone:       string;
  email:       string;
  upiId:       string;
  avatar?:     string;
  kycStatus:   'pending' | 'verified';
}

export interface Wallet {
  balance:       number;
  currency:      string;
  lastUpdated:   string;
  isBalanceHidden: boolean;
}

export interface Contact {
  id:     string;
  name:   string;
  phone:  string;
  upiId:  string;
  avatar?: string;
}

export interface Budget {
  category:  TransactionCategory;
  limit:     number;
  spent:     number;
  month:     string;
}