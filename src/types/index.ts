export interface Subscription {
  id: string;
  name: string;
  price: number;
  interval: 'Monthly' | 'Yearly';
  renewalDate: string;
  category: string;
  iconName: string;
  color?: string;
  daysRemaining?: number;
  progress?: number;
  image?: string;
}

export interface BudgetCategory {
  name: string;
  percentage: number;
  amount: number;
  iconName: string;
  color: string;
}
