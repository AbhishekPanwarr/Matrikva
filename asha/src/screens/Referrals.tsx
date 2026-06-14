import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layouts';

import { ArrowRight, Phone, MapPin, Calendar, AlertTriangle, ChevronRight, Plus, Filter, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BottomSheet from '../components/BottomSheet';

interface Referral {
  id: string;
  name: string;
  mtrId: string;
  gestation: string;
  reason: string;
  status: 'pending' | 'accepted' | 'in_transit' | 'completed' | 'escalated';
  fromFacility: string;
  toFacility: string;
  date: string;
  phone: string;
  timeline: { date: string; event: string; status: 'completed' | 'pending' }[];
}

const mockReferrals: Referral[] = [
  { id: '1', name: 'रीना देवी', mtrId: 'MTR-2026-042', gestation: '28 सप्ताह', reason: 'गंभीर एनीमिया (Hb 7.2)', status: 'in_transit', fromFacility: 'SC Rampur', toFacility: 'CHC Kalyanpur', date: '14 जून', phone: '9876543210', timeline: [
    { date: '14 जून 10:30 AM', event: 'रेफ़रल बनाया', status: 'completed' },
    { date: '14 जून 11:00 AM', event: 'CHC Kalyanpur ने स्वीकार किया', status: 'completed' },
    { date: '14 जून 2:00 PM', event: 'परिवहन में', status: 'pending' },
  ]},
  { id: '2', name: 'सुनीता देवी', mtrId: 'MTR-2026-088', gestation: '32 सप्ताह', reason: 'उच्च रक्तचाप (150/95)', status: 'accepted', fromFacility: 'SC Rampur', toFacility: 'DH Lucknow', date: '13 जून', phone: '9876543211', timeline: [
    { date: '13 जून 9:00 AM', event: 'रेफ़रल बनाया', status: 'completed' },
    { date: '13 जून 10:30 AM', event: 'DH Lucknow ने स्वीकार किया', status: 'completed' },
  ]},
  { id: '3', name: 'मीना कुमारी', mtrId: 'MTR-2026-092', gestation: '34 सप्ताह', reason: 'प्री-एक्लम्पसिया', status: 'escalated', fromFacility: 'CHC Kalyanpur', toFacility: 'DH Lucknow', date: '12 जून', phone: '9876543212', timeline: [
    { date: '12 जून 8:00 AM', event: 'रेफ़रल बनाया', status: 'completed' },
    { date: '12 जून 10:00 AM', event: 'एस्केलेटेड - 48h बिना कार्रवाई', status: 'completed' },
  ]},
  { id: '4', name: 'कविता शर्मा', mtrId: 'MTR-2026-145', gestation: '8 सप्ताह', reason: 'मधुमेह स्क्रीनिंग', status: 'completed', fromFacility: 'SC Rampur', toFacility: 'CHC Kalyanpur', date: '10 जून', phone: '9876543213', timeline: [
    { date: '10 जून 9:00 AM', event: 'रेफ़रल बनाया', status: 'completed' },
    { date: '10 जून 11:00 AM', event: 'CHC Kalyanpur ने स्वीकार किया', status: 'completed' },
    { date: '10 जून 3:00 PM', event: 'स्क्रीनिंग पूर्ण', status: 'completed' },
  ]},
];

const filters = ['सभी', 'लंबित', 'परिवहन में', 'पूर्ण', 'एस्केलेटेड'];

export default function Referrals() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('सभी');
  const [selectedReferral, setSelectedReferral] = useState<Referral | null>(null);
  const [showEscalateConfirm, setShowEscalateConfirm] = useState<string | null>(null);
  const [escalatedToast, setEscalatedToast] = useState(false);

  const filtered = useMemo(() => {
    if (activeFilter === 'सभी') return mockReferrals;
    return mockReferrals.filter(r => {
      if (activeFilter === 'लंबित') return r.status === 'pending';
      if (activeFilter === 'परिवहन में') return r.status === 'in_transit';
      if (activeFilter === 'पूर्ण') return r.status === 'completed';
      if (activeFilter === 'एस्केलेटेड') return r.status === 'escalated';
      return true;
    });
  }, [activeFilter]);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleEscalate = (id: string) => {
    setShowEscalateConfirm(id);
  };

  const confirmEscalate = () => {
    setShowEscalateConfirm(null);
    setEscalatedToast(true);
    setTimeout(() => setEscalatedToast(false), 3000);
  };

  return (
    <MainLayout 
      title="रेफ़रल ट्रैकिंग" 
      className="bg-[#FDFBF9]"
      rightAction={<button className="p-2 rounded-full hover:bg-[#8B1C1C]/10"><Filter className="w-5 h-5 text-[#251817]" /></button>}
    >
      <div className="px-4 py-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white rounded-xl p-3 border border-[#e0bfbc]/40 text-center">
            <div className="text-xl font-black text-[#8B1C1C]">12</div>
            <div className="text-[10px] text-[#605e5a] font-bold">सक्रिय</div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#e0bfbc]/40 text-center">
            <div className="text-xl font-black text-[#8B1C1C]">3</div>
            <div className="text-[10px] text-[#605e5a] font-bold">लंबित</div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#e0bfbc]/40 text-center">
            <div className="text-xl font-black text-[#8B1C1C]">8</div>
            <div className="text-[10px] text-[#605e5a] font-bold">पूर्ण</div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-[#e0bfbc]/40 text-center">
            <div className="text-xl font-black text-[#8B1C1C]">1</div>
            <div className="text-[10px] text-[#605e5a] font-bold">एस्केलेटेड</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-2">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap border transition-all active:scale-95",
                activeFilter === f
                  ? "bg-[#8B1C1C] text-white border-[#8B1C1C]"
                  : "bg-white text-[#251817] border-[#e0bfbc]/50"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Referral List */}
        <div className="space-y-3 pb-6">
          {filtered.map((referral, i) => (
            <motion.div
              key={referral.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              onClick={() => setSelectedReferral(referral)}
              className={cn(
                "bg-white rounded-2xl p-4 border shadow-sm cursor-pointer active:scale-[0.98] transition-transform",
                referral.status === 'escalated' ? "border-[#8B1C1C]/30" : "border-[#e0bfbc]/40"
              )}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-[#251817]">{referral.name}</h3>
                  <p className="text-xs text-[#605e5a] mt-0.5">{referral.mtrId} • {referral.gestation}</p>
                </div>
                <StatusBadge status={referral.status === 'completed' ? 'success' : referral.status === 'escalated' ? 'danger' : referral.status === 'in_transit' ? 'warning' : 'monitoring'} text={getStatusText(referral.status)} />
              </div>
              
              <div className="bg-[#FDFBF9] rounded-xl p-3 mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className={cn("w-4 h-4", referral.status === 'escalated' ? "text-[#8B1C1C]" : "text-[#8B1C1C]")} />
                  <span className="text-sm font-bold text-[#251817]">{referral.reason}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#605e5a]">
                  <MapPin className="w-3 h-3" />
                  <span>{referral.fromFacility}</span>
                  <ArrowRight className="w-3 h-3 mx-1" />
                  <span>{referral.toFacility}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-[#605e5a]">
                  <Calendar className="w-3 h-3" />
                  <span>{referral.date}</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    className="p-2 rounded-full bg-[#8B1C1C]/10 text-[#8B1C1C] hover:bg-[#8B1C1C]/20 active:scale-95 transition-colors"
                    onClick={(e) => { e.stopPropagation(); handleCall(referral.phone); }}
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-full bg-[#8B1C1C]/10 text-[#8B1C1C] hover:bg-[#8B1C1C]/20 active:scale-95 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Referral Detail Bottom Sheet */}
      <BottomSheet isOpen={!!selectedReferral} onClose={() => setSelectedReferral(null)} title={selectedReferral?.name || ''}>
        {selectedReferral && (
          <div className="px-5 py-4 pb-8">
            <div className="flex items-center gap-2 mb-4">
              <StatusBadge status={selectedReferral.status === 'completed' ? 'success' : selectedReferral.status === 'escalated' ? 'danger' : selectedReferral.status === 'in_transit' ? 'warning' : 'monitoring'} text={getStatusText(selectedReferral.status)} />
            </div>
            
            <div className="bg-[#FDFBF9] rounded-2xl p-4 mb-4 border border-[#e0bfbc]/30">
              <p className="text-sm font-bold text-[#251817] mb-2">{selectedReferral.reason}</p>
              <div className="flex items-center gap-2 text-xs text-[#605e5a]">
                <MapPin className="w-3 h-3" />
                <span>{selectedReferral.fromFacility}</span>
                <ArrowRight className="w-3 h-3" />
                <span>{selectedReferral.toFacility}</span>
              </div>
            </div>

            <h4 className="font-bold text-[#251817] text-sm mb-3">टाइमलाइन</h4>
            <div className="space-y-3 mb-6">
              {selectedReferral.timeline.map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                    t.status === 'completed' ? "bg-[#216e39]" : "bg-[#C9A227]"
                  )} />
                  <div>
                    <p className="text-xs text-[#605e5a] font-medium">{t.date}</p>
                    <p className="text-sm font-bold text-[#251817]">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => handleCall(selectedReferral.phone)}
                className="flex-1 bg-[#8B1C1C] text-white py-3 rounded-2xl font-bold text-sm hover:bg-[#6B1414] transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> कॉल करें
              </button>
              {selectedReferral.status !== 'escalated' && selectedReferral.status !== 'completed' && (
                <button 
                  onClick={() => handleEscalate(selectedReferral.id)}
                  className="flex-1 bg-[#8B1C1C]/10 text-[#8B1C1C] py-3 rounded-2xl font-bold text-sm border border-[#8B1C1C]/20 hover:bg-[#8B1C1C]/20 transition-colors active:scale-95"
                >
                  एस्केलेट करें
                </button>
              )}
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Escalate Confirmation */}
      <BottomSheet isOpen={!!showEscalateConfirm} onClose={() => setShowEscalateConfirm(null)} title="एस्केलेट करें">
        <div className="px-5 py-4 pb-8">
          <div className="flex items-start gap-3 mb-4 bg-[#FDF3F3] rounded-2xl p-4 border border-[#8B1C1C]/20">
            <Info className="w-5 h-5 text-[#8B1C1C] flex-shrink-0 mt-0.5" />
            <p className="text-sm font-bold text-[#251817]">
              क्या आप वाकई इस रेफ़रल को उच्च स्तर पर एस्केलेट करना चाहते हैं? यह आपके सुपरवाइजर और CHC को सूचित करेगा।
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowEscalateConfirm(null)}
              className="flex-1 bg-[#e0bfbc]/20 text-[#251817] py-3 rounded-2xl font-bold text-sm hover:bg-[#e0bfbc]/30 transition-colors active:scale-95"
            >
              रद्द करें
            </button>
            <button 
              onClick={confirmEscalate}
              className="flex-1 bg-[#8B1C1C] text-white py-3 rounded-2xl font-bold text-sm hover:bg-[#6B1414] transition-colors active:scale-95"
            >
              हाँ, एस्केलेट करें
            </button>
          </div>
        </div>
      </BottomSheet>

      {/* Escalated Toast */}
      <AnimatePresence>
        {escalatedToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 bg-[#251817] text-white px-4 py-3 rounded-2xl shadow-lg z-50 flex items-center gap-3 font-bold text-sm"
          >
            <AlertTriangle className="w-5 h-5 text-[#C9A227]" />
            <span>रेफ़रल सफलतापूर्वक एस्केलेट किया गया!</span>
            <button onClick={() => setEscalatedToast(false)} className="ml-auto p-1">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}

function StatusBadge({ status, text }: { status: string, text: string }) {
  const styles: Record<string, string> = {
    monitoring: 'text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20',
    warning: 'text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20',
    danger: 'text-white bg-[#8B1C1C] border-[#8B1C1C]',
    success: 'text-[#216e39] bg-[#F0F7F2] border-[#216e39]/20',
  };
  
  const dots: Record<string, string> = {
    monitoring: 'bg-[#C9A227]',
    warning: 'bg-[#C9A227]',
    danger: 'bg-white',
    success: 'bg-[#216e39]',
  };

  return (
    <span className={cn("px-2 py-1 rounded-full text-[10px] font-bold border flex items-center gap-1", styles[status])}>
      <span className={cn("w-1.5 h-1.5 rounded-full", dots[status])}></span>
      {text}
    </span>
  );
}

function getStatusText(status: string) {
  const map: Record<string, string> = {
    pending: 'लंबित',
    accepted: 'स्वीकृत',
    in_transit: 'परिवहन में',
    completed: 'पूर्ण',
    escalated: 'एस्केलेटेड'
  };
  return map[status] || status;
}

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}
