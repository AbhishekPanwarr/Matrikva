import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Hash, LogOut, Copy, Check, Settings, Shield, Bell, ChevronRight, Heart, BookOpen, Award } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { motion } from 'motion/react';
import EditProfile from '../modals/EditProfile';
import NotificationSettings from '../modals/NotificationSettings';
import LanguageSelector from '../modals/LanguageSelector';

export default function Profile() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const code = "ASHA-9942A";

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    // Clear any auth state (localStorage, etc.)
    localStorage.removeItem('asha_auth');
    localStorage.removeItem('asha_user');
    navigate('/login');
  };

  return (
    <MainLayout title="प्रोफ़ाइल" className="bg-[#FDFBF9]">
       <div className="px-4 py-6 space-y-6">
          {/* Profile Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-[#e0bfbc]/40 shadow-black/5 flex items-center gap-4"
          >
             <div className="relative">
                <div className="w-[72px] h-[72px] rounded-full bg-[#8B1C1C]/10 flex items-center justify-center overflow-hidden border-4 border-[#FDF3F3]">
                  <img src="/matrivka-suraksha-app-logo.jpeg" alt="Profile" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#216e39] w-4 h-4 rounded-full border-2 border-white"></div>
             </div>
             <div>
                <h2 className="text-xl font-bold text-[#251817]">सुनीता दीदी</h2>
                <div className="flex items-center gap-1 text-[#605e5a] text-xs mt-1 font-bold">
                   <Hash className="w-3 h-3" /> आशा कार्यकर्ता (ID: 489201)
                </div>
                <div className="flex items-center gap-1 text-[#605e5a] text-xs mt-1 font-bold">
                   <MapPin className="w-3 h-3" /> वार्ड 4, रामपुर ब्लॉक
                </div>
             </div>
          </motion.div>

          {/* Referral Code */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-[#8B1C1C] rounded-2xl p-5 text-white shadow-lg shadow-[#8B1C1C]/20 relative overflow-hidden"
          >
             <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
             <p className="text-white/80 text-sm font-bold mb-1">आपका रेफ़रल कोड</p>
             <div className="flex items-center justify-between">
                <span className="text-2xl font-black tracking-widest">{code}</span>
                <button 
                  onClick={handleCopy}
                  className="bg-white/20 p-2 rounded-xl hover:bg-white/30 transition-colors flex items-center gap-2"
                  aria-label="कोड कॉपी करें"
                >
                  {copied ? <Check className="w-5 h-5 text-green-300" /> : <Copy className="w-5 h-5" />}
                </button>
             </div>
             <p className="text-white/60 text-xs mt-2 font-bold">इस कोड को अन्य कार्यकर्ताओं के साथ साझा करें।</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center shadow-black/5">
              <div className="text-2xl font-black text-[#8B1C1C]">156</div>
              <div className="text-[10px] text-[#605e5a] font-bold mt-1">ANC विज़िट</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center shadow-black/5">
              <div className="text-2xl font-black text-[#8B1C1C]">24</div>
              <div className="text-[10px] text-[#605e5a] font-bold mt-1">HRP मामले</div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center shadow-black/5">
              <div className="text-2xl font-black text-[#8B1C1C]">98%</div>
              <div className="text-[10px] text-[#605e5a] font-bold mt-1">ANC कवरेज</div>
            </div>
          </div>

          {/* Options */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/40 overflow-hidden shadow-black/5">
             <ProfileOption icon={<User className="w-5 h-5" />} label="व्यक्तिगत जानकारी" onClick={() => setShowEditProfile(true)} />
             <div className="h-px bg-[#e0bfbc]/20 ml-14"></div>
             <ProfileOption icon={<Bell className="w-5 h-5" />} label="सूचनाएं (Notifications)" onClick={() => setShowNotifications(true)} />
             <div className="h-px bg-[#e0bfbc]/20 ml-14"></div>
             <ProfileOption icon={<Shield className="w-5 h-5" />} label="सुरक्षा और पिन" onClick={() => navigate('/forgot-pin')} />
             <div className="h-px bg-[#e0bfbc]/20 ml-14"></div>
             <ProfileOption icon={<Settings className="w-5 h-5" />} label="भाषा और सेटिंग्स" onClick={() => setShowLanguage(true)} />
          </div>

          <button 
             onClick={handleLogout}
             className="w-full flex items-center justify-center gap-2 bg-[#8B1C1C]/10 text-[#8B1C1C] font-bold py-4 rounded-2xl border border-[#8B1C1C]/20 hover:bg-[#8B1C1C]/20 transition-colors active:scale-95"
          >
             <LogOut className="w-5 h-5" /> लॉग आउट करें
          </button>
       </div>

       {/* Modals */}
       <EditProfile isOpen={showEditProfile} onClose={() => setShowEditProfile(false)} />
       <NotificationSettings isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
       <LanguageSelector isOpen={showLanguage} onClose={() => setShowLanguage(false)} />
    </MainLayout>
  );
}

function ProfileOption({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 hover:bg-[#FDFBF9] transition-colors text-left active:scale-[0.98]"
    >
       <div className="flex items-center gap-3 text-[#251817] font-bold">
          <div className="text-[#8B1C1C]/50">{icon}</div>
          {label}
       </div>
       <ChevronRight className="w-4 h-4 text-[#e0bfbc]" />
    </button>
  );
}
