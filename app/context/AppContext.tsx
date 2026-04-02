import React, { createContext, useState, ReactNode } from 'react';

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
};

type AppContextType = {
  expenses: Expense[];
  addExpense: (expense: Expense) => void;
  deleteExpense: (id: string) => void;
};

export const AppContext = createContext<AppContextType>({
  expenses: [],
  addExpense: () => {},
  deleteExpense: () => {},
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const addExpense = (expense: Expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <AppContext.Provider value={{ expenses, addExpense, deleteExpense }}>
      {children}
    </AppContext.Provider>
  );
};