import { useEffect } from 'react';
import { useExpenses } from '../contexts/ExpenseContext';
import { useBudgets } from '../contexts/BudgetContext';
import { Expense, Budget, ExpenseCategory } from '../types';

export function useSampleData() {
  const { expenses, addExpense } = useExpenses();
  const { budgets, addBudget } = useBudgets();

  useEffect(() => {
    // Add sample data only if no data exists
    if (expenses.length === 0) {
      const sampleExpenses: Omit<Expense, 'id' | 'userId'>[] = [
        {
          amount: 25.50,
          category: 'food' as ExpenseCategory,
          date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
          description: 'Lunch at cafe',
          note: 'Meeting with client',
        },
        {
          amount: 15.00,
          category: 'transportation' as ExpenseCategory,
          date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
          description: 'Bus fare',
        },
        {
          amount: 85.99,
          category: 'shopping' as ExpenseCategory,
          date: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
          description: 'Grocery shopping',
          note: 'Weekly groceries',
        },
        {
          amount: 12.99,
          category: 'entertainment' as ExpenseCategory,
          date: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
          description: 'Movie tickets',
        },
        {
          amount: 45.00,
          category: 'utilities' as ExpenseCategory,
          date: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
          description: 'Internet bill',
        },
      ];

      sampleExpenses.forEach(expense => {
        addExpense(expense);
      });
    }

    if (budgets.length === 0) {
      const sampleBudgets: Omit<Budget, 'id' | 'userId' | 'spent'>[] = [
        {
          category: 'food' as ExpenseCategory,
          amount: 300,
          period: 'monthly',
        },
        {
          category: 'transportation' as ExpenseCategory,
          amount: 100,
          period: 'monthly',
        },
        {
          category: 'entertainment' as ExpenseCategory,
          amount: 150,
          period: 'monthly',
        },
        {
          category: 'shopping' as ExpenseCategory,
          amount: 200,
          period: 'monthly',
        },
      ];

      sampleBudgets.forEach(budget => {
        addBudget(budget.category, budget.amount, budget.period);
      });
    }
  }, [expenses.length, budgets.length, addExpense, addBudget]);
}