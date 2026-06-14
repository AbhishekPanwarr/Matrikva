import { useState } from 'react';
import { Check, Globe } from 'lucide-react';
import BottomSheet from '../components/BottomSheet';
import { motion } from 'motion/react';

interface LanguageSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

const languages = [
  { id: 'hi', name: 'हिन्दी', native: 'हिन्दी', flag: '🇮🇳' },
  { id: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
  { id: 'bn', name: 'বাংলা', native: 'বাংলা', flag: '🇮🇳' },
  { id: 'te', name: 'తెలుగు', native: 'తెలుగు', flag: '🇮🇳' },
  { id: 'mr', name: 'मराठी', native: 'मराठी', flag: '🇮🇳' },
  { id: 'ta', name: 'தமிழ்', native: 'தமிழ்', flag: '🇮🇳' },
];

export default function LanguageSelector({ isOpen, onClose }: LanguageSelectorProps) {
  const [selected, setSelected] = useState('hi');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="भाषा चुनें">
      <div className="px-5 py-4 pb-8">
        {saved ? (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex flex-col items-center py-8">
            <div className="w-14 h-14 bg-[#216e39]/10 rounded-full flex items-center justify-center mb-3">
              <Check className="w-7 h-7 text-[#216e39]" />
            </div>
            <p className="font-bold text-[#251817]">भाषा बदली गई!</p>
          </motion.div>
        ) : (
          <>
            <div className="space-y-1 mb-6">
              {languages.map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setSelected(lang.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                    selected === lang.id 
                      ? 'bg-[#FDF3F3] border border-[#8B1C1C]/20' 
                      : 'hover:bg-[#FDFBF9]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{lang.flag}</span>
                    <div className="text-left">
                      <p className="font-bold text-[#251817]">{lang.native}</p>
                      <p className="text-xs text-[#605e5a] font-medium">{lang.name}</p>
                    </div>
                  </div>
                  {selected === lang.id && (
                    <div className="w-6 h-6 bg-[#8B1C1C] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <button 
              onClick={handleSave}
              className="w-full bg-[#8B1C1C] text-white py-3 rounded-2xl font-bold text-sm hover:bg-[#6B1414] transition-colors active:scale-95"
            >
              सहेजें
            </button>
          </>
        )}
      </div>
    </BottomSheet>
  );
}
