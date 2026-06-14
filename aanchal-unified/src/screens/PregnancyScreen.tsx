import { useState, useEffect } from 'react';
import { Pencil, Calendar, MapPin, Heart, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { ModalState, UserData, PregnancyData } from '../types';
import { getStoredUserData, getStoredPregnancyData, getTrimesterText } from '../types';

export default function PregnancyScreen({ onOpenModal }: { onOpenModal: (modal: ModalState) => void }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [pregnancyData, setPregnancyData] = useState<PregnancyData | null>(null);
  
  useEffect(() => {
    setIsLoaded(true);
    setUserData(getStoredUserData());
    setPregnancyData(getStoredPregnancyData());
  }, []);

  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] pb-24">
      {/* Hero Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        className="mx-4 mt-4"
      >
        <div className="bg-[#690008] rounded-2xl p-5 relative overflow-hidden">
          {/* Top Row: Title + Edit */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h1 className="text-white text-2xl font-bold font-heading mb-1">गर्भावस्था</h1>
              <p className="text-white/90 text-lg font-semibold font-heading mb-1">{userData?.name || 'माता'}</p>
              <p className="text-white/70 text-sm">{pregnancyData?.maternityId || 'MTR-2026-042'}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {/* Edit Icon */}
              <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                <Pencil size={14} className="text-white" />
              </button>
            </div>
          </div>

          {/* Badges */}
          <div className="flex gap-2 mt-4">
            <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
              {pregnancyData?.weeks || 28} सप्ताह
            </span>
            <span className={`text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1.5 ${pregnancyData?.status === 'critical' ? 'bg-[#ba1a1a]' : pregnancyData?.status === 'warning' ? 'bg-[#f9a825]' : 'bg-[#2e7d32]'}`}>
              <span className="w-2 h-2 bg-white rounded-full" />
              {pregnancyData?.status === 'critical' ? 'जोखिम' : pregnancyData?.status === 'warning' ? 'सावधान' : 'सामान्य'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Vitals Snapshot Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1 }}
        className="mx-4 mt-3"
      >
        <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50">
          {/* Heading */}
          <div className="flex items-center gap-2 mb-3">
            <Heart size={18} className="text-[#690008] fill-[#690008]" />
            <h2 className="text-[#690008] font-bold text-lg font-heading">आपकी सेहत</h2>
          </div>
          
          {/* Vitals Grid */}
          <div className="grid grid-cols-3 gap-2">
            {/* Hb */}
            <div className={`rounded-xl p-3 text-center border ${(pregnancyData?.hb || 10.2) < 11 ? 'bg-[#ffdad6] border-[#ba1a1a]/20' : 'bg-[#e8f5e9] border-[#2e7d32]/20'}`}>
              <p className="text-[#690008] text-sm font-medium mb-1">Hb</p>
              <div className="flex items-center justify-center gap-1">
                {(pregnancyData?.hb || 10.2) < 11 && <span className="text-[#ba1a1a] text-xs">▲</span>}
                <p className={`text-xl font-bold font-mono ${(pregnancyData?.hb || 10.2) < 11 ? 'text-[#ba1a1a]' : 'text-[#2e7d32]'}`}>{(pregnancyData?.hb || 10.2).toFixed(1)}</p>
              </div>
              <p className={`text-xs font-medium ${(pregnancyData?.hb || 10.2) < 11 ? 'text-[#ba1a1a]' : 'text-[#2e7d32]'}`}>g/dL</p>
            </div>
            
            {/* BP */}
            <div className="bg-[#e8f5e9] rounded-xl p-3 text-center border border-[#2e7d32]/20">
              <p className="text-[#484643] text-sm font-medium mb-1">BP</p>
              <p className="text-[#2e7d32] text-xl font-bold font-mono">{pregnancyData?.bp || '118/76'}</p>
              <p className="text-transparent text-xs">.</p>
            </div>
            
            {/* Weight */}
            <div className="bg-[#e8f5e9] rounded-xl p-3 text-center border border-[#2e7d32]/20">
              <p className="text-[#484643] text-sm font-medium mb-1">वजन</p>
              <p className="text-[#2e7d32] text-xl font-bold font-mono">{pregnancyData?.weight || 54} <span className="text-sm font-sans">kg</span></p>
              <p className="text-transparent text-xs">.</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Upcoming ANC Appointment Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="mx-4 mt-3"
      >
        <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#e6e2dd] rounded-full flex items-center justify-center">
              <Calendar size={20} className="text-[#484643]" />
            </div>
            <div>
              <p className="text-[#251817] font-bold text-base font-heading">{pregnancyData?.nextAncDate || '3 अगस्त 2026'}</p>
              <p className="text-[#484643] text-sm flex items-center gap-1">
                <MapPin size={12} />
                {userData?.address ? `PHC ${userData.address.split(',')[0].replace('ग्राम ', '')}` : 'PHC फतेहपुर'}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-6 bg-[#690008] rounded-full relative cursor-pointer">
              <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm" />
            </div>
            <span className="text-[10px] text-[#484643] font-medium">याद दिलाएं</span>
          </div>
        </div>
      </motion.div>

      {/* ANC History Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 }}
        className="mx-4 mt-3"
      >
        <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-[#251817] font-bold text-lg font-heading">ANC जाँच इतिहास</h3>
            <button 
              onClick={() => onOpenModal('ancTimeline')}
              className="text-[#690008] text-sm font-bold flex items-center gap-1 hover:underline"
            >
              सभी देखें <ChevronRight size={16} />
            </button>
          </div>
          <p className="text-[#484643] text-sm mb-3">{pregnancyData?.ancTotal || 4} में से {pregnancyData?.ancCompleted || 2} जाँच पूर्ण</p>
          
          {/* Progress Bar */}
          <div className="w-full h-2 bg-[#f5dddb] rounded-full overflow-hidden mb-2">
            <motion.div 
              initial={{ width: 0 }}
              animate={isLoaded ? { width: `${((pregnancyData?.ancCompleted || 2) / (pregnancyData?.ancTotal || 4)) * 100}%` } : {}}
              transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-[#690008] rounded-full"
            />
          </div>
          
          {/* Labels */}
          <div className="flex justify-between text-[10px] text-[#484643]">
            <span>जाँच 1</span>
            <span>जाँच 2</span>
            <span>जाँच 3</span>
            <span>जाँच 4</span>
          </div>
        </div>
      </motion.div>

      {/* Birth Plan Summary Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="mx-4 mt-3"
      >
        <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[#251817] font-bold text-lg font-heading">जन्म योजना</h3>
            <button 
              onClick={() => onOpenModal('birthPlan')}
              className="text-[#690008] text-sm font-bold flex items-center gap-1 hover:underline"
            >
              पूरा देखें <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Circular Progress */}
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#f5dddb" strokeWidth="4" fill="none" />
                <motion.circle 
                  cx="32" cy="32" r="28" 
                  stroke="#690008" 
                  strokeWidth="4" 
                  fill="none" 
                  strokeDasharray="175.9" 
                  initial={{ strokeDashoffset: 175.9 }}
                  animate={isLoaded ? { strokeDashoffset: 175.9 - (175.9 * (pregnancyData?.birthPlanCompleted || 4) / (pregnancyData?.birthPlanTotal || 7)) } : {}}
                  transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
                  strokeLinecap="round" 
                />
              </svg>
              <div className="text-center">
                <span className="text-[#690008] font-bold text-sm font-heading">{pregnancyData?.birthPlanCompleted || 4}/{pregnancyData?.birthPlanTotal || 7}</span>
                <p className="text-[10px] text-[#484643] font-bold">पूर्ण</p>
              </div>
            </div>
            
            <div className="flex-1">
              <p className="text-[#484643] text-sm font-medium">अगला कदम:</p>
              <p className="text-[#251817] text-sm font-semibold">रक्तदाता जोड़ें, आयुष्मान कार्ड बनाएं</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
