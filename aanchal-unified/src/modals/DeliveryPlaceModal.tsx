import { X, MapPin, Navigation, Star, Phone, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const locations = [
  {
    id: 1,
    name: 'फतेहपुर CHC',
    type: 'सामुदायिक स्वास्थ्य केंद्र',
    distance: '2.5 km',
    rating: 4.5,
    address: 'फतेहपुर, बिहार',
    phone: '1234567890',
    beds: '24',
  },
  {
    id: 2,
    name: 'सदर अस्पताल',
    type: 'जिला अस्पताल',
    distance: '12 km',
    rating: 4.2,
    address: 'जिला मुख्यालय, बिहार',
    phone: '1234567891',
    beds: '100',
  },
  {
    id: 3,
    name: 'रामपुर PHC',
    type: 'प्राथमिक स्वास्थ्य केंद्र',
    distance: '5 km',
    rating: 4.0,
    address: 'रामपुर, बिहार',
    phone: '1234567892',
    beds: '10',
  },
];

export default function DeliveryPlaceModal({ closeModal }: { closeModal: () => void }) {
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
          <h2 className="text-[22px] font-black text-[#690008] tracking-tight font-heading">प्रसव स्थान चुनें</h2>
          <button 
            onClick={closeModal}
            className="p-2.5 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors"
          >
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-4 scrollbar-hide space-y-4">
          {locations.map(loc => (
            <div key={loc.id} className="bg-white rounded-2xl p-5 border border-[#e0bfbc]/50 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-[#251817] text-[16px] font-heading">{loc.name}</h3>
                  <p className="text-sm text-[#484643]">{loc.type}</p>
                </div>
                <div className="bg-[#e8f5e9] text-[#2e7d32] px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                  <Star size={10} fill="#2e7d32" /> {loc.rating}
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <p className="text-sm text-[#484643] flex items-center gap-2">
                  <MapPin size={14} className="text-[#690008]" /> {loc.address}
                </p>
                <p className="text-sm text-[#484643] flex items-center gap-2">
                  <Navigation size={14} className="text-[#690008]" /> {loc.distance} दूर
                </p>
                <p className="text-sm text-[#484643] flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-[#690008] flex items-center justify-center text-[8px] font-bold text-[#690008]">B</span>
                  {loc.beds} बेड उपलब्ध
                </p>
              </div>

              <div className="flex gap-2.5">
                <a 
                  href={`tel:${loc.phone}`}
                  className="flex-1 bg-[#690008] text-white py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#8b1a1a] transition-colors block text-center"
                >
                  <Phone size={14} /> कॉल करें
                </a>
                <button 
                  className="flex-1 bg-white border-2 border-[#690008] text-[#690008] py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#f5dddb] transition-colors"
                >
                  <Navigation size={14} /> मार्ग देखें
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
