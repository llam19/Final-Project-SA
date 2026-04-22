import React, { createContext, useContext, useState } from "react";

type Transaction = {
  id: string;
  description: string;
  amount: number;
  category: string;
};

type ContextType = {
  transactions: Transaction[];
  addTransaction: (t: Transaction) => void;
};

const TransactionContext = createContext<ContextType | null>(null);

export const useTransactions = () => {
  return useContext(TransactionContext)!;
};

export const TransactionProvider = ({ children }: any) => {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: "1", description: "Food", amount: -20, category: "Food" },
    { id: "2", description: "Paycheck", amount: 500, category: "Income" },
  ]);

  const addTransaction = (t: Transaction) => {
    setTransactions((prev) => [...prev, t]);
  };

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </TransactionContext.Provider>
  );
};