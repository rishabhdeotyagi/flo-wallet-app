// src/constants/index.ts

export const APP_NAME = 'Flo';

export const MOCK_USER: import('../types').User = {
  id:        'user_001',
  name:      'Rishabh Tyagi',
  phone:     '+91 88007 79126',
  email:     'rishabhdeotyagi@gmail.com',
  upiId:     'rishabh@flo',
  kycStatus: 'verified',
};

export const MOCK_BALANCE = 24850.75;

export const TRANSACTION_CATEGORIES = {
  food:          { label: 'Food & Dining',  icon: '🍕', color: '#F59E0B' },
  transport:     { label: 'Transport',      icon: '🚗', color: '#3B82F6' },
  shopping:      { label: 'Shopping',       icon: '🛍️', color: '#EC4899' },
  bills:         { label: 'Bills',          icon: '📱', color: '#8B5CF6' },
  entertainment: { label: 'Entertainment',  icon: '🎬', color: '#EF4444' },
  health:        { label: 'Health',         icon: '💊', color: '#10B981' },
  other:         { label: 'Other',          icon: '💸', color: '#6B7280' },
};

export const MOCK_TRANSACTIONS: import('../types').Transaction[] = [
  {
    id:          'txn_001',
    type:        'credit',
    amount:      5000,
    title:       'Salary Credit',
    description: 'Monthly salary',
    category:    'other',
    timestamp:   new Date().toISOString(),
    status:      'success',
    reference:   'REF001',
  },
  {
    id:          'txn_002',
    type:        'debit',
    amount:      450,
    title:       'Swiggy',
    description: 'Food order',
    category:    'food',
    timestamp:   new Date(Date.now() - 3600000).toISOString(),
    status:      'success',
    reference:   'REF002',
    merchant:    'Swiggy',
  },
  {
    id:          'txn_003',
    type:        'debit',
    amount:      199,
    title:       'Netflix',
    description: 'Subscription',
    category:    'entertainment',
    timestamp:   new Date(Date.now() - 7200000).toISOString(),
    status:      'success',
    reference:   'REF003',
    merchant:    'Netflix',
  },
  {
    id:          'txn_004',
    type:        'credit',
    amount:      2000,
    title:       'Refund',
    description: 'Amazon refund',
    category:    'shopping',
    timestamp:   new Date(Date.now() - 86400000).toISOString(),
    status:      'success',
    reference:   'REF004',
  },
  {
    id:          'txn_005',
    type:        'debit',
    amount:      800,
    title:       'Uber',
    description: 'Cab ride',
    category:    'transport',
    timestamp:   new Date(Date.now() - 172800000).toISOString(),
    status:      'success',
    reference:   'REF005',
    merchant:    'Uber',
  },
];

export const MOCK_CONTACTS: import('../types').Contact[] = [
  { id: 'c1', name: 'Priya Sharma',  phone: '9876543210', upiId: 'priya@upi'  },
  { id: 'c2', name: 'Rahul Gupta',   phone: '9876543211', upiId: 'rahul@upi'  },
  { id: 'c3', name: 'Amit Singh',    phone: '9876543212', upiId: 'amit@upi'   },
  { id: 'c4', name: 'Neha Verma',    phone: '9876543213', upiId: 'neha@upi'   },
  { id: 'c5', name: 'Karan Mehta',   phone: '9876543214', upiId: 'karan@upi'  },
];

export const MOCK_BUDGETS: Record<string, number> = {
  food:          3000,
  transport:     2000,
  shopping:      5000,
  entertainment: 1500,
};