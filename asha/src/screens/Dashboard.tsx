import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Flame, Calendar, Plus, Phone, PlayCircle, Lightbulb, Bell, ArrowUpRight, AlertTriangle, Stethoscope, Heart, MessageSquare } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { motion, AnimatePresence } from 'motion/react';
import NewPatientSheet from '../modals/NewPatient';

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPatient, setShowNewPatient] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate('/patients');
    }
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleMessage = (phone: string) => {
    window.location.href = `sms:${phone}`;
  };

  return (
    <MainLayout className="bg-[#FDFBF9]" transparentHeader>
      {/* App Header - Red */}
      <div className="bg-[#8B1C1C] px-4 py-4 text-white flex items-center justify-between sticky top-0 z-20 rounded-b-3xl shadow-lg shadow-[#8B1C1C]/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 border border-white/30 flex items-center justify-center overflow-hidden">
            <img src="/matrivka-suraksha-app-logo.jpeg" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-xl font-bold">नमस्ते, सुनीता दीदी 👋</h1>
            <p className="text-xs text-white/70 font-medium">ASHA - वार्ड 4, रामपुर</p>
          </div>
        </div>
        <button 
          onClick={() => navigate('/alerts')}
          className="relative p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <Bell className="w-5 h-5" />
          <div className="absolute top-1 right-1 w-2 h-2 bg-[#C9A227] rounded-full border border-[#8B1C1C]"></div>
        </button>
      </div>

      <div className="px-4 py-4 space-y-6">
        {/* Search */}
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#605e5a] w-5 h-5" />
            <input 
              type="text" 
              placeholder="मैटरनिटी आईडी या नाम से खोजें" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full bg-white border border-[#e0bfbc]/40 rounded-2xl pl-12 pr-4 py-3.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 text-[#251817] font-medium"
            />
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-3"
        >
          <StatCard number="24" label="सक्रिय गर्भावस्थाएं" icon={<Heart className="w-4 h-4" />} borderColor="border-[#8B1C1C]" onClick={() => navigate('/patients')} />
          <StatCard number="5" label="ANC आज बाकी" icon={<Stethoscope className="w-4 h-4" />} borderColor="border-[#C9A227]" onClick={() => navigate('/patients')} />
          <StatCard number="3" label="हाई रिस्क (HRP)" icon={<AlertTriangle className="w-4 h-4" />} hasBadge borderColor="border-[#8B1C1C]" onClick={() => navigate('/alerts')} />
          <StatCard number="8" label="प्रसव इस माह" icon={<Calendar className="w-4 h-4" />} borderColor="border-[#216e39]" onClick={() => navigate('/patients')} />
        </motion.div>

        {/* Urgent Tasks */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold flex items-center gap-2 text-[#251817]">
              आज के ज़रूरी काम <Flame className="w-5 h-5 text-[#8B1C1C] fill-[#8B1C1C]" />
            </h2>
            <button onClick={() => navigate('/patients')} className="text-sm text-[#8B1C1C] font-bold flex items-center gap-1">
              सभी देखें <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-4 snap-x no-scrollbar -mx-4 px-4">
            <TaskCard 
              name="राधा शर्मा" 
              badge="ANC #2 मिस्ड" 
              address="वार्ड 4, गली नंबर 2"
              phone="9876543210"
              urgent
              onClick={() => navigate('/patient/1')}
              onCall={() => handleCall('9876543210')}
              onMessage={() => handleMessage('9876543210')}
            />
            <TaskCard 
              name="मीना देवी" 
              badge="गंभीर एनीमिया" 
              badgeColor="text-[#8B1C1C] bg-[#8B1C1C]/10 border-[#8B1C1C]/20"
              icon={<AlertTriangle className="w-3 h-3 mr-1" />}
              phone="9876543211"
              urgent
              onClick={() => navigate('/patient/2')}
              onCall={() => handleCall('9876543211')}
              onMessage={() => handleMessage('9876543211')}
            />
          </div>
        </motion.div>

        {/* Learn & Grow */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#FDF3F3] rounded-2xl p-5 border border-[#e0bfbc]/30 shadow-sm"
        >
          <div className="flex items-center gap-2 text-[#8B1C1C] mb-3">
            <Lightbulb className="w-5 h-5" />
            <h3 className="font-bold text-lg">सीखें और बढ़ें</h3>
          </div>
          <p className="text-[#251817] leading-relaxed mb-4 font-medium">
            <span className="font-bold">खून की कमी (एनीमिया) कैसे पहचानें</span> — पीली त्वचा, चक्कर, साँस फूलना। Hb जाँच ज़रूर कराएं।
          </p>
          <button 
            onClick={() => navigate('/training')}
            className="bg-[#8B1C1C] text-white px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold hover:bg-[#6B1414] transition-colors shadow-md shadow-[#8B1C1C]/20"
          >
            <PlayCircle className="w-4 h-4" /> वीडियो देखें
          </button>
        </motion.div>

        {/* Upcoming Deliveries Banner */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-[#FDF3F3] border border-[#e0bfbc]/30 rounded-2xl p-4 flex items-center gap-4 shadow-sm"
        >
           <div className="w-12 h-12 bg-white rounded-xl shadow-sm text-[#8B1C1C] flex items-center justify-center flex-shrink-0">
             <Calendar className="w-6 h-6" />
           </div>
           <div className="flex-1">
             <p className="text-[#251817] font-bold">अगले 7 दिनों में 3 प्रसव अपेक्षित</p>
             <button onClick={() => navigate('/patients')} className="text-[#8B1C1C] font-bold text-sm mt-1 hover:underline">सूची देखें</button>
           </div>
           <ArrowUpRight className="w-5 h-5 text-[#8B1C1C]" />
        </motion.div>
      </div>
      
      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-20 right-4 w-14 h-14 bg-[#8B1C1C] rounded-full shadow-xl shadow-[#8B1C1C]/30 flex items-center justify-center text-white hover:bg-[#6B1414] transition-colors z-40 pulse-glow"
        onClick={() => setShowNewPatient(true)}
        aria-label="नई गर्भवती महिला जोड़ें"
      >
        <Plus className="w-8 h-8" />
      </motion.button>

      {/* New Patient Bottom Sheet */}
      <NewPatientSheet isOpen={showNewPatient} onClose={() => setShowNewPatient(false)} />
    </MainLayout>
  );
}

function StatCard({ number, label, icon, borderColor = "border-transparent", hasBadge, onClick }: { number: string, label: string, icon: React.ReactNode, borderColor?: string, hasBadge?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`bg-white p-4 rounded-2xl shadow-sm border-l-4 ${borderColor} shadow-black/5 text-left transition-transform active:scale-95 hover:shadow-md`}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[#8B1C1C]/30">{icon}</span>
        <span className="text-3xl font-black text-[#251817]">{number}</span>
        {hasBadge && <div className="w-2.5 h-2.5 bg-[#8B1C1C] rounded-full mt-1 animate-pulse"></div>}
      </div>
      <p className="text-sm text-[#605e5a] font-bold leading-tight">{label}</p>
    </button>
  );
}

function TaskCard({ name, badge, address, badgeColor = "text-[#8B1C1C] bg-[#8B1C1C]/10 border-[#8B1C1C]/20", icon, urgent, onClick, onCall, onMessage }: { 
  name: string, badge: string, address?: string, badgeColor?: string, icon?: React.ReactNode, urgent?: boolean, 
  onClick?: () => void, onCall?: () => void, onMessage?: () => void 
}) {
  return (
    <div 
      className={`min-w-[260px] bg-white border rounded-2xl p-4 shadow-sm snap-center ${urgent ? 'border-[#8B1C1C]/30' : 'border-[#e0bfbc]/30'}`}
    >
      <div className="flex justify-between items-start mb-3 cursor-pointer" onClick={onClick}>
        <h3 className="font-bold text-lg text-[#251817]">{name}</h3>
        <span className={`px-2 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase border flex items-center ${badgeColor}`}>
          {icon}{badge}
        </span>
      </div>
      {address && (
        <p className="text-[#605e5a] text-sm flex items-center gap-1.5 mb-4 font-medium">
          <MapPinIcon className="w-3.5 h-3.5" /> {address}
        </p>
      )}
      <div className="flex gap-2">
        <button 
          onClick={(e) => { e.stopPropagation(); onCall?.(); }}
          className="flex-1 bg-[#8B1C1C] text-white py-2.5 rounded-xl flex items-center justify-center gap-2 font-bold hover:bg-[#6B1414] transition-colors shadow-md shadow-[#8B1C1C]/20"
        >
          <Phone className="w-4 h-4" /> कॉल करें
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onMessage?.(); }}
          className="w-10 h-10 bg-[#FDF3F3] rounded-xl flex items-center justify-center text-[#8B1C1C] border border-[#8B1C1C]/20 hover:bg-[#FCE8E8] transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Simple MapPin customized
function MapPinIcon({className}: {className?:string}) {
  return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
}
