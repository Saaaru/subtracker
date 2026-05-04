import { motion } from 'motion/react';
import { ArrowLeft, Bell, CreditCard, XCircle, ChevronRight, Film } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSubscriptions } from '@/context/SubscriptionContext';

export function SubscriptionDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { subscriptions, deleteSubscription } = useSubscriptions();

  const sub = subscriptions.find(s => s.id === id);

  if (!sub) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <h2 className="text-xl font-bold mb-4">Suscripción no encontrada</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-primary font-bold uppercase tracking-widest"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta suscripción?')) {
      deleteSubscription(sub.id);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-surface pb-40">
      {/* Navegación Superior */}
      <header className="bg-white flex justify-between items-center px-5 h-16 w-full sticky top-0 border-b border-gray-100 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-500 active:opacity-50 transition-opacity"
          >
            <ArrowLeft size={20} />
          </button>
          <span className="font-semibold tracking-tight text-on-surface">Detalles</span>
        </div>
        <div className="text-lg font-bold text-primary">SubTracker</div>
        <div className="flex items-center p-2 text-gray-500">
          <Bell size={20} />
        </div>
      </header>

      <main className="px-margin-mobile py-8 space-y-8 max-w-md mx-auto">
        {/* Cabecera de Marca */}
        <section className="flex flex-col items-center text-center space-y-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 rounded-2xl bg-white flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-gray-100 p-4 overflow-hidden"
          >
            <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center text-primary">
              <Film size={32} />
            </div>
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold text-on-surface">{sub.name}</h1>
            <p className="text-sm text-secondary font-medium">{sub.category === 'Entertainment' ? 'Entretenimiento' : sub.category === 'Software' ? 'Software' : sub.category === 'Health' ? 'Salud' : 'Otros'}</p>
          </div>
        </section>

        {/* Tarjeta de Detalles Hero */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-white p-6 rounded-lg border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex flex-col items-center py-10">
            <span className="text-[11px] font-bold text-secondary uppercase tracking-[0.2em] mb-2">Costo Mensual</span>
            <span className="text-5xl font-extrabold text-on-surface tracking-tight">${sub.price.toLocaleString('es-CL')}</span>
            <div className="w-full h-1.5 bg-surface-container mt-10 rounded-full overflow-hidden max-w-[200px]">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                className="h-full bg-primary rounded-full"
              />
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
            <span className="text-[11px] font-bold text-secondary block mb-1 uppercase tracking-widest">Renovación</span>
            <span className="text-lg font-bold text-on-surface tracking-tight">{sub.renewalDate === 'Monthly' ? 'Mensual' : sub.renewalDate}</span>
          </div>
          
          <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
            <span className="text-[11px] font-bold text-secondary block mb-1 uppercase tracking-widest">Categoría</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-on-surface tracking-tight">{sub.category === 'Entertainment' ? 'Entretenimiento' : sub.category === 'Software' ? 'Software' : sub.category === 'Health' ? 'Salud' : 'Otros'}</span>
            </div>
          </div>
        </div>

        {/* Acciones */}
        <section className="pt-4 space-y-4">
          <button 
            onClick={handleDelete}
            className="w-full py-4 rounded-default bg-red-500 text-white font-bold tracking-tight active:scale-[0.98] transition-all shadow-md shadow-red-100"
          >
            Eliminar Suscripción
          </button>
        </section>
      </main>
    </div>
  );
}
