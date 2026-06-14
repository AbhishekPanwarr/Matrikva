import { X, Phone, Clock, Shield, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function AmbulanceModal({ closeModal }: { closeModal: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={closeModal}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-[28px] overflow-hidden flex flex-col shadow-2xl mx-4 relative z-10"
      >
        <div className="bg-[#690008] p-6 text-white text-center">
          <button 
            onClick={closeModal}
            className="absolute top-5 right-5 p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={24} className="text-white" />
          </button>
          <div className="w-20 h-20 bg-[#ba1a1a] rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Phone size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-black mb-1 tracking-tight font-heading">एम्बुलेंस बुलाएं</h2>
          <p className="text-white/80 text-sm">तुरंत सहायता प्राप्त करें</p>
        </div>

        <div className="p-6 space-y-5">
          <a 
            href="tel:108"
            className="w-full bg-[#ba1a1a] hover:bg-[#93000a] text-white font-black text-xl py-5 rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-[#ba1a1a]/30 transition-all block text-center"
          >
            <Phone size={26} /> 108 पर कॉल करें
          </a>
          
          <div className="bg-white rounded-2xl p-5 border border-[#e0bfbc]/50 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#ffdad6]/50 rounded-xl flex items-center justify-center shrink-0">
                <Clock size={20} className="text-[#ba1a1a]" />
              </div>
              <div>
                <p className="font-bold text-[#251817] font-heading">प्रतिक्रिया समय</p>
                <p className="text-[#484643] text-sm">10-15 मिनट में पहुंच जाएगी</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#ffdad6]/50 rounded-xl flex items-center justify-center shrink-0">
                <Shield size={20} className="text-[#ba1a1a]" />
              </div>
              <div>
                <p className="font-bold text-[#251817] font-heading">मुफ्त सेवा</p>
                <p className="text-[#484643] text-sm">प्रसव और आपात स्थिति के लिए मुफ्त एम्बुलेंस</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#ffdad6]/50 rounded-xl flex items-center justify-center shrink-0">
                <Heart size={20} className="text-[#ba1a1a]" />
              </div>
              <div>
                <p className="font-bold text-[#251817] font-heading">24/7 उपलब्ध</p>
                <p className="text-[#484643] text-sm">हर समय सेवा उपलब्ध है</p>
              </div>
            </div>
          </div>

          <button 
            onClick={closeModal}
            className="w-full bg-white border-2 border-[#e0bfbc] text-[#484643] font-bold py-3.5 rounded-2xl hover:bg-[#f5f0eb] transition-colors"
          >
            बंद करें
          </button>
        </div>
      </motion.div>
    </div>
  );
}
