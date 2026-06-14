import { X, CheckCircle2, Circle, MapPin, Phone, Ambulance, Droplet, CreditCard, Calendar, UserPlus, FileText, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const birthPlanItems = [
  { id: 1, label: 'प्रसव स्थान चुनें', done: true, icon: MapPin },
  { id: 2, label: 'रक्तदाता जोड़ें', done: true, icon: Droplet },
  { id: 3, label: 'आयुष्मान कार्ड बनाएं', done: true, icon: CreditCard },
  { id: 4, label: 'एम्बुलेंस नंबर सेव करें', done: true, icon: Ambulance },
  { id: 5, label: 'पति / परिवार का संपर्क', done: false, icon: Phone },
  { id: 6, label: 'ANC तारीख तय करें', done: false, icon: Calendar },
  { id: 7, label: 'जन्म योजना पंजीकरण', done: false, icon: FileText },
];

export default function BirthPlanModal({ closeModal, onOpenDeliveryPlace }: { closeModal: () => void; onOpenDeliveryPlace?: () => void }) {
  const completed = birthPlanItems.filter(i => i.done).length;
  const total = birthPlanItems.length;
  const percent = (completed / total) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeModal}
      />
      <motion.div 
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-t-[32px] pt-3 pb-6 px-5 relative z-10 flex flex-col max-h-[90vh] shadow-2xl"
      >
        <div className="w-14 h-1.5 bg-[#e0bfbc] rounded-full mx-auto mb-5 shrink-0" />
        
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[22px] font-black text-[#690008] tracking-tight font-heading">जन्म योजना</h2>
          <button 
            onClick={closeModal}
            className="p-2.5 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors"
          >
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-4 scrollbar-hide">
          {/* Progress circle */}
          <div className="flex items-center gap-5 mb-6">
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="#f5dddb" strokeWidth="5" fill="none" />
                <motion.circle 
                  cx="40" cy="40" r="34" 
                  stroke="#690008" 
                  strokeWidth="5" 
                  fill="none" 
                  strokeDasharray={213.6}
                  initial={{ strokeDashoffset: 213.6 }}
                  animate={{ strokeDashoffset: 213.6 - (213.6 * completed / total) }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  strokeLinecap="round" 
                />
              </svg>
              <div className="text-center">
                <span className="text-[#690008] font-black text-lg font-heading">{completed}/{total}</span>
                <p className="text-[10px] text-[#484643] font-bold">पूर्ण</p>
              </div>
            </div>
            <div>
              <p className="text-[#251817] font-bold text-[15px] font-heading">अगला कदम:</p>
              <p className="text-[#484643] text-sm font-medium">{birthPlanItems.find(i => !i.done)?.label}</p>
            </div>
          </div>

          {/* Checklist */}
          <div className="space-y-3">
            {birthPlanItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className={`bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 flex items-center gap-3.5 shadow-sm ${item.done ? 'border-l-[4px] border-l-[#2e7d32]' : 'border-l-[4px] border-l-[#e0bfbc]'}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.done ? 'bg-[#e8f5e9]' : 'bg-[#f5dddb]'}`}>
                    <Icon size={18} className={item.done ? 'text-[#2e7d32]' : 'text-[#690008]'} />
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold text-sm font-heading ${item.done ? 'text-[#251817] line-through opacity-50' : 'text-[#251817]'}`}>
                      {item.label}
                    </p>
                  </div>
                  <div className="shrink-0">
                    {item.done ? (
                      <CheckCircle2 size={22} className="text-[#2e7d32]" />
                    ) : (
                      <Circle size={22} className="text-[#e0bfbc]" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-6 space-y-3">
            <button 
              onClick={() => { closeModal(); onOpenDeliveryPlace?.(); }}
              className="w-full bg-[#690008] text-white font-black py-4 rounded-2xl text-[17px] flex items-center justify-center gap-2 shadow-lg shadow-[#690008]/20"
            >
              <MapPin size={20} /> प्रसव स्थान चुनें
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
