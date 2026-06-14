import { useState, useEffect } from 'react';
import { Bell, LogOut, Bot, HeartPulse, ClipboardList, IndianRupee, Megaphone, Lightbulb, ChevronDown, Footprints, ArrowRight, Baby } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ModalState, TabState, UserData, PregnancyData } from '../types';
import { getStoredUserData, getStoredPregnancyData, getBabySizeText, getTrimesterText } from '../types';

export default function HomeScreen({ 
  onOpenModal, 
  onTabChange,
  onLogout
}: { 
  onOpenModal: (modal: ModalState) => void; 
  onTabChange: (tab: TabState) => void;
  onLogout?: () => void;
}) {
  const [tipOpen, setTipOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [pregnancyData, setPregnancyData] = useState<PregnancyData | null>(null);

  useEffect(() => {
    setIsLoaded(true);
    setUserData(getStoredUserData());
    setPregnancyData(getStoredPregnancyData());
    
    // Listen for storage changes to update in real-time
    const handleStorage = () => {
      setUserData(getStoredUserData());
      setPregnancyData(getStoredPregnancyData());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] font-body pb-24">
      {/* Top Nav */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={isLoaded ? { y: 0, opacity: 1 } : {}}
        className="bg-white border-b border-[#e0bfbc] px-4 h-14 flex items-center justify-between sticky top-0 z-30"
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">👋</span>
          <h1 className="font-heading font-bold text-xl text-[#690008]">नमस्ते, {userData?.name?.split(' ')[0] || 'माता'}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-[#e0bfbc] rounded-full px-3 py-1">
            <span className="text-xs font-medium text-[#484643]">{pregnancyData?.maternityId || 'MTR-2026-042'}</span>
          </div>
          <button className="text-[#690008] hover:bg-[#f5dddb] p-1.5 rounded-full transition-colors active:scale-95">
            <Bell className="w-5 h-5" />
          </button>
          <button 
            onClick={onLogout}
            className="text-[#ba1a1a] hover:bg-[#ffdad6] p-1.5 rounded-full transition-colors active:scale-95"
            title="लॉग आउट"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </motion.header>

      <main className="px-4 py-4 flex flex-col gap-4">
        {/* Pregnancy Tracker Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={isLoaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 p-5 flex justify-between relative overflow-hidden"
        >
          <div className="z-10 flex flex-col justify-center">
            <div className="flex items-baseline gap-2 mb-1">
              <motion.span 
                initial={{ scale: 0 }}
                animate={isLoaded ? { scale: 1 } : {}}
                transition={{ delay: 0.3, type: 'spring' }}
                className="text-[40px] leading-none font-bold text-[#690008] font-heading"
              >
                {pregnancyData?.weeks || 28}
              </motion.span>
              <span className="font-heading text-lg font-medium text-[#251817]">सप्ताह की गर्भवती</span>
            </div>
            <div className="mt-2 text-xs text-[#690008] font-bold bg-[#f5dddb] border border-[#e0bfbc] py-1.5 px-3 rounded-full self-start">
              ईडीडी: {pregnancyData?.edd || '15 सितम्बर 2026'}
            </div>
          </div>
          <div className="z-10 relative flex items-center">
            <div className="w-20 h-20 rounded-full border-[3px] border-[#f5dddb] overflow-hidden bg-[#f5dddb] flex items-center justify-center">
              <img 
                src="/Mother silhouette.png" 
                alt="Mother" 
                className="w-full h-full object-cover scale-110"
              />
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-[#690008]/10 rounded-full opacity-30 blur-2xl" />
        </motion.div>

        {/* Quick Actions Grid */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={isLoaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-3"
        >
          <button 
            onClick={() => onTabChange('helpline')}
            className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 h-24 flex flex-col items-center justify-center gap-2 hover:bg-[#f5dddb] active:scale-95 transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#ffdad6] flex items-center justify-center">
              <HeartPulse className="w-5 h-5 text-[#d32f2f]" />
            </div>
            <span className="text-xs font-bold text-[#484643] text-center leading-tight">आपातकाल<br/>(108)</span>
          </button>
          <button 
            onClick={() => onTabChange('pregnancy')}
            className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 h-24 flex flex-col items-center justify-center gap-2 hover:bg-[#f5dddb] active:scale-95 transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#f5dddb] flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-[#690008]" />
            </div>
            <span className="text-xs font-bold text-[#484643] text-center">जन्म योजना</span>
          </button>
          <button 
            onClick={() => onTabChange('schemes')}
            className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 h-24 flex flex-col items-center justify-center gap-2 hover:bg-[#f5dddb] active:scale-95 transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-[#fffde7] flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-[#f9a825]" />
            </div>
            <span className="text-xs font-bold text-[#484643] text-center">योजनाएं</span>
          </button>
        </motion.div>

        {/* NGO Banner */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={isLoaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 h-28 flex overflow-hidden cursor-pointer hover:bg-[#f5dddb] active:scale-[0.98] transition-all"
          onClick={() => onOpenModal('ngoMessage')}
        >
          <div className="w-1/3 bg-[#e6e2dd] flex items-center justify-center overflow-hidden">
            <img 
              src="/NGO Worker.png" 
              alt="NGO Worker" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-2/3 p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-1 text-[#690008]">
                <Megaphone className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">NGO संदेश</span>
              </div>
              <p className="text-sm leading-tight text-[#251817] font-medium line-clamp-2">आगामी स्वास्थ्य शिविर आपके गांव में शनिवार को आयोजित होगा।</p>
            </div>
            <div className="flex items-center gap-1 self-end text-[#690008] font-bold">
              <span className="text-xs">अधिक जानें</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </motion.div>

        {/* Expandable Tip */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={isLoaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 border-l-4 border-l-[#f9a825] overflow-hidden transition-all"
        >
          <button onClick={() => setTipOpen(!tipOpen)} className="w-full p-4 flex justify-between items-center bg-white hover:bg-[#f5f0eb] outline-none">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#fffde7] flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-[#f9a825]" />
              </div>
              <span className="font-heading font-semibold text-lg text-[#251817]">आज की सलाह</span>
            </div>
            <motion.div animate={{ rotate: tipOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown className="w-5 h-5 text-[#484643]" />
            </motion.div>
          </button>
          
          <AnimatePresence>
            {tipOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-4 pt-0 text-sm text-[#484643] bg-white border-t border-[#e0bfbc]/30 leading-relaxed font-medium">
                  अपने आहार में आयरन से भरपूर खाद्य पदार्थ शामिल करें, जैसे पालक, गुड़ और दालें। यह आपको और आपके शिशु को स्वस्थ रखने में मदद करेगा।
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Kick Counter Promo */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={isLoaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 p-4 border-b-[3px] border-b-[#690008] flex justify-between items-center"
        >
          <div className="flex gap-3 items-center">
            <div className="w-12 h-12 rounded-full bg-[#ffe9e6] flex items-center justify-center text-[#690008]">
              <Footprints className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg text-[#251817] leading-tight mb-1">क्या आज शिशु ने हलचल की?</h3>
              <p className="text-[11px] text-[#484643] font-medium">अपने शिशु के स्वास्थ्य पर नज़र रखें</p>
            </div>
          </div>
          <button 
            onClick={() => onOpenModal('kickCounter')}
            className="border-2 border-[#690008] text-[#690008] px-4 py-2 rounded-lg font-bold text-sm hover:bg-[#f5dddb] active:scale-95 transition-all"
          >
            गिनें
          </button>
        </motion.div>

        {/* Baby Growth / Info Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={isLoaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="bg-[#690008] rounded-2xl p-5 text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Baby className="w-5 h-5" />
              <span className="text-sm font-medium opacity-80">{pregnancyData?.weeks || 28} सप्ताह - {getTrimesterText(pregnancyData?.weeks || 28)}</span>
            </div>
            <h3 className="font-heading font-bold text-xl mb-2">{getBabySizeText(pregnancyData?.weeks || 28).title}</h3>
            <p className="text-sm opacity-80 leading-relaxed">
              {getBabySizeText(pregnancyData?.weeks || 28).description}
            </p>
            <button 
              onClick={() => onTabChange('suggestions')}
              className="mt-3 text-sm font-bold flex items-center gap-1 hover:underline"
            >
              और जानें <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 opacity-20">
            <img 
              src="/Mother silhouette.png" 
              alt="" 
              className="w-full h-full object-contain invert"
            />
          </div>
        </motion.div>

        {/* Logout Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={isLoaded ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 p-4 flex items-center justify-between cursor-pointer hover:bg-[#ffdad6]/30 active:scale-[0.98] transition-all"
          onClick={onLogout}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#ffdad6] flex items-center justify-center">
              <LogOut className="w-5 h-5 text-[#ba1a1a]" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-[#251817]">लॉग आउट</h3>
              <p className="text-xs text-[#484643]">सत्र समाप्त करें</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#484643]" />
        </motion.div>
      </main>

      {/* Floating Chat Bot Button */}
      <motion.button
        initial={{ scale: 0, y: 20 }}
        animate={isLoaded ? { scale: 1, y: 0 } : {}}
        transition={{ delay: 1.0, type: 'spring', stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onOpenModal('chatBot')}
        className="fixed bottom-24 right-4 z-50 w-14 h-14 bg-[#690008] rounded-full shadow-xl shadow-[#690008]/30 flex items-center justify-center border-4 border-white"
      >
        <div className="relative">
          <Bot size={26} className="text-white" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#2e7d32] rounded-full border-2 border-white animate-pulse" />
        </div>
      </motion.button>

    </div>
  );
}
