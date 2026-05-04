import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Calendar as CalendarIcon, Info, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSubscriptions } from '@/context/SubscriptionContext';

export function AddSubscription() {
  const navigate = useNavigate();
  const { addSubscription } = useSubscriptions();
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    currency: 'USD',
    billingDay: '15',
    category: 'Entertainment',
    graceDays: 0
  });

  const suggestions = [
    { name: 'Netflix', color: 'bg-red-600', initial: 'N' },
    { name: 'Spotify', color: 'bg-emerald-500', initial: 'S' },
    { name: 'Disney+', color: 'bg-blue-600', initial: 'D+' },
  ];

  const handleSave = () => {
    if (!formData.name || !formData.cost) return;

    addSubscription({
      name: formData.name,
      price: parseFloat(formData.cost),
      interval: 'Monthly',
      renewalDate: `Day ${formData.billingDay}`,
      category: formData.category,
      iconName: 'Play', // Default icon for now
    });

    navigate('/');
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-5 h-16 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <button 
          onClick={() => navigate(-1)}
          className="mr-4 active:opacity-70 transition-opacity flex items-center justify-center p-2 rounded-full hover:bg-gray-50 text-primary"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-sm font-medium tracking-tight text-on-surface">Nueva Suscripción</h1>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-32 px-margin-mobile max-w-2xl mx-auto w-full flex-grow">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-on-surface tracking-tight mb-2">Añadir Suscripción</h2>
          <p className="text-secondary font-medium leading-relaxed">Registra tus gastos recurrentes para mantener el control financiero.</p>
        </div>

        <div className="space-y-8">
          {/* Service Name Input */}
          <div className="space-y-3">
            <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em]">Nombre del Servicio</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input 
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-xl focus:ring-0 focus:border-primary transition-all shadow-sm font-medium outline-none"
                placeholder="Ej: Netflix, Spotify, AWS"
              />
            </div>
            {/* Suggestions Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {suggestions.map((s) => (
                <button 
                  key={s.name}
                  onClick={() => setFormData({...formData, name: s.name})}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-full hover:border-primary/30 transition-all active:scale-95 shadow-sm"
                >
                  <div className={`w-5 h-5 ${s.color} rounded-sm flex items-center justify-center text-[10px] text-white font-bold`}>
                    {s.initial}
                  </div>
                  <span className="text-sm font-semibold text-on-surface">{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cost & Currency Grid */}
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8 space-y-3">
              <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em]">Costo Mensual</label>
              <input 
                type="number"
                step="0.01"
                value={formData.cost}
                onChange={(e) => setFormData({...formData, cost: e.target.value})}
                className="w-full px-4 py-4 bg-white border border-gray-100 rounded-xl focus:ring-0 focus:border-primary transition-all shadow-sm text-2xl font-bold outline-none"
                placeholder="0.00"
              />
            </div>
            <div className="col-span-4 space-y-3">
              <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em]">Moneda</label>
              <select 
                value={formData.currency}
                onChange={(e) => setFormData({...formData, currency: e.target.value})}
                className="w-full appearance-none px-4 py-[18px] bg-white border border-gray-100 rounded-xl focus:ring-0 focus:border-primary transition-all shadow-sm font-bold text-on-surface outline-none"
              >
                <option value="CLP">CLP</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>

          {/* Billing & Category Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em]">Día de Cobro</label>
              <select 
                value={formData.billingDay}
                onChange={(e) => setFormData({...formData, billingDay: e.target.value})}
                className="w-full appearance-none px-4 py-4 bg-white border border-gray-100 rounded-xl focus:ring-0 focus:border-primary transition-all shadow-sm font-bold outline-none"
              >
                {[1, 5, 10, 15, 20, 25].map(d => (
                  <option key={d} value={d}>Día {d}</option>
                ))}
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-secondary uppercase tracking-[0.1em]">Categoría</label>
              <select 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full appearance-none px-4 py-4 bg-white border border-gray-100 rounded-xl focus:ring-0 focus:border-primary transition-all shadow-sm font-bold outline-none"
              >
                <option value="Entertainment">Entretenimiento</option>
                <option value="Software">Software</option>
                <option value="Health">Salud</option>
                <option value="Other">Otros</option>
              </select>
            </div>
          </div>

          {/* Grace Days Slider */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <label className="text-base font-bold text-on-surface">Periodo de Gracia</label>
                <p className="text-xs text-secondary font-medium leading-tight">¿Cuántos días de servicio quedan tras el cobro si cancelas?</p>
              </div>
              <span className="text-2xl font-bold text-primary">{formData.graceDays}</span>
            </div>
            <div className="py-2">
              <input 
                type="range" 
                min="0" 
                max="30" 
                value={formData.graceDays}
                onChange={(e) => setFormData({...formData, graceDays: parseInt(e.target.value)})}
                className="w-full h-1.5 bg-gray-100 rounded-full appearance-none cursor-pointer accent-primary"
              />
            </div>
            <div className="flex items-center gap-3 bg-surface-container-low p-4 rounded-lg">
              <Info size={18} className="text-primary" />
              <p className="text-xs font-bold text-on-surface-variant">
                Tu servicio cortará el día {formData.billingDay} de cada mes
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Fixed Action Area */}
      <div className="fixed bottom-0 left-0 w-full px-5 py-6 bg-white/90 backdrop-blur-md border-t border-gray-50 z-50">
        <motion.button 
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="w-full bg-primary text-white font-bold py-5 rounded-xl shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 active:translate-y-0.5 transition-all"
        >
          <span className="tracking-tight">Guardar Suscripción</span>
          <CheckCircle2 size={20} />
        </motion.button>
      </div>
    </div>
  );
}
