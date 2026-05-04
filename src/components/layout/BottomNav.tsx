import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Grid, 
  Calendar as CalendarIcon, 
  Settings
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Resumen', icon: LayoutDashboard, path: '/' },
    { label: 'Calendario', icon: CalendarIcon, path: '/calendar' },
    { label: 'Servicios', icon: Grid, path: '/services' },
    { label: 'Ajustes', icon: Settings, path: '/settings' }
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-surface/80 backdrop-blur-md border-t border-surface-container shadow-[0_-2px_10px_rgba(0,0,0,0.04)] rounded-t-xl">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        
        return (
          <motion.div 
            key={item.label}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center px-4 py-1 rounded-2xl transition-all duration-150 cursor-pointer ${
              isActive 
                ? 'bg-primary-container/10 text-on-primary-container' 
                : 'text-secondary hover:text-primary'
            }`}
          >
            <item.icon size={24} fill={isActive ? "currentColor" : "none"} />
            <span className="font-sans font-semibold text-[10px] tracking-[0.05em] uppercase mt-1">{item.label}</span>
          </motion.div>
        );
      })}
    </nav>
  );
}
