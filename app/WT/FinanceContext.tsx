import { createContext, ReactNode, useContext, useState } from 'react';

type FinanceContextType = {
  totalCustosBRL: number;
  setTotalCustosBRL: (value: number) => void;
  totalGanhosBRL: number;
  setTotalGanhosBRL: (value: number) => void;
};

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [totalCustosBRL, setTotalCustosBRL] = useState(0);
  const [totalGanhosBRL, setTotalGanhosBRL] = useState(0);

  return (
    <FinanceContext.Provider
      value={{ totalCustosBRL, setTotalCustosBRL, totalGanhosBRL, setTotalGanhosBRL }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance precisa estar dentro de um FinanceProvider');
  }
  return context;
}