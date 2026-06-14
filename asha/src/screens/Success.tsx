import { useNavigate } from 'react-router-dom';
import { Home, Check } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { Button } from '../components/UI';
import { motion } from 'motion/react';

export default function Success() {
  const navigate = useNavigate();

  return (
    <MainLayout hideBottomNav className="flex flex-col h-screen bg-[#FDFBF9]">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="relative mb-8"
        >
           <div className="w-32 h-32 rounded-full bg-[#FCE8E8] flex items-center justify-center absolute -inset-4 animate-pulse opacity-50"></div>
           <div className="w-24 h-24 rounded-full bg-[#8B1C1C] flex items-center justify-center relative z-10 shadow-xl border-4 border-white overflow-hidden">
             <img src="/matrivka-suraksha-app-logo.jpeg" alt="Matritva Suraksha" className="w-full h-full object-cover" />
             <div className="absolute inset-0 flex items-center justify-center bg-[#8B1C1C]/40">
               <Check className="w-12 h-12 text-white stroke-[3]" />
             </div>
           </div>
           <div className="absolute -top-4 -right-4 text-[#8B1C1C]">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <path d="M12 2v20M17 5l-10 14M22 12H2M19 17L5 7" />
               </svg>
           </div>
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-bold text-[#8B1C1C] mb-4"
        >
          पंजीकरण सफल!
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-[#605e5a] text-lg font-medium"
        >
          आपका खाता सफलतापूर्वक बना लिया गया है। अब आप आशा नेटवर्क से जुड़ गई हैं।
        </motion.p>
      </div>

      <div className="px-6 pb-8">
        <Button fullWidth onClick={() => navigate('/dashboard')} className="flex items-center justify-center gap-2 mb-6 rounded-2xl">
          <Home className="w-5 h-5" /> होम पर जाएं
        </Button>
        <p className="text-center text-[#605e5a] text-sm font-medium">
          मदद चाहिए? <a href="#" className="text-[#8B1C1C] font-bold hover:underline">सहायता केंद्र</a> से संपर्क करें
        </p>
      </div>
    </MainLayout>
  );
}
