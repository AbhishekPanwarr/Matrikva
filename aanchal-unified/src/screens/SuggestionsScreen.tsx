import { useState, useEffect } from 'react';
import { Lightbulb, BookOpen, AlertTriangle, ChevronRight, X, Info, CheckCircle2, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ModalState, PregnancyData } from '../types';
import { getStoredPregnancyData, getTrimesterText } from '../types';
import NutritionDetailModal from '../modals/NutritionDetailModal';
import DangerSignDetailModal from '../modals/DangerSignDetailModal';

const dailyTips = [
  { id: '1', category: 'हाइड्रेशन', icon: '💧', title: 'पर्याप्त पानी पिएं', description: 'दिन में कम से कम 8-10 गिलास पानी पिएं। यह एमनियोटिक द्रव को बनाए रखने में मदद करता है।', trimester: [1, 2, 3] },
  { id: '2', category: 'व्यायाम', icon: '🚶', title: 'हल्का व्यायाम', description: 'रोजाना 20 मिनट टहलें। यह रक्त संचार को बेहतर करता है और सूजन को कम करता है।', trimester: [1, 2, 3] },
  { id: '3', category: 'पोषण', icon: '🥗', title: 'संतुलित आहार', description: 'प्रोटीन, आयरन, और फोलिक एसिड युक्त आहार लें।', trimester: [1, 2, 3] },
  { id: '4', category: 'आराम', icon: '😴', title: 'पर्याप्त नींद', description: 'रोजाना 7-9 घंटे की नींद लें।', trimester: [2, 3] },
];

const dangerSigns = [
  { icon: '🩸', label: 'रक्तस्राव', severity: 'high' as const },
  { icon: '🤕', label: 'तेज सिरदर्द', severity: 'high' as const },
  { icon: '🌡️', label: 'बुखार', severity: 'medium' as const },
  { icon: '🤢', label: 'पेट दर्द', severity: 'high' as const },
  { icon: '👶', label: 'शिशु की हलचल कम', severity: 'high' as const },
  { icon: '🧎‍♀️', label: 'दौरे पड़ना', severity: 'high' as const },
];

export default function SuggestionsScreen({ onOpenModal }: { onOpenModal?: (modal: ModalState) => void }) {
  const [pregnancyData, setPregnancyData] = useState<PregnancyData | null>(null);
  const [trimester, setTrimester] = useState(3);
  const [nutritionModal, setNutritionModal] = useState<string | null>(null);
  const [dangerSignModal, setDangerSignModal] = useState<string | null>(null);

  useEffect(() => {
    const data = getStoredPregnancyData();
    setPregnancyData(data);
    if (data) {
      const currentTrimester = data.weeks <= 12 ? 1 : data.weeks <= 27 ? 2 : 3;
      setTrimester(currentTrimester);
    }
  }, []);

  const filteredTips = dailyTips.filter(tip => tip.trimester.includes(trimester));

  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] pb-24">
      {/* Header */}
      <div className="bg-[#690008] text-white p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-white text-[#690008] rounded-full w-8 h-8 flex items-center justify-center font-black text-xs font-heading">MP</div>
          <h1 className="text-xl font-bold tracking-wide font-heading">सुझाव और पोषण</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-medium uppercase tracking-wider opacity-90">ID: 284910</span>
          <BookOpen size={22} className="stroke-[2.5px] cursor-pointer" />
        </div>
      </div>

      <div className="p-4 space-y-6 pt-6">
        {/* Trimester Tabs */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <div className="flex bg-white rounded-xl p-1.5 shadow-sm border border-[#e0bfbc]">
            {[1, 2, 3].map((t) => (
              <button 
                key={t}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-colors font-heading ${trimester === t ? 'bg-[#690008] text-white shadow-sm' : 'text-[#484643] hover:bg-[#f5f0eb]'}`}
                onClick={() => setTrimester(t)}
              >
                {t === 1 ? 'पहली तिमाही' : t === 2 ? 'दूसरी तिमाही' : 'तीसरी तिमाही'}
              </button>
            ))}
          </div>
          <p className="text-center text-[#484643] text-[13px] font-medium mt-3">{pregnancyData?.weeks || 28} सप्ताह - {getTrimesterText(pregnancyData?.weeks || 28)}</p>
        </motion.div>

        {/* Daily Tip */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-[#e0bfbc]/50 border-l-[6px] border-l-[#690008]"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2 text-[#690008] font-bold text-lg font-heading">
              <Lightbulb size={22} className="fill-current text-[#690008] stroke-2" /> आज का सुझाव
            </div>
            <span className="bg-[#f5dddb] border border-[#e0bfbc] text-[#690008] text-[11px] font-bold px-2.5 py-1 rounded-full font-heading">{getTrimesterText(pregnancyData?.weeks || 28)}</span>
          </div>
          <h3 className="font-bold text-[#251817] text-[17px] mb-2 leading-snug font-heading">आयरन से भरपूर आहार</h3>
          <p className="text-[#484643] text-sm leading-[1.6]">
            इस समय आपके शरीर को अधिक खून की जरूरत होती है। अपने आहार में पालक, चुकंदर, और अनार शामिल करें। यह आपको और आपके शिशु को स्वस्थ रखेगा।
          </p>
        </motion.div>

        {/* Daily Tips Carousel */}
        <div>
          <h3 className="font-black text-xl text-[#251817] mb-3 ml-1 font-heading">दैनिक सुझाव</h3>
          <div className="flex overflow-x-auto gap-4 pb-4 -mx-4 px-4 scrollbar-hide snap-x">
            {filteredTips.map((tip, i) => (
              <motion.div 
                key={tip.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="bg-white min-w-[220px] rounded-2xl p-4 shadow-sm border border-[#e0bfbc]/50 flex-shrink-0 snap-center"
              >
                <div className="flex items-center gap-2 text-[#484643] mb-3">
                  <div className="w-7 h-7 rounded-full border-2 border-[#e0bfbc] flex items-center justify-center text-sm shadow-inner bg-[#f5f0eb]">{tip.icon}</div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#484643]">{tip.category}</span>
                </div>
                <h4 className="font-bold text-[#251817] mb-1.5 leading-snug font-heading">{tip.title}</h4>
                <p className="text-[13px] text-[#484643] leading-relaxed font-medium">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Nutrition Guide */}
        <div>
          <div className="flex items-center justify-between mb-3 mx-1">
            <h3 className="font-black text-xl text-[#251817] font-heading">पोषण मार्गदर्शिका</h3>
            <button className="text-[#690008] text-[13px] font-bold hover:underline underline-offset-4 flex items-center gap-1">
              और देखें <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex overflow-x-auto gap-3 pb-2 flex-nowrap scrollbar-hide">
             {[
               { id: 'eat', image: '/Healthy food bowl.png', title: 'क्या खाएं', color: 'from-[#690008] to-[#8b1a1a]' },
               { id: 'avoid', image: '/Junk food.png', title: 'क्या न खाएं', color: 'from-[#484643] to-[#605e5a]' },
               { id: 'recipe', image: '/Moringa leaves.png', title: 'सहज रेसिपी', color: 'from-[#2e7d32] to-[#690008]' },
             ].map((item, i) => (
               <motion.div
                 key={i}
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.3 + i * 0.1 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => setNutritionModal(item.id)}
                 className={`w-[140px] h-[160px] bg-gradient-to-br ${item.color} rounded-3xl flex-shrink-0 relative overflow-hidden flex flex-col justify-end p-4 text-white shadow-md cursor-pointer hover:scale-105 transition-transform active:scale-95`}
               >
                 <div className="absolute inset-0">
                   <img
                     src={item.image}
                     alt={item.title}
                     className="w-full h-full object-cover opacity-50 mix-blend-overlay"
                   />
                 </div>
                 <div className="font-black text-lg leading-tight relative z-10 font-heading">{item.title}</div>
               </motion.div>
             ))}
          </div>
        </div>

        {/* Danger Signs */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#ffdad6]/50 rounded-3xl p-5 border border-[#ba1a1a]/20 shadow-sm"
        >
          <h3 className="flex items-center gap-2 text-[#ba1a1a] font-black text-xl mb-5 font-heading">
            <AlertTriangle size={24} className="fill-current text-white stroke-[#ba1a1a]" /> खतरे के संकेत
          </h3>
           <div className="grid grid-cols-3 gap-3">
             {dangerSigns.map((item, i) => (
               <motion.div
                 key={i}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => setDangerSignModal(item.label)}
                 className="bg-white rounded-2xl p-3 flex flex-col items-center justify-center text-center shadow-sm border border-[#ffdad6]/50 hover:bg-[#ffdad6]/20 transition-colors cursor-pointer active:scale-95"
               >
                 <span className="text-3xl mb-2">{item.icon}</span>
                 <span className="text-[11px] text-[#251817] font-bold leading-tight">{item.label}</span>
               </motion.div>
             ))}
           </div>
        </motion.div>

        {/* Kick Counter CTA */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-[#1e3a5f] rounded-3xl p-6 text-white flex items-center justify-between relative overflow-hidden shadow-lg cursor-pointer"
          onClick={() => onOpenModal?.('kickCounter')}
        >
          <div className="absolute right-[-10%] bottom-[-20%] opacity-10 text-[180px] font-black leading-none pointer-events-none select-none font-heading">9</div>
          <div className="max-w-[55%] relative z-10">
            <h3 className="font-black text-xl mb-2 leading-tight font-heading">शिशु की हलचल गिनें</h3>
            <p className="text-[13px] text-blue-100/80 leading-relaxed font-medium">{getTrimesterText(pregnancyData?.weeks || 28)} में शिशु की हलचल पर ध्यान देना महत्वपूर्ण है।</p>
          </div>
          <button className="bg-white text-[#1e3a5f] px-5 py-3 rounded-xl font-bold text-sm shadow-md flex items-center gap-2 z-10 shrink-0 font-heading">
            👆 गिनें
          </button>
        </motion.div>
      </div>

      {/* Nutrition Detail Modal */}
      <AnimatePresence>
        {nutritionModal && (
          <NutritionDetailModal
            categoryId={nutritionModal}
            closeModal={() => setNutritionModal(null)}
          />
        )}
      </AnimatePresence>

      {/* Danger Sign Detail Modal */}
      <AnimatePresence>
        {dangerSignModal && (
          <DangerSignDetailModal
            signLabel={dangerSignModal}
            closeModal={() => setDangerSignModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
