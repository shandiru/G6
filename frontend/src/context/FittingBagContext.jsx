// Lightweight Fitting Consultation Bag state powering the isolated Floating Action button and pre-filled booking flow.
import { createContext, useContext, useEffect, useState } from 'react';

const FittingBagContext = createContext(null);
const STORAGE_KEY = 'g6_fitting_bag_v1';

export function FittingBagProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  function addItem(item) {
    setItems((prev) => {
      if (prev.some((existing) => existing.id === item.id)) return prev;
      return [...prev, item];
    });
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clearBag() {
    setItems([]);
  }

  return (
    <FittingBagContext.Provider
      value={{ items, drawerOpen, setDrawerOpen, addItem, removeItem, clearBag }}
    >
      {children}
    </FittingBagContext.Provider>
  );
}

export function useFittingBag() {
  const ctx = useContext(FittingBagContext);
  if (!ctx) {
    throw new Error('useFittingBag must be used inside FittingBagProvider');
  }
  return ctx;
}
