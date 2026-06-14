import { useState } from 'react';
import { User, Phone, MapPin, Hash, Camera, Check } from 'lucide-react';
import { Button } from '../components/UI';
import BottomSheet from '../components/BottomSheet';
import { motion } from 'motion/react';

interface EditProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EditProfile({ isOpen, onClose }: EditProfileProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="व्यक्तिगत जानकारी संपादित करें">
      <div className="px-5 py-4 pb-8 space-y-4">
        {saved ? (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex flex-col items-center py-8">
            <div className="w-14 h-14 bg-[#216e39]/10 rounded-full flex items-center justify-center mb-3">
              <Check className="w-7 h-7 text-[#216e39]" />
            </div>
            <p className="font-bold text-[#251817]">सहेजा गया!</p>
          </motion.div>
        ) : (
          <>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-[#8B1C1C]/10 flex items-center justify-center overflow-hidden border-2 border-[#8B1C1C]/20">
                  <img src="/matrivka-suraksha-app-logo.jpeg" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#8B1C1C] rounded-full flex items-center justify-center text-white shadow-md">
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
              <div>
                <p className="text-sm font-bold text-[#251817]">प्रोफ़ाइल फोटो</p>
                <p className="text-xs text-[#605e5a] font-medium">फोटो बदलें या अपलोड करें</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">पूरा नाम</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                <input type="text" defaultValue="सुनीता दीदी" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-bold text-[#251817] bg-white" />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">मोबाइल नंबर</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                <input type="tel" defaultValue="+91 98765 43210" readOnly className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 font-bold text-[#251817] bg-[#FDFBF9]" />
              </div>
              <p className="text-xs text-[#605e5a] mt-1 font-medium">मोबाइल नंबर बदला नहीं जा सकता।</p>
            </div>

            <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">ASHA ID</label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                <input type="text" defaultValue="489201" readOnly className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 font-bold text-[#251817] bg-[#FDFBF9]" />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">कार्य क्षेत्र</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                <input type="text" defaultValue="वार्ड 4, रामपुर ब्लॉक, लखनऊ" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-bold text-[#251817] bg-white" />
              </div>
            </div>

            <Button fullWidth onClick={handleSave} className="mt-4 rounded-2xl">
              <Check className="w-4 h-4 mr-1" /> सहेजें
            </Button>
          </>
        )}
      </div>
    </BottomSheet>
  );
}
