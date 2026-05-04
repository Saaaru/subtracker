import { Search } from 'lucide-react';

export function TopBar() {
  return (
    <header className="bg-surface/80 backdrop-blur-md w-full sticky top-0 border-b border-surface-container flex justify-between items-center px-5 h-16 z-50">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high border border-outline-variant">
          <img 
            alt="Profile" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEU1vgaGfyeRzu1pdsZuAlA23_QWmEOyfqB_LF-iM-M_DJAdOPcd73MN_x9sR412Xixu_330LpQQFjQxtDFTtb4Sy3pXiFouVHdxKw47lO3Guun3K1zM0i4-wVSZituUePld0Wfgq83fefx-2zWTLTpo8sUlGIP3rpSuX-3HaKkZ2Utfoeqbre5QtjAVoJUSCRE2_QS5xmKCRH5cluoql6FH3FPq_Abwm6WxPmeZGqOuxHaHwInYbwwn_OCx1gUdH1emMwKNMERLTN" 
          />
        </div>
        <h1 className="font-sans font-bold text-xl text-on-surface tracking-tight">SubClarity</h1>
      </div>
      <button className="text-primary transition-colors duration-200 active:opacity-70 p-2 hover:bg-surface-container-low rounded-full">
        <Search size={22} />
      </button>
    </header>
  );
}
