import { useState, useEffect } from 'react';
import { Calendar, Activity, Share2, CornerDownRight, Home, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { getStoredUserData, getStoredPregnancyData } from '../types';

export default function SuccessScreen({ onHome }: { onHome: () => void }) {
  const [userData, setUserData] = useState(getStoredUserData());
  const [pregnancyData, setPregnancyData] = useState(getStoredPregnancyData());

  useEffect(() => {
    setUserData(getStoredUserData());
    setPregnancyData(getStoredPregnancyData());
  }, []);
  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] font-body relative overflow-hidden flex flex-col justify-between">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffdad6] rounded-full blur-[80px] opacity-40 -z-10" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-[#e8f5e9]/50 rounded-full blur-[80px] opacity-40 -z-10" />
      
      <main className="w-full max-w-[448px] mx-auto pt-16 px-6 flex flex-col items-center">
        
        {/* Celebration Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="mb-6 relative flex justify-center"
        >
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm border-2 border-[#ffdad6] relative z-10 overflow-hidden">
            <img
              src="/Inner circle solid.png"
              alt="Success"
              className="w-14 h-14 object-contain"
            />
          </div>
        </motion.div>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[26px] font-black font-heading text-[#690008] mb-8 tracking-tight"
        >
          पंजीकरण सफल!
        </motion.h1>

        {/* ID Card */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
          className="w-full bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#e0bfbc] p-5 mb-6 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#690008] to-[#ffdad6]" />
          
          <div className="text-center pb-4 border-b border-[#e0bfbc]/30">
            <p className="text-xs text-[#484643] uppercase font-bold tracking-wider mb-2">आपकी मैटरनिटी आईडी</p>
            <div className="bg-white inline-block px-4 py-2 rounded-lg border border-[#e0bfbc]/30">
              <p className="text-2xl font-black tracking-wider text-[#690008] font-heading">{pregnancyData?.maternityId || 'MTR-2026-042'}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-[#f5f0eb] p-3 rounded-xl border border-[#e0bfbc]/20">
              <div className="flex items-center gap-1 text-[#484643] mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold">संभावित तिथि (EDD)</span>
              </div>
              <p className="text-sm font-bold text-[#251817] mt-1">{pregnancyData?.edd || '15 सितम्बर 2026'}</p>
            </div>
            <div className="bg-[#f5f0eb] p-3 rounded-xl border border-[#e0bfbc]/20">
              <div className="flex items-center gap-1 text-[#484643] mb-1">
                <Activity className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold">अगला ANC चेकअप</span>
              </div>
              <p className="text-sm font-bold text-[#251817] mt-1">{pregnancyData?.nextAncDate || '22 मई 2026'}</p>
            </div>
          </div>

          <motion.button 
            whileTap={{ scale: 0.97 }}
            className="w-full mt-6 h-12 flex items-center justify-center gap-2 border-2 border-[#2e7d32] text-[#2e7d32] bg-[#e8f5e9]/50 hover:bg-[#e8f5e9] transition-colors rounded-xl font-bold text-sm shadow-sm"
          >
            <Share2 className="w-4 h-4" /> WhatsApp पर शेयर करें
          </motion.button>
        </motion.div>

        {/* Next Steps */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
          className="w-full bg-white rounded-2xl p-5 mb-8 border border-[#e0bfbc]/50"
        >
          <h2 className="font-heading font-black text-[#690008] mb-4 flex items-center gap-2 tracking-tight">
            <CornerDownRight className="w-5 h-5 text-[#484643]" /> अगले कदम
          </h2>
          <ul className="space-y-4">
            {[
              'ANC चेकअप के लिए अपनी ASHA कार्यकर्ता से संपर्क करें।',
              'जन्म योजना (Birth Plan) पूरी करें।',
              'उपलब्ध सरकारी योजनाएं (Schemes) देखें।'
            ].map((step, i) => (
              <motion.li 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 + i * 0.15 }}
                className="flex gap-3 items-start"
              >
                <div className="w-6 h-6 rounded-full bg-[#ffdad6] text-[#690008] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm text-[#484643] font-medium leading-tight">{step}</p>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </main>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 100 }}
        className="w-full bg-gradient-to-t from-[#f5f0eb] via-[#f5f0eb] to-transparent p-4 pb-8 pt-10 sticky bottom-0 z-20"
      >
        <motion.button 
          onClick={onHome}
          whileTap={{ scale: 0.97 }}
          className="w-full max-w-[448px] mx-auto h-14 bg-[#690008] text-white rounded-xl font-bold shadow-md flex items-center justify-center gap-2 hover:bg-[#8b1a1a] transition-colors"
        >
          <Home className="w-5 h-5" /> होम पर जाएं <ArrowRight className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </div>
  );
}
