import { motion } from 'motion/react';
import { 
  User, 
  Mail, 
  Lock, 
  ChevronRight, 
  Settings as SettingsIcon, 
  Search, 
  Palette, 
  Moon, 
  Sun, 
  HelpCircle, 
  MessageCircle, 
  FileText, 
  Shield, 
  LogOut,
  Edit,
  Globe,
  Bell
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '@/components/layout/BottomNav';

export function Settings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-surface pb-32">
      {/* TopAppBar */}
      <header className="bg-surface/80 backdrop-blur-md border-b border-surface-container fixed top-0 w-full z-50 flex justify-between items-center px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container">
            <img 
              alt="Perfil" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtU76WLWHh1UZaqjRjp7H9aKHpX1J5pnz55v6nQofq9LMUZzVLCjclJNutSMPnfnnZfI50Q3z418sec3OW5QZyGNFA3A_o4YefxS0iReckfbXj3kKGA6V3hIYsagacP9MtoVBcXQKS_MENl89tMbOSInwg3bFHLHKFG7_ZupqsqeZ7N6pp1A6HWtr8qm-9xBOA_QQ1E4iu1PS45WlaXfqxBb1_WipTYVgpaqjVfUctvQqwHIc58fYjuMS5G_PEZDdi1o2FPrng0Vi1" 
            />
          </div>
          <h1 className="font-sans font-semibold text-[20px] tracking-tight text-on-surface">Ajustes</h1>
        </div>
        <button className="text-primary transition-colors duration-200 active:opacity-70 hover:bg-surface-container p-2 rounded-full">
          <Search size={22} />
        </button>
      </header>

      <main className="pt-24 px-5 max-w-2xl mx-auto space-y-8">
        {/* Profile Hero Section */}
        <section className="flex flex-col items-center py-6 text-center">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-sm mb-4">
              <img 
                alt="Perfil Grande" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy2VcQ_lgHL0KljO3vIr8B7n6yE2yvErIchZ_dL69Ulzd5a6o2uBrAItQvGsCgxyoyVVivc6YioGWVVVVqI8EDKC4Xe0nyEA_EhGZh0kfiBi1eEplRrYrRZ6UchFEHTMSMlFiU62FyHxcx-aNebkbneBFTrGPbmft6CTA8khEwliLPdPfXdQyLEqSDVs_EpBYiYBgCOSNSo2Sr0KUGlN81qAmKO63gVsHLGBnEeVcOz9KtzFArlo3_A7vl5beMermlTJpQPtlxC0un" 
              />
            </div>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-4 right-0 bg-primary text-on-primary p-2 rounded-full shadow-lg active:scale-95 transition-transform"
            >
              <Edit size={18} fill="currentColor" />
            </motion.button>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-on-surface">Alex Thompson</h2>
          <p className="text-secondary text-sm font-medium uppercase tracking-widest mt-1">Miembro Premium</p>
        </section>

        {/* Bento Layout Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Account Section */}
          <div className="bg-surface-container-lowest rounded-xl p-5 border border-surface-container shadow-[0_2px_10px_rgba(0,0,0,0.02)] md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <User size={20} className="text-primary" />
              <h3 className="font-semibold text-lg tracking-tight">Cuenta</h3>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center py-3 group cursor-pointer hover:bg-surface-container-low px-2 -mx-2 rounded-lg transition-colors">
                <div>
                  <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-0.5">Correo Electrónico</p>
                  <p className="text-on-surface font-medium">alex.thompson@gmail.com</p>
                </div>
                <ChevronRight size={20} className="text-outline-variant group-hover:text-primary transition-colors" />
              </div>
              <div className="h-[1px] bg-surface-container w-full"></div>
              <div className="flex justify-between items-center py-3 group cursor-pointer hover:bg-surface-container-low px-2 -mx-2 rounded-lg transition-colors">
                <div>
                  <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-0.5">Contraseña</p>
                  <p className="text-on-surface font-medium">••••••••••••</p>
                </div>
                <ChevronRight size={20} className="text-outline-variant group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="bg-surface-container-lowest rounded-xl p-5 border border-surface-container shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-2 mb-4">
              <Globe size={20} className="text-primary" />
              <h3 className="font-semibold text-lg tracking-tight">Preferencias</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-on-surface font-medium">Moneda</span>
                <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm">USD</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface font-medium">Notificaciones</span>
                <div className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox"/>
                  <div className="w-11 h-6 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Appearance Section */}
          <div className="bg-surface-container-lowest rounded-xl p-5 border border-surface-container shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-2 mb-4">
              <Palette size={20} className="text-primary" />
              <h3 className="font-semibold text-lg tracking-tight">Apariencia</h3>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border-2 border-primary bg-primary/5">
                <Sun size={20} fill="currentColor" />
                <span className="text-xs font-bold uppercase tracking-tighter">Claro</span>
              </button>
              <button className="flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border-2 border-transparent hover:bg-surface-container-low transition-colors">
                <Moon size={20} className="text-secondary" />
                <span className="text-xs font-bold uppercase tracking-tighter text-secondary">Oscuro</span>
              </button>
            </div>
          </div>

          {/* Support & Legal Section */}
          <div className="bg-surface-container-lowest rounded-xl p-5 border border-surface-container shadow-[0_2px_10px_rgba(0,0,0,0.02)] md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle size={20} className="text-primary" />
              <h3 className="font-semibold text-lg tracking-tight">Soporte</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors border border-transparent hover:border-surface-container">
                <div className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-secondary" />
                  <span className="font-medium">Chat en vivo</span>
                </div>
                <ChevronRight size={18} className="text-outline-variant" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors border border-transparent hover:border-surface-container">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-secondary" />
                  <span className="font-medium">Centro de Ayuda</span>
                </div>
                <ChevronRight size={18} className="text-outline-variant" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors border border-transparent hover:border-surface-container">
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-secondary" />
                  <span className="font-medium">Política de Privacidad</span>
                </div>
                <ChevronRight size={18} className="text-outline-variant" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors border border-transparent hover:border-surface-container">
                <div className="flex items-center gap-3">
                  <SettingsIcon size={18} className="text-secondary" />
                  <span className="font-medium">Términos del Servicio</span>
                </div>
                <ChevronRight size={18} className="text-outline-variant" />
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="md:col-span-2 pt-4">
            <motion.button 
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl bg-red-100 text-red-600 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <LogOut size={20} />
              Cerrar Sesión
            </motion.button>
            <p className="text-center text-xs text-secondary mt-6 font-medium uppercase tracking-widest">SubClarity v2.4.0 • Enfócate en lo importante</p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
