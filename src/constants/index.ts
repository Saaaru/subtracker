import { Subscription, BudgetCategory } from '@/types';

export const BUDGET_CATEGORIES: BudgetCategory[] = [
  {
    name: 'Entertainment',
    percentage: 0,
    amount: 0,
    iconName: 'Play',
    color: 'text-primary'
  },
  {
    name: 'Software',
    percentage: 0,
    amount: 0,
    iconName: 'Terminal',
    color: 'text-tertiary'
  },
  {
    name: 'Health',
    percentage: 0,
    amount: 0,
    iconName: 'Dumbbell',
    color: 'text-secondary'
  },
  {
    name: 'Other',
    percentage: 0,
    amount: 0,
    iconName: 'Film',
    color: 'text-secondary'
  }
];

export const NEXT_RENEWALS: Subscription[] = [];

export const ALL_SUBSCRIPTIONS: Subscription[] = [];
