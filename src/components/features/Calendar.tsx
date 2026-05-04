import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Menu, 
  Plus, 
  PlusCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '@/components/layout/BottomNav';
import { useSubscriptions } from '@/context/SubscriptionContext';

export function Calendar() {
  const navigate = useNavigate();
  const { subscriptions } = useSubscriptions();
  const [view, setView] = useState<'month' | 'week'>('month');
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const prevMonthDays = Array.from({ length: 5 }, (_, i) => 27 + i);

  // Lógica de vista de semana (Simplificada)
  const weekDays = days.slice(9, 16); // del 10 al 16

  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased font-sans flex flex-col pb-32">
      {/* TopAppBar */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 w-full z-40">
        <div className="flex items-center justify-between px-5 h-16 w-full max-w-2xl mx-auto">
          <div className="flex items-center gap-4">
            <button className="active:opacity-70 transition-opacity p-2 -ml-2 text-primary">
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-bold tracking-tight text-on-surface">Calendario de Pagos</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-gray-200">
              <img 
                alt="Perfil" 
                className="h-full w-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT84xp53a7DNoElsIL3qDtQ7JddUvFjYsPi2pyegOzBKSn4QkIubOa6mZf-j_C2GyvGACLqyjOykx7K10pRtx9nih2rxwlc8xfrXDCAOxw43o9In_OSwhdAlBWmkG_F87fJ4zANd4akd6jyF129XvqZ9N_UrR1OFfzaZunZZwtKQK-XAraHnBxJxWCq_dh_yygh1z7QcMScUlDtPHm5_vEgaqE26B_c5a6BOIYYBvjz5YPIc7Mnlkesu8vCtMF_BDo33c0OqIA79BX" 
              />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-6 px-margin-mobile max-w-2xl mx-auto w-full">
        {/* Toggle de Vista Móvil */}
        <div className="flex bg-gray-100 p-1 rounded-lg mb-6 w-fit mx-auto shadow-inner">
          <button 
            onClick={() => setView('month')}
            className={`px-6 py-2 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
              view === 'month' ? 'bg-white text-primary shadow-sm' : 'text-secondary'
            }`}
          >
            Mes
          </button>
          <button 
            onClick={() => setView('week')}
            className={`px-6 py-2 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
              view === 'week' ? 'bg-white text-primary shadow-sm' : 'text-secondary'
            }`}
          >
            Semana
          </button>
        </div>

        {/* Sección de Selector de Mes */}
        <section className="flex items-center justify-between mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100/50">
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors text-secondary">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-xl font-bold text-on-surface">Octubre 2024</h2>
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors text-secondary">
            <ChevronRight size={24} />
          </button>
        </section>

        {/* Grid del Calendario */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100/50 p-6 mb-10 overflow-hidden">
          <div className="grid grid-cols-7 text-center mb-6">
            {['LU', 'MA', 'MI', 'JU', 'VI', 'SA', 'DO'].map(day => (
              <div key={day} className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em]">{day}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-y-2 relative">
            {view === 'month' && prevMonthDays.map(d => (
              <div key={`prev-${d}`} className="aspect-square flex items-center justify-center text-gray-300 font-medium text-sm">{d}</div>
            ))}
            
            <AnimatePresence mode="popLayout">
              {(view === 'month' ? days : weekDays).map(d => {
                const isActive = false; 
                const hasDot = false; 

                return (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={d} 
                    className={`aspect-square flex flex-col items-center justify-center relative rounded-xl transition-all cursor-pointer ${
                      isActive ? 'bg-emerald-50 text-primary font-bold' : 'hover:bg-gray-50 font-medium'
                    }`}
                  >
                    <span className="text-sm">{d}</span>
                    {hasDot && (
                      <span className={`absolute bottom-2 w-1.5 h-1.5 bg-primary-container rounded-full`} />
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        {/* Sección de Agenda */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold tracking-tight text-on-surface">Agenda</h3>
          </div>
          
          <div className="space-y-4">
            {subscriptions.length === 0 ? (
               <div className="bg-surface-container-low p-6 rounded-xl border border-dashed border-gray-300 flex flex-col items-center justify-center py-8 opacity-60 hover:opacity-100 transition-opacity cursor-pointer group"
                    onClick={() => navigate('/add')}>
                 <PlusCircle size={24} className="text-secondary mb-2 group-hover:text-primary transition-colors" />
                 <p className="text-xs font-bold text-secondary uppercase tracking-[0.1em]">No hay pagos programados</p>
               </div>
            ) : (
              <p className="text-center text-sm text-secondary">Los elementos de la agenda aparecerán aquí</p>
            )}
          </div>
        </section>
      </main>

      {/* FAB */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/add')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center transition-all z-40 border border-white/20"
      >
        <Plus size={28} strokeWidth={3} />
      </motion.button>

      <BottomNav />
    </div>
  );
}
