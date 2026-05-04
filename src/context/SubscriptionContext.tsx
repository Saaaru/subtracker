import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Subscription } from '@/types';

interface SubscriptionContextType {
  subscriptions: Subscription[];
  addSubscription: (sub: Omit<Subscription, 'id' | 'progress' | 'daysRemaining'>) => void;
  deleteSubscription: (id: string) => void;
  totalMonthly: number;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  // Inicializar desde localStorage si existe
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => {
    const saved = localStorage.getItem('subclarity_data');
    return saved ? JSON.parse(saved) : [];
  });

  // Guardar en localStorage cada vez que cambien las suscripciones
  useEffect(() => {
    localStorage.setItem('subclarity_data', JSON.stringify(subscriptions));
  }, [subscriptions]);

  const addSubscription = (newSub: Omit<Subscription, 'id' | 'progress' | 'daysRemaining'>) => {
    const sub: Subscription = {
      ...newSub,
      id: crypto.randomUUID(),
      progress: 0, // Cálculo inicial
      daysRemaining: 30, // Mock inicial
    };
    setSubscriptions(prev => [sub, ...prev]);
  };

  const deleteSubscription = (id: string) => {
    setSubscriptions(prev => prev.filter(sub => sub.id !== id));
  };

  const totalMonthly = subscriptions.reduce((acc, sub) => acc + sub.price, 0);

  return (
    <SubscriptionContext.Provider value={{ subscriptions, addSubscription, deleteSubscription, totalMonthly }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscriptions() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscriptions must be used within a SubscriptionProvider');
  }
  return context;
}
