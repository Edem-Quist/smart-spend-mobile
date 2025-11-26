import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Budget, ExpenseCategory } from '../types';
import { useAuth } from './AuthContext';

interface BudgetContextType {
  budgets: Budget[];
  addBudget: (category: ExpenseCategory, amount: number, period: 'monthly' | 'weekly' | 'yearly') => Promise<void>;
  updateBudget: (id: string, updates: Partial<Omit<Budget, 'id' | 'userId'>>) => Promise<void>;
  deleteBudget: (id: string) => Promise<void>;
  getBudgetByCategory: (category: ExpenseCategory) => Budget | null;
  clearAllData: () => Promise<void>;
  loading: boolean;
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export const useBudgets = () => {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error('useBudgets must be used within a BudgetProvider');
  }
  return context;
};

interface BudgetProviderProps {
  children: ReactNode;
}

export const BudgetProvider: React.FC<BudgetProviderProps> = ({ children }) => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadBudgets();
    } else {
      setBudgets([]);
    }
  }, [user]);

  const loadBudgets = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const budgetsData = await AsyncStorage.getItem('@budgets');
      if (budgetsData) {
        const allBudgets: Budget[] = JSON.parse(budgetsData);
        const userBudgets = allBudgets.filter(budget => budget.userId === user.id);
        setBudgets(userBudgets);
      }
    } catch (error) {
      console.error('Failed to load budgets:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveBudgets = async (newBudgets: Budget[]) => {
    try {
      const budgetsData = await AsyncStorage.getItem('@budgets');
      let allBudgets: Budget[] = budgetsData ? JSON.parse(budgetsData) : [];
      
      // Remove existing budgets for this user
      allBudgets = allBudgets.filter(budget => budget.userId !== user?.id);
      
      // Add new budgets for this user
      allBudgets.push(...newBudgets);
      
      await AsyncStorage.setItem('@budgets', JSON.stringify(allBudgets));
      setBudgets(newBudgets);
    } catch (error) {
      console.error('Failed to save budgets:', error);
      throw new Error('Failed to save budgets');
    }
  };

  const addBudget = async (category: ExpenseCategory, amount: number, period: 'monthly' | 'weekly' | 'yearly') => {
    if (!user) throw new Error('User not logged in');
    
    const newBudget: Budget = {
      id: Date.now().toString(),
      userId: user.id,
      category,
      amount,
      spent: 0,
      period,
    };
    
    const updatedBudgets = [...budgets, newBudget];
    await saveBudgets(updatedBudgets);
  };

  const updateBudget = async (id: string, updates: Partial<Omit<Budget, 'id' | 'userId'>>) => {
    const updatedBudgets = budgets.map(budget => 
      budget.id === id ? { ...budget, ...updates } : budget
    );
    await saveBudgets(updatedBudgets);
  };

  const deleteBudget = async (id: string) => {
    const updatedBudgets = budgets.filter(budget => budget.id !== id);
    await saveBudgets(updatedBudgets);
  };

  const getBudgetByCategory = (category: ExpenseCategory): Budget | null => {
    return budgets.find(budget => budget.category === category) || null;
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.multiRemove(['@expenses', '@budgets']);
      setBudgets([]);
    } catch (error) {
      console.error('Failed to clear data:', error);
      throw new Error('Failed to clear data');
    }
  };

  return (
    <BudgetContext.Provider value={{ 
      budgets, 
      addBudget, 
      updateBudget, 
      deleteBudget, 
      getBudgetByCategory, 
      clearAllData,
      loading 
    }}>
      {children}
    </BudgetContext.Provider>
  );
};