import { useState } from 'react';
import { X, Phone, MapPin, Search, Droplet, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const donors = [
  { id: 1, name: 'प्रिया शर्मा', blood: 'A+', location: 'फतेहपुर, 2 km', phone: '9876543211' },
  { id: 2, name: 'रिया वर्मा', blood: 'A+', location: 'रामपुर, 5 km', phone: '9876543212' },
  { id: 3, name: 'सीमा यादव', blood: 'A+', location: 'किशनगंज, 8 km', phone: '9876543213' },
];

export default function BloodDonorModal({ closeModal }: { closeModal: () => void }) {
  const [bloodGroup, setBloodGroup] = useState('A+');
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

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
          <h2 className="text-[22px] font-black text-[#690008] tracking-tight font-heading">रक्तदाता खोजें</h2>
          <button 
            onClick={closeModal}
            className="p-2.5 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors"
          >
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-4 scrollbar-hide">
          {/* Blood Group Selector */}
          <div className="mb-6">
            <p className="text-sm font-bold text-[#484643] mb-3 tracking-wide font-heading">रक्त समूह चुनें</p>
            <div className="grid grid-cols-4 gap-2">
              {bloodGroups.map(bg => (
                <button
                  key={bg}
                  onClick={() => setBloodGroup(bg)}
                  className={`py-2.5 rounded-xl font-bold text-sm transition-all ${
                    bloodGroup === bg 
                      ? 'bg-[#690008] text-white shadow-md' 
                      : 'bg-white border-2 border-[#e0bfbc] text-[#484643] hover:bg-[#f5dddb]'
                  }`}
                >
                  {bg}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div className="bg-white rounded-xl p-3 flex items-center gap-3 border border-[#e0bfbc]/50 mb-6">
            <Search size={18} className="text-[#484643] shrink-0" />
            <input 
              type="text" 
              placeholder="नाम या स्थान खोजें..."
              className="flex-1 bg-transparent outline-none text-[#251817] font-medium placeholder-[#484643]/50"
            />
          </div>

          {/* Donors List */}
          <div className="space-y-3">
            {donors.map(donor => (
              <div key={donor.id} className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 bg-[#ffdad6]/50 rounded-2xl flex items-center justify-center shrink-0">
                  <Droplet size={24} className="text-[#ba1a1a]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-[#251817] text-[15px] font-heading truncate">{donor.name}</h3>
                    <span className="bg-[#e8f5e9] text-[#2e7d32] px-2.5 py-1 rounded-lg text-xs font-bold">{donor.blood}</span>
                  </div>
                  <p className="text-[#484643] text-sm flex items-center gap-1">
                    <MapPin size={12} /> {donor.location}
                  </p>
                </div>
                <a 
                  href={`tel:${donor.phone}`}
                  className="w-11 h-11 bg-[#690008] rounded-xl flex items-center justify-center shrink-0 hover:bg-[#8b1a1a] transition-colors"
                >
                  <Phone size={18} className="text-white" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
