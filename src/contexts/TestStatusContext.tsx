import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface TestStatusContextType {
  statusMap: Record<string, boolean>;
  toggleStatus: (path: string) => void;
  clearAll: () => void;
}

const TestStatusContext = createContext<TestStatusContextType | undefined>(undefined);

export function TestStatusProvider({ children }: { children: ReactNode }) {
  const [statusMap, setStatusMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('qa_playground_status');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('qa_playground_status', JSON.stringify(statusMap));
  }, [statusMap]);

  const toggleStatus = (path: string) => {
    setStatusMap(prev => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  const clearAll = () => {
    setStatusMap({});
  };

  return (
    <TestStatusContext.Provider value={{ statusMap, toggleStatus, clearAll }}>
      {children}
    </TestStatusContext.Provider>
  );
}

export function useTestStatus() {
  const context = useContext(TestStatusContext);
  if (context === undefined) {
    throw new Error('useTestStatus must be used within a TestStatusProvider');
  }
  return context;
}
