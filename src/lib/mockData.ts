// Mock data for Fintrik Phase 1 Dashboard
// All currency values in INR, formatted via Intl.NumberFormat

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export const formatCurrencyFull = (amount: number): string =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

// ---------- ACCOUNTS ----------
export interface Account {
  id: string;
  account_name: string;
  type: 'savings' | 'credit_card' | 'investment';
  current_balance: number;
  bank_icon: string;
  last_4: string;
  color: string;
}

export const accounts: Account[] = [
  {
    id: 'acc-1',
    account_name: 'HDFC Savings',
    type: 'savings',
    current_balance: 124500,
    bank_icon: '🏦',
    last_4: '4521',
    color: '#3B82F6',
  },
  {
    id: 'acc-2',
    account_name: 'SBI Credit Card',
    type: 'credit_card',
    current_balance: -18200,
    bank_icon: '💳',
    last_4: '8834',
    color: '#EF4444',
  },
  {
    id: 'acc-3',
    account_name: 'Groww Investments',
    type: 'investment',
    current_balance: 45000,
    bank_icon: '📈',
    last_4: '7712',
    color: '#10B981',
  },
];

// ---------- TRANSACTIONS ----------
export type TransactionCategory =
  | 'Food & Dining'
  | 'Rent & Housing'
  | 'Shopping'
  | 'Entertainment'
  | 'Transport'
  | 'Subscriptions'
  | 'Investment'
  | 'Transfer'
  | 'Income'
  | 'Utilities';

export interface Transaction {
  id: string;
  account_id: string;
  amount: number;
  category: TransactionCategory;
  merchant: string;
  is_transfer: boolean;
  raw_text: string;
  created_at: string;
  type: 'credit' | 'debit';
  icon: string;
}

export const transactions: Transaction[] = [
  {
    id: 'txn-1',
    account_id: 'acc-1',
    amount: -499,
    category: 'Food & Dining',
    merchant: 'Zomato',
    is_transfer: false,
    raw_text: 'Debited INR 499.00 from A/c XX4521 to Zomato UPI',
    created_at: '2026-03-26T11:30:00+05:30',
    type: 'debit',
    icon: '🍕',
  },
  {
    id: 'txn-2',
    account_id: 'acc-1',
    amount: -1299,
    category: 'Shopping',
    merchant: 'Amazon India',
    is_transfer: false,
    raw_text: 'Debited INR 1,299.00 from A/c XX4521 to Amazon UPI',
    created_at: '2026-03-26T09:15:00+05:30',
    type: 'debit',
    icon: '📦',
  },
  {
    id: 'txn-3',
    account_id: 'acc-1',
    amount: -15000,
    category: 'Rent & Housing',
    merchant: 'House Rent',
    is_transfer: false,
    raw_text: 'Debited INR 15,000.00 from A/c XX4521 NEFT Rent',
    created_at: '2026-03-25T10:00:00+05:30',
    type: 'debit',
    icon: '🏠',
  },
  {
    id: 'txn-4',
    account_id: 'acc-1',
    amount: -199,
    category: 'Subscriptions',
    merchant: 'Netflix',
    is_transfer: false,
    raw_text: 'Debited INR 199.00 from A/c XX4521 Netflix Subscription',
    created_at: '2026-03-24T00:10:00+05:30',
    type: 'debit',
    icon: '🎬',
  },
  {
    id: 'txn-5',
    account_id: 'acc-1',
    amount: -350,
    category: 'Food & Dining',
    merchant: 'Swiggy',
    is_transfer: false,
    raw_text: 'Debited INR 350.00 from A/c XX4521 to Swiggy UPI',
    created_at: '2026-03-23T20:45:00+05:30',
    type: 'debit',
    icon: '🍔',
  },
  {
    id: 'txn-6',
    account_id: 'acc-2',
    amount: -2499,
    category: 'Shopping',
    merchant: 'Myntra',
    is_transfer: false,
    raw_text: 'SBI CC XX8834 used at Myntra INR 2,499.00',
    created_at: '2026-03-23T14:20:00+05:30',
    type: 'debit',
    icon: '👗',
  },
  {
    id: 'txn-7',
    account_id: 'acc-1',
    amount: -150,
    category: 'Transport',
    merchant: 'Uber',
    is_transfer: false,
    raw_text: 'Debited INR 150.00 from A/c XX4521 to Uber UPI',
    created_at: '2026-03-22T08:30:00+05:30',
    type: 'debit',
    icon: '🚗',
  },
  {
    id: 'txn-8',
    account_id: 'acc-1',
    amount: 75000,
    category: 'Income',
    merchant: 'Salary — TechCorp',
    is_transfer: false,
    raw_text: 'Credited INR 75,000.00 to A/c XX4521 NEFT Salary',
    created_at: '2026-03-21T09:00:00+05:30',
    type: 'credit',
    icon: '💰',
  },
  {
    id: 'txn-9',
    account_id: 'acc-1',
    amount: -10000,
    category: 'Transfer',
    merchant: 'Self Transfer → Groww',
    is_transfer: true,
    raw_text: 'Debited INR 10,000.00 from A/c XX4521 IMPS to Groww',
    created_at: '2026-03-21T10:05:00+05:30',
    type: 'debit',
    icon: '🔄',
  },
  {
    id: 'txn-10',
    account_id: 'acc-3',
    amount: 10000,
    category: 'Transfer',
    merchant: 'Self Transfer ← HDFC',
    is_transfer: true,
    raw_text: 'Credited INR 10,000.00 to Groww from HDFC',
    created_at: '2026-03-21T10:05:30+05:30',
    type: 'credit',
    icon: '🔄',
  },
  {
    id: 'txn-11',
    account_id: 'acc-2',
    amount: -899,
    category: 'Entertainment',
    merchant: 'BookMyShow',
    is_transfer: false,
    raw_text: 'SBI CC XX8834 used at BookMyShow INR 899.00',
    created_at: '2026-03-20T18:00:00+05:30',
    type: 'debit',
    icon: '🎭',
  },
  {
    id: 'txn-12',
    account_id: 'acc-1',
    amount: -1200    ,
    category: 'Utilities',
    merchant: 'Electricity Bill',
    is_transfer: false,
    raw_text: 'Debited INR 1,200.00 from A/c XX4521 BBPS Electricity',
    created_at: '2026-03-19T12:00:00+05:30',
    type: 'debit',
    icon: '⚡',
  },
];

// ---------- GOALS ----------
export interface Goal {
  id: string;
  goal_name: string;
  target_amount: number;
  current_amount: number;
  status: 'active' | 'completed' | 'archived';
  icon: string;
  color: string;
}

export const goals: Goal[] = [
  {
    id: 'goal-1',
    goal_name: 'New MacBook Pro',
    target_amount: 200000,
    current_amount: 90000,
    status: 'active',
    icon: '💻',
    color: '#8B5CF6',
  },
  {
    id: 'goal-2',
    goal_name: 'Emergency Fund',
    target_amount: 300000,
    current_amount: 216000,
    status: 'active',
    icon: '🛡️',
    color: '#10B981',
  },
  {
    id: 'goal-3',
    goal_name: 'Goa Trip',
    target_amount: 25000,
    current_amount: 8500,
    status: 'active',
    icon: '✈️',
    color: '#F59E0B',
  },
];

// ---------- SPENDING BY CATEGORY ----------
export interface SpendingCategory {
  category: string;
  amount: number;
  fill: string;
  icon: string;
}

export const monthlySpending: SpendingCategory[] = [
  { category: 'Rent & Housing', amount: 15000, fill: '#EF4444', icon: '🏠' },
  { category: 'Food & Dining', amount: 8490, fill: '#F97316', icon: '🍕' },
  { category: 'Shopping', amount: 6800, fill: '#8B5CF6', icon: '🛒' },
  { category: 'Subscriptions', amount: 1499, fill: '#EC4899', icon: '📺' },
  { category: 'Transport', amount: 2100, fill: '#06B6D4', icon: '🚗' },
  { category: 'Entertainment', amount: 1800, fill: '#F59E0B', icon: '🎭' },
  { category: 'Utilities', amount: 3200, fill: '#10B981', icon: '⚡' },
];

// ---------- NET WORTH TREND (last 6 months) ----------
export interface NetWorthPoint {
  month: string;
  assets: number;
  liabilities: number;
  net: number;
}

export const netWorthTrend: NetWorthPoint[] = [
  { month: 'Oct', assets: 135000, liabilities: 22000, net: 113000 },
  { month: 'Nov', assets: 140000, liabilities: 19500, net: 120500 },
  { month: 'Dec', assets: 148000, liabilities: 21000, net: 127000 },
  { month: 'Jan', assets: 152000, liabilities: 18000, net: 134000 },
  { month: 'Feb', assets: 160000, liabilities: 16500, net: 143500 },
  { month: 'Mar', assets: 169500, liabilities: 18200, net: 151300 },
];

// ---------- MOCK AI INSIGHTS ----------
export const mockInsights: string[] = [
  '🔍 Your food delivery spending is up 23% this month. Consider cooking at home 2 more days/week to save ~₹3,200.',
  '💡 Netflix subscription increased by ₹50 this cycle. You have 3 active streaming subscriptions totaling ₹847/month.',
  '✅ Great news! Your Emergency Fund is 72% complete. At current pace, you\'ll hit your target by July 2026.',
  '⚠️ Credit card utilization at 36%. Keeping it under 30% can improve your credit score by ~15 points.',
  '📊 You spent ₹0 on investments this week. Consider your SIP of ₹5,000 pending on the 28th.',
];

// ---------- PROFILE ----------
export const userProfile = {
  full_name: 'Athar Khan',
  monthly_budget: 50000,
  risk_profile: 'moderate' as const,
  currency: 'INR',
};
