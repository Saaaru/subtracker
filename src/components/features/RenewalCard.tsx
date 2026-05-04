import { motion } from 'motion/react';
import { Tv, Layers, Play, Terminal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Subscription } from '@/types';

const IconMap: Record<string, any> = {
  Tv,
  Layers,
  Play,
  Terminal
};

export function RenewalCard({ sub }: { sub: Subscription }) {
  const Icon = IconMap[sub.iconName] || Tv;
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/subscription/${sub.id}`)}
      className="min-w-[280px] bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] cursor-pointer"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center overflow-hidden">
          {sub.image ? (
            <img src={sub.image} alt={sub.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <Icon className="text-primary" size={24} />
          )}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-on-surface whitespace-nowrap">{sub.name}</h4>
          <p className="text-xs text-secondary font-semibold">Renovación: {sub.renewalDate === 'Monthly' ? 'Mensual' : sub.renewalDate}</p>
        </div>
        <p className="font-bold text-on-surface text-lg text-right">${sub.price.toLocaleString('es-CL')}</p>
      </div>
      
      <div className="space-y-2">
        <div className="bg-surface-container h-1.5 w-full rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: `${sub.progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-primary h-full"
          />
        </div>
        <p className="font-bold text-[10px] text-secondary uppercase tracking-widest">
          Quedan {sub.daysRemaining} días
        </p>
      </div>
    </motion.div>
  );
}
