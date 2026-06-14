import { X, Phone, MessageCircle, Globe, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const ngoInfo = {
  name: 'समृद्धि सामाजिक संस्थान',
  address: 'फतेहपुर, बिहार, भारत',
  contact: '9876543210',
  email: 'info@samriddhi.org',
  services: [
    'मातृत्व स्वास्थ्य सेवाएं',
    'पोषण और आहार कार्यक्रम',
    'स्वास्थ्य शिक्षा और जागरूकता',
    'आपातकालीन सहायता',
  ],
};

export default function NgoMessageModal({ closeModal }: { closeModal: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeModal}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-[28px] overflow-hidden flex flex-col shadow-2xl mx-4 relative z-10 max-h-[90vh]"
      >
        <div className="bg-[#690008] p-6 text-white text-center">
          <button 
            onClick={closeModal}
            className="absolute top-5 right-5 p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-black mb-1 tracking-tight font-heading">{ngoInfo.name}</h2>
          <p className="text-white/80 text-sm">{ngoInfo.address}</p>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-black text-[#251817] text-[16px] mb-3 tracking-wide font-heading">हमारी सेवाएं</h3>
            <div className="space-y-2.5">
              {ngoInfo.services.map((service, i) => (
                <div key={i} className="flex items-center gap-3 bg-white rounded-xl p-3.5 border border-[#e0bfbc]/50">
                  <CheckCircle2 size={18} className="text-[#2e7d32] shrink-0" />
                  <span className="text-[#251817] font-medium text-sm">{service}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#e0bfbc]/50">
            <h3 className="font-black text-[#251817] text-[16px] mb-3 tracking-wide font-heading">संपर्क करें</h3>
            <div className="space-y-3">
              <a 
                href={`tel:${ngoInfo.contact}`}
                className="flex items-center gap-3 text-[#251817] hover:text-[#690008] transition-colors"
              >
                <div className="w-10 h-10 bg-[#f5dddb] rounded-xl flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-[#690008]" />
                </div>
                <span className="font-bold">{ngoInfo.contact}</span>
              </a>
              <div className="flex items-center gap-3 text-[#251817]">
                <div className="w-10 h-10 bg-[#f5dddb] rounded-xl flex items-center justify-center shrink-0">
                  <Globe size={18} className="text-[#690008]" />
                </div>
                <span className="font-bold">{ngoInfo.email}</span>
              </div>
            </div>
          </div>

          <a 
            href={`tel:${ngoInfo.contact}`}
            className="w-full bg-[#690008] hover:bg-[#8b1a1a] text-white font-black text-lg py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-[#690008]/20 transition-all block text-center"
          >
            <Phone size={22} /> अभी संपर्क करें
          </a>
        </div>
      </motion.div>
    </div>
  );
}
