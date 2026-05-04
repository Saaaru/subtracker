import { motion } from 'motion/react';
import { Plus, Film, Cloud, Dumbbell, Lightbulb, Play, Terminal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '@/components/layout/TopBar';
import { BottomNav } from '@/components/layout/BottomNav';
import { useSubscriptions } from '@/context/SubscriptionContext';
import { BUDGET_CATEGORIES as STATIC_CATEGORIES } from '@/constants';

export function Dashboard() {
  const navigate = useNavigate();
  const { subscriptions, totalMonthly } = useSubscriptions();

  const budgetLimit = 200.00;
  const percentUsed = Math.min((totalMonthly / budgetLimit) * 100, 100);
  const remainingBudget = Math.max(budgetLimit - totalMonthly, 0);

  const IconMap: Record<string, any> = {
    Play,
    Terminal,
    Film,
    Cloud,
    Dumbbell
  };

  const categories = STATIC_CATEGORIES.map(cat => {
    const catSubs = subscriptions.filter(s => s.category === cat.name);
    const amount = catSubs.reduce((acc, s) => acc + s.price, 0);
    const percentage = totalMonthly > 0 ? (amount / totalMonthly) * 100 : 0;
    return { ...cat, amount, percentage, count: catSubs.length };
  });

  return (
    <div className="min-h-screen bg-surface pb-32">
      <TopBar />
      
      <main className="px-5 mt-8 max-w-2xl mx-auto space-y-10">
        {/* Resumen del Presupuesto Mensual */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[12px] font-semibold tracking-[0.05em] uppercase text-secondary block mb-1">PRESUPUESTO MENSUAL</span>
              <h2 className="text-[32px] font-bold leading-tight tracking-[-0.03em] text-on-surface">
                ${totalMonthly.toLocaleString('es-CL')} <span className="text-lg font-normal text-secondary">/ ${budgetLimit.toLocaleString('es-CL')}</span>
              </h2>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-primary">{percentUsed.toFixed(0)}% USADO</span>
            </div>
          </div>
          <div className="relative h-4 w-full bg-surface-container rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${percentUsed}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-0 left-0 h-full bg-primary-container rounded-full"
            />
          </div>
          <p className="text-sm text-on-surface-variant">Te quedan <span className="font-bold text-on-surface">${remainingBudget.toLocaleString('es-CL')}</span> por gastar este mes.</p>
        </motion.section>

        {/* Desglose por Categorías */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[12px] font-semibold tracking-[0.05em] uppercase text-secondary">DESGLOSE POR CATEGORÍA</h3>
          </div>
          
          {subscriptions.length === 0 ? (
            <div className="bg-surface-container-lowest border border-dashed border-surface-container p-8 rounded-xl flex flex-col items-center justify-center text-center opacity-60">
              <Plus className="text-secondary mb-2" size={32} />
              <p className="text-sm font-bold text-secondary">Aún no hay suscripciones</p>
              <p className="text-xs text-secondary/60 mt-1">Añade tu primera suscripción para ver el desglose</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {categories.map((cat, index) => {
                const Icon = IconMap[cat.iconName] || Film;
                const isLarge = index === 0;
                
                return (
                  <motion.div 
                    key={cat.name}
                    whileHover={{ y: -4 }}
                    className={`${isLarge ? 'col-span-2' : ''} bg-surface-container-lowest border border-surface-container p-5 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)]`}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary`}>
                          <Icon size={isLarge ? 24 : 18} />
                        </div>
                        <div>
                          <p className="font-bold text-on-surface">{cat.name === 'Entertainment' ? 'Entretenimiento' : cat.name === 'Software' ? 'Software' : cat.name === 'Health' ? 'Salud' : 'Otros'}</p>
                          <p className="text-xs text-secondary">
                            {cat.count} Suscripciones
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-on-surface">${cat.amount.toLocaleString('es-CL')}</p>
                        <p className="text-xs text-primary font-semibold">{cat.percentage.toFixed(1)}% del total</p>
                      </div>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${cat.percentage}%` }}></div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        {/* Insights de Ahorro */}
        {subscriptions.length > 0 && (
          <section>
            <h3 className="text-[12px] font-semibold tracking-[0.05em] uppercase text-secondary mb-4">ANÁLISIS DE GASTOS</h3>
            <div className="space-y-3">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-4 p-4 rounded-xl bg-primary-container/10 border border-primary-container/20"
              >
                <div className="text-primary mt-1">
                  <Lightbulb size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="font-bold text-sm text-on-primary-container">Análisis Inteligente</p>
                  <p className="text-sm text-on-surface-variant mt-1">Mostraremos sugerencias aquí cuando añadas más servicios.</p>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Visual de estado vacío */}
        {subscriptions.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl overflow-hidden h-48 relative shadow-lg group bg-surface-container"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-6">
              <p className="text-white font-bold text-lg">Bienestar Financiero</p>
              <p className="text-white/80 text-sm">Mantén tus gastos digitales bajo control y tus ahorros al máximo.</p>
            </div>
          </motion.div>
        )}
      </main>

      {/* Botón Flotante (FAB) */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/add')}
        className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center transition-all z-40"
      >
        <Plus size={28} strokeWidth={3} />
      </motion.button>

      <BottomNav />
    </div>
  );
}
