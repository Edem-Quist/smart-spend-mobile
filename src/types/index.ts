export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  description: string;
  note?: string;
}

export interface Budget {
  id: string;
  userId: string;
  category: ExpenseCategory;
  amount: number;
  spent: number;
  period: 'monthly' | 'weekly' | 'yearly';
  month?: number;
  year?: number;
}

export interface ExpenseByCategory {
  category: ExpenseCategory;
  amount: number;
  count: number;
}

export type ExpenseCategory = 
  | 'food'
  | 'transportation'
  | 'shopping'
  | 'entertainment'
  | 'utilities'
  | 'healthcare'
  | 'other';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'food',
  'transportation',
  'shopping',
  'entertainment',
  'utilities',
  'healthcare',
  'other'
];

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  'food': '#FF6B6B',
  'transportation': '#4ECDC4',
  'shopping': '#45B7D1',
  'entertainment': '#96CEB4',
  'utilities': '#FECA57',
  'healthcare': '#FF9FF3',
  'other': '#54A0FF'
};