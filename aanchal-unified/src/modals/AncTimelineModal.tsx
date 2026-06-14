import { X, PhoneCall, AlertTriangle, Calendar, CheckCircle2, MapPin, Heart, FileText } from 'lucide-react';
import { motion } from 'motion/react';

const ancVisits = [
  {
    id: 1,
    number: 'ANC #1',
    date: '15 जनवरी 2026',
    week: '12 सप्ताह',
    status: 'complete',
    bp: '110/70',
    hb: '11.5',
    weight: '52',
    doctor: 'डॉ. शर्मा, PHC फतेहपुर',
    notes: 'माँ और बच्चा स्वस्थ हैं। आयरन की गोलियां नियमित रूप से लेते रहें।',
  },
  {
    id: 2,
    number: 'ANC #2',
    date: '15 मार्च 2026',
    week: '20 सप्ताह',
    status: 'complete',
    bp: '120/80',
    hb: '10.2',
    weight: '54',
    doctor: 'डॉ. शर्मा, CHC फतेहपुर',
    notes: 'माँ और बच्चा स्वस्थ हैं। आयरन की गोलियां नियमित रूप से लेते रहें।',
  },
  {
    id: 3,
    number: 'ANC #3',
    date: '22 अगस्त 2026',
    week: '28 सप्ताह',
    status: 'missed',
    doctor: 'PHC फतेहपुर',
  },
  {
    id: 4,
    number: 'ANC #4',
    date: '3 अक्टूबर 2026',
    week: '36 सप्ताह',
    status: 'upcoming',
    doctor: 'CHC फतेहपुर',
    location: 'रामपुर',
  },
];

export default function AncTimelineModal({ closeModal, onOpenDetail }: { closeModal: () => void; onOpenDetail: () => void }) {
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
          <h2 className="text-[22px] font-black text-[#690008] tracking-tight font-heading">ANC जाँच रिकॉर्ड</h2>
          <button 
            onClick={closeModal}
            className="p-2.5 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors"
          >
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-4 space-y-6 scrollbar-hide">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-[#e0bfbc]" />
            
            {ancVisits.map((visit, index) => (
              <div key={visit.id} className="relative flex gap-4 mb-6">
                {/* Timeline dot */}
                <div className={`w-3 h-3 rounded-full shrink-0 mt-4 z-10 ${
                  visit.status === 'complete' ? 'bg-[#2e7d32]' :
                  visit.status === 'missed' ? 'bg-[#ba1a1a]' :
                  'bg-[#e0bfbc] border-2 border-white'
                }`} />
                
                {/* Card */}
                <div className={`flex-1 bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 ${
                  visit.status === 'complete' ? 'border-l-[4px] border-l-[#2e7d32]' :
                  visit.status === 'missed' ? 'border-l-[4px] border-l-[#ba1a1a]' :
                  'border-l-[4px] border-l-[#e0bfbc]'
                }`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-[#251817] font-heading">{visit.number}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#484643]">{visit.date}</span>
                      {visit.status === 'missed' && <AlertTriangle size={14} className="text-[#ba1a1a]" />}
                    </div>
                  </div>
                  
                  {visit.status === 'complete' && (
                    <>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="bg-[#f5f0eb] text-[#484643] text-xs px-2 py-1 rounded-md font-medium flex items-center gap-1">
                          <Heart size={10} /> BP {visit.bp}
                        </span>
                        <span className="bg-[#ffdad6]/50 text-[#ba1a1a] text-xs px-2 py-1 rounded-md font-medium">
                          Hb {visit.hb}
                        </span>
                        <span className="bg-[#f5f0eb] text-[#484643] text-xs px-2 py-1 rounded-md font-medium">
                          Wt {visit.weight}kg
                        </span>
                      </div>
                      <p className="text-sm text-[#484643] mb-3 leading-relaxed bg-[#f5f0eb] p-2 rounded-lg">{visit.notes}</p>
                      <div className="flex gap-2.5">
                        <a 
                          href="tel:9876543211"
                          className="flex-1 bg-[#690008] text-white font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-[#8b1a1a] transition-colors block text-center"
                        >
                          <PhoneCall size={16} /> ASHA को कॉल करें
                        </a>
                        <button 
                          onClick={onOpenDetail}
                          className="px-4 bg-[#f5dddb] text-[#690008] font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-1.5 hover:bg-[#e0bfbc] transition-colors shrink-0"
                        >
                          <FileText size={14} /> विवरण
                        </button>
                      </div>
                    </>
                  )}
                  
                  {visit.status === 'missed' && (
                    <div className="mt-2">
                      <p className="text-[#ba1a1a] text-sm font-medium mb-3">यह जाँच छूट गई है</p>
                      <a 
                        href="tel:9876543211"
                        className="w-full bg-[#ba1a1a] text-white font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-[#93000a] transition-colors block text-center"
                      >
                        <PhoneCall size={16} /> ASHA को कॉल करें
                      </a>
                    </div>
                  )}
                  
                  {visit.status === 'upcoming' && (
                    <div className="mt-2">
                      <p className="text-[#484643] text-sm flex items-center gap-1 mb-1">
                        <MapPin size={12} /> प्राथमिक स्वास्थ्य केंद्र (PHC), {visit.location}
                      </p>
                      <p className="text-[#484643] text-sm">कृपया समय पर पहुंचें।</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
