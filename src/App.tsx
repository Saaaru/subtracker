import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SubscriptionProvider } from '@/context/SubscriptionContext';

// Pages - Route-based code splitting
const Dashboard = lazy(() => import('@/pages/Dashboard').then(m => ({ default: m.Dashboard })));
const SubscriptionDetails = lazy(() => import('@/components/features/SubscriptionDetails').then(m => ({ default: m.SubscriptionDetails })));
const AddSubscription = lazy(() => import('@/components/features/AddSubscription').then(m => ({ default: m.AddSubscription })));
const Calendar = lazy(() => import('@/components/features/Calendar').then(m => ({ default: m.Calendar })));
const Settings = lazy(() => import('@/components/features/Settings').then(m => ({ default: m.Settings })));
const Services = lazy(() => import('@/components/features/Services').then(m => ({ default: m.Services })));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-surface">
    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default function App() {
  return (
    <SubscriptionProvider>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/subscription/:id" element={<SubscriptionDetails />} />
            <Route path="/add" element={<AddSubscription />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/services" element={<Services />} />
          </Routes>
        </Suspense>
      </Router>
    </SubscriptionProvider>
  );
}
