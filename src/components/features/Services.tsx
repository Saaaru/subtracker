import { motion } from 'motion/react';
import { 
  Search, 
  Bell, 
  TrendingDown, 
  Film, 
  Music, 
  Cloud, 
  Edit3, 
  Cpu, 
  Plus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '@/components/layout/BottomNav';
import { useSubscriptions } from '@/context/SubscriptionContext';

export function Services() {
  const navigate = useNavigate();
  const { subscriptions, totalMonthly } = useSubscriptions();

  return (
    <div className="min-h-screen bg-background text-on-background pb-32 font-sans">
      {/* TopAppBar */}
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100 h-16 transition-opacity active:opacity-70">
        <div className="flex justify-between items-center px-5 h-full w-full max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY4Y6rutGcZW83uSacVdkBvrIAjobPPlIKxGnt2b2t7Yo0SL9HkoW8eKwd5GRu2V4VjR9nHm7IeqAhWgPxWpzi3-Bnww3K6I5eYbYdX7SqJJfA7n9Y0PzePh3ww_v0D03sB_y6qccvntxLOC4IiFnJx0NGEgexZOCAxilrRqsRiLvS9OAczYpmtU7gi2pYMqYFos7W5zFc5Kqlc36v6TEVR_XjmnMpZR7wPuJmIET9IdwudJbI03ZuwIo-UFDe_Qj4O7CR2X-52g0L" 
                alt="Perfil"
              />
            </div>
            <h1 className="text-lg font-bold text-emerald-600">SubTracker</h1>
          </div>
          <div className="flex items-center">
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors text-emerald-600">
              <Bell size={22} />
            </button>
          </div>
        </div>
      </header>

      <main className="px-margin-mobile max-w-2xl mx-auto py-4">
        {/* Sección de Búsqueda y Filtros */}
        <section className="mb-8 space-y-4">
          <div className="relative flex items-center">
            <Search size={20} className="absolute left-4 text-outline" />
            <input 
              className="w-full pl-12 pr-4 py-3 bg-white border-0 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] focus:ring-2 focus:ring-primary font-medium text-on-surface placeholder:text-outline transition-all outline-none" 
              placeholder="Buscar servicios..." 
              type="text"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            <button className="px-6 py-2 bg-primary text-on-primary rounded-full text-xs font-bold uppercase tracking-wider flex-shrink-0">Activos</button>
            <button className="px-6 py-2 bg-surface-container text-on-surface-variant rounded-full text-xs font-bold uppercase tracking-wider flex-shrink-0">Próximos</button>
            <button className="px-6 py-2 bg-surface-container text-on-surface-variant rounded-full text-xs font-bold uppercase tracking-wider flex-shrink-0">Expirados</button>
          </div>
        </section>

        {/* Resumen del Costo Total Mensual */}
        <div className="mb-8 p-6 bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col gap-1">
          <span className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em]">Compromiso Total Mensual</span>
          <div className="flex justify-between items-end">
            <span className="text-3xl font-bold text-on-surface tracking-tight">${totalMonthly.toLocaleString('es-CL')}</span>
            <span className="text-sm font-bold text-primary flex items-center gap-1">
              <TrendingDown size={16} /> 
              -0% este mes
            </span>
          </div>
        </div>

        <h2 className="text-xl font-bold text-on-surface mb-4 tracking-tight">Suscripciones Activas</h2>

        {/* Lista de Suscripciones */}
        <div className="space-y-4">
          {subscriptions.length === 0 ? (
            <div className="p-12 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center text-center opacity-50">
              <Plus className="text-gray-300 mb-4" size={48} />
              <p className="font-bold text-on-surface">No se encontraron suscripciones</p>
              <p className="text-sm text-secondary mt-1">Añade tu primer servicio para empezar a trackear</p>
              <button 
                onClick={() => navigate('/add')}
                className="mt-6 px-8 py-3 bg-primary text-on-primary rounded-full font-bold text-sm uppercase tracking-widest shadow-md"
              >
                Añadir Suscripción
              </button>
            </div>
          ) : (
            subscriptions.map((sub) => (
              <motion.div 
                key={sub.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/subscription/${sub.id}`)}
                className="bg-white p-4 rounded-xl border border-gray-50 shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex flex-col gap-4 cursor-pointer hover:border-primary/20 transition-all group"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center overflow-hidden">
                       <Film size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-on-surface tracking-tight">{sub.name}</h3>
                      <p className="text-xs text-secondary font-medium uppercase tracking-tight">Renovación: {sub.renewalDate === 'Monthly' ? 'Mensual' : sub.renewalDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-on-surface tracking-tight">${sub.price.toLocaleString('es-CL')}</p>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{sub.interval === 'Monthly' ? 'Mensual' : sub.interval}</span>
                  </div>
                </div>
                <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `0%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-primary" 
                  />
                </div>
              </motion.div>
            ))
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
