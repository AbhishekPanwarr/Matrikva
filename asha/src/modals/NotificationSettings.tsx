import { useState } from 'react';
import { Bell, BellOff, MessageSquare, Phone, AlertTriangle, Volume2, Check } from 'lucide-react';
import BottomSheet from '../components/BottomSheet';
import { motion } from 'motion/react';

interface NotificationSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SettingItem {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  defaultValue: boolean;
}

const settings: SettingItem[] = [
  { id: 'anc_reminders', label: 'ANC याद दिलाने वाली सूचनाएं', description: 'गर्भावस्था जाँच की तारीख याद दिलाएं', icon: <Bell className="w-5 h-5" />, defaultValue: true },
  { id: 'risk_alerts', label: 'HRP अलर्ट', description: 'हाई रिस्क मामलों की तत्काल सूचना', icon: <AlertTriangle className="w-5 h-5" />, defaultValue: true },
  { id: 'delivery_alerts', label: 'प्रसव अलर्ट', description: 'अपेक्षित प्रसव की सूचना', icon: <Bell className="w-5 h-5" />, defaultValue: true },
  { id: 'sms_notifications', label: 'SMS सूचनाएं', description: 'मरीज़ों को SMS भेजें', icon: <MessageSquare className="w-5 h-5" />, defaultValue: false },
  { id: 'voice_calls', label: 'आवाज़ कॉल', description: 'स्वचालित आवाज़ कॉल अलर्ट', icon: <Phone className="w-5 h-5" />, defaultValue: false },
  { id: 'sound', label: 'ध्वनि अलर्ट', description: 'सूचना आने पर ध्वनि बजाएं', icon: <Volume2 className="w-5 h-5" />, defaultValue: true },
];

export default function NotificationSettings({ isOpen, onClose }: NotificationSettingsProps) {
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(settings.map(s => [s.id, s.defaultValue]))
  );
  const [saved, setSaved] = useState(false);

  const toggle = (id: string) => {
    setToggles(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="सूचना सेटिंग्स">
      <div className="px-5 py-4 pb-8">
        {saved ? (
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="flex flex-col items-center py-8">
            <div className="w-14 h-14 bg-[#216e39]/10 rounded-full flex items-center justify-center mb-3">
              <Check className="w-7 h-7 text-[#216e39]" />
            </div>
            <p className="font-bold text-[#251817]">सेटिंग्स सहेजी गई!</p>
          </motion.div>
        ) : (
          <>
            <div className="space-y-1 mb-6">
              {settings.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-[#FDFBF9] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="text-[#8B1C1C]/50">{s.icon}</div>
                    <div>
                      <p className="font-bold text-[#251817] text-sm">{s.label}</p>
                      <p className="text-xs text-[#605e5a] font-medium">{s.description}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => toggle(s.id)}
                    className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${toggles[s.id] ? 'bg-[#8B1C1C]' : 'bg-[#e0bfbc]/50'}`}
                  >
                    <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${toggles[s.id] ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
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
