import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense } from '../types';
import { useAuth } from './AuthContext';

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id' | 'userId'>) => Promise<void>;
  updateExpense: (id: string, expense: Partial<Omit<Expense, 'id' | 'userId'>>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  loading: boolean;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};

interface ExpenseProviderProps {
  children: ReactNode;
}

export const ExpenseProvider: React.FC<ExpenseProviderProps> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadExpenses();
    } else {
      setExpenses([]);
    }
  }, [user]);

  const loadExpenses = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const expensesData = await AsyncStorage.getItem('@expenses');
      if (expensesData) {
        const allExpenses: Expense[] = JSON.parse(expensesData);
        const userExpenses = allExpenses.filter(expense => expense.userId === user.id);
        setExpenses(userExpenses);
      }
    } catch (error) {
      console.error('Failed to load expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveExpenses = async (newExpenses: Expense[]) => {
    try {
      const expensesData = await AsyncStorage.getItem('@expenses');
      let allExpenses: Expense[] = expensesData ? JSON.parse(expensesData) : [];
      
      // Remove existing expenses for this user
      allExpenses = allExpenses.filter(expense => expense.userId !== user?.id);
      
      // Add new expenses for this user
      allExpenses.push(...newExpenses);
      
      await AsyncStorage.setItem('@expenses', JSON.stringify(allExpenses));
      setExpenses(newExpenses);
    } catch (error) {
      console.error('Failed to save expenses:', error);
      throw new Error('Failed to save expenses');
    }
  };

  const addExpense = async (expenseData: Omit<Expense, 'id' | 'userId'>) => {
    if (!user) throw new Error('User not logged in');
    
    const newExpense: Expense = {
      ...expenseData,
      id: Date.now().toString(),
      userId: user.id
    };
    
    const updatedExpenses = [...expenses, newExpense];
    await saveExpenses(updatedExpenses);
  };

  const updateExpense = async (id: string, updates: Partial<Omit<Expense, 'id' | 'userId'>>) => {
    const updatedExpenses = expenses.map(expense => 
      expense.id === id ? { ...expense, ...updates } : expense
    );
    await saveExpenses(updatedExpenses);
  };

  const deleteExpense = async (id: string) => {
    const updatedExpenses = expenses.filter(expense => expense.id !== id);
    await saveExpenses(updatedExpenses);
  };

  return (
    <ExpenseContext.Provider value={{
      expenses,
      addExpense,
      updateExpense,
      deleteExpense,
      loading
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};