import { motion } from 'motion/react';
import { ChevronRight, Music, Cloud, Dumbbell, Play, Terminal, Tv, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Subscription } from '@/types';

const IconMap: Record<string, any> = {
  Music,
  Cloud,
  Dumbbell,
  Play,
  Terminal,
  Tv,
  Layers
};

export function SubscriptionItem({ sub }: { sub: Subscription }) {
  const Icon = IconMap[sub.iconName] || Music;
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/subscription/${sub.id}`)}
      className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm transition-all hover:shadow-md cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center text-secondary">
          <Icon size={20} />
        </div>
        <div>
          <p className="font-semibold text-on-surface tracking-tight">{sub.name}</p>
          <p className="text-sm text-secondary font-medium">{sub.interval === 'Monthly' ? 'Mensual' : sub.interval}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <p className="font-bold text-on-surface text-lg">${sub.price.toLocaleString('es-CL')}</p>
        <ChevronRight size={18} className="text-gray-300" />
      </div>
    </motion.div>
  );
}
