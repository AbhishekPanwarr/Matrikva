import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Clock, AlertTriangle, ArrowUpRight, Phone, ChevronRight, Stethoscope, Info, X } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { Button } from '../components/UI';
import { motion, AnimatePresence } from 'motion/react';
import BottomSheet from '../components/BottomSheet';

interface AlertCase {
  id: string;
  name: string;
  mtrId: string;
  weeks: string;
  issue: string;
  status: 'escalated' | 'action_needed';
  level: 'high' | 'medium';
  phone: string;
  lastChecked: string;
  actions: string[];
}

const alertCases: AlertCase[] = [
  { id: '1', name: 'सुनीता देवी', mtrId: 'MTR-2026-088', weeks: '32 Weeks', issue: 'गंभीर एनीमिया (Hb < 7.0 g/dL) - तत्काल रक्त आधान की आवश्यकता हो सकती है।', status: 'action_needed', level: 'high', phone: '9876543211', lastChecked: '2 घंटे पहले', actions: ['रक्त आधान की व्यवस्था करें', 'Hb जाँच तुरंत कराएं', 'Dr. Sharma से संपर्क करें'] },
  { id: '2', name: 'रेखा पांडेय', mtrId: 'MTR-2026-114', weeks: '28 Weeks', issue: 'उच्च रक्तचाप (BP 150/95) - लगातार निगरानी की आवश्यकता।', status: 'action_needed', level: 'medium', phone: '9876543215', lastChecked: '5 घंटे पहले', actions: ['BP जाँच हर 4 घंटे में', 'नमक कम करें', 'Dr. Sharma को सूचित करें'] },
];

const escalatedCases: AlertCase[] = [
  { id: '3', name: 'मीना कुमारी', mtrId: 'MTR-2026-092', weeks: '34 Weeks', issue: 'तीव्र प्री-एक्लम्पसिया (Severe Pre-eclampsia) के लक्षण', status: 'escalated', level: 'high', phone: '9876543212', lastChecked: '52 घंटे पहले', actions: ['DH Lucknow रेफ़र किया गया', 'सुपरवाइजर को सूचित', '108 एम्बुलेंस बुक की गई'] },
];

export default function Alerts() {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState<AlertCase | null>(null);
  const [showEscalateConfirm, setShowEscalateConfirm] = useState(false);
  const [escalatedToast, setEscalatedToast] = useState(false);
  const [showActionInfo, setShowActionInfo] = useState(false);

  const handleEscalate = () => {
    setShowEscalateConfirm(false);
    setEscalatedToast(true);
    setTimeout(() => setEscalatedToast(false), 3000);
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <MainLayout title="अलर्ट (HRP केसेस)" className="bg-[#FDFBF9]">
      <div className="px-4 py-6 space-y-8">
        
        {/* Escalated to Level 2 (Missed > 48h) */}
        <div>
           <h2 className="text-[#8B1C1C] font-bold text-[15px] flex items-center gap-1.5 mb-3 px-1">
             <AlertTriangle className="w-5 h-5 flex-shrink-0 text-[#8B1C1C]" />
             48 घंटे से अधिक लंबित (Level 2 एस्केलेटेड)
           </h2>
           <p className="text-xs text-[#605e5a] mb-4 px-1 font-bold">ये मामले आपके स्तर से छूट गए हैं और उच्चाधिकारियों को भेज दिए गए हैं।</p>
            
           {escalatedCases.map((alert) => (
             <div key={alert.id} className="bg-white border-l-4 border-[#8B1C1C] rounded-2xl p-4 shadow-sm opacity-90 relative overflow-hidden shadow-black/5 mb-4">
                <div className="absolute top-0 right-0 bg-[#8B1C1C]/10 text-[#8B1C1C] text-[10px] font-bold px-2 py-1 rounded-bl-lg flex items-center gap-1">
                   <ArrowUpRight className="w-3 h-3" /> एस्केलेटेड
                </div>
                <div className="flex justify-between items-start mb-2 mt-1">
                   <div>
                      <h3 className="font-bold text-[#251817]">{alert.name}</h3>
                      <p className="text-xs text-[#605e5a] font-bold">{alert.mtrId} • {alert.weeks}</p>
                   </div>
                </div>
                <div className="bg-[#8B1C1C]/5 p-2 text-xs text-[#8B1C1C] rounded-lg mb-3 font-bold border border-[#8B1C1C]/10">
                   {alert.issue}
                </div>
                <div className="flex items-center text-xs text-[#605e5a] gap-1 mt-2 border-t border-[#e0bfbc]/30 pt-3">
                   <Clock className="w-3.5 h-3.5" /> छूटा हुआ समय: <span className="font-bold text-[#8B1C1C]">{alert.lastChecked}</span>
                </div>
             </div>
           ))}
        </div>

        {/* Needs Action / Escalation */}
        <div>
           <h2 className="text-[#8B6914] font-bold text-[15px] flex items-center gap-1.5 mb-3 px-1">
             <AlertCircle className="w-5 h-5 flex-shrink-0 text-[#8B6914]" />
             कार्रवाई आवश्यक (एस्केलेट करें)
           </h2>
           <p className="text-xs text-[#605e5a] mb-4 px-1 font-bold">इन हाई रिस्क मामलों पर तुरंत ध्यान दें। यदि आवश्यक हो तो एस्केलेट करें।</p>
            
           <div className="space-y-4">
             {alertCases.map((alert) => (
               <motion.div
                 key={alert.id}
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 className="bg-white border-l-4 border-[#C9A227] rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative shadow-black/5"
               >
                 <div className="flex justify-between items-start mb-2">
                    <div>
                       <h3 className="font-bold text-[#251817]">{alert.name}</h3>
                       <p className="text-xs text-[#605e5a] font-bold">{alert.mtrId} • {alert.weeks}</p>
                    </div>
                    <span className={cn(
                      "px-2 py-0.5 text-[10px] font-bold border rounded-full",
                      alert.level === 'high' 
                        ? "text-[#8B1C1C] bg-[#FDF3F3] border-[#8B1C1C]/20" 
                        : "text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20"
                    )}>
                       {alert.level === 'high' ? 'उच्च जोखिम' : 'मध्यम जोखिम'}
                    </span>
                 </div>
                 <div className="bg-[#FFFDF2] p-2 text-xs text-[#8B6914] rounded-lg font-bold border border-[#C9A227]/10 mb-4">
                    {alert.issue}
                 </div>
                 <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      className="flex-1 h-10 text-xs border-[#C9A227] text-[#8B6914] bg-[#C9A227]/5 hover:bg-[#C9A227]/10 rounded-2xl" 
                      onClick={() => setSelectedCase(alert)}
                    >
                       <Stethoscope className="w-3.5 h-3.5 mr-1" /> मामला देखें
                    </Button>
                    <Button 
                      className="flex-1 h-10 text-xs bg-[#8B1C1C] hover:bg-[#6B1414] text-white flex gap-1 items-center justify-center rounded-2xl" 
                      onClick={() => setShowEscalateConfirm(true)}
                    >
                       <ArrowUpRight className="w-4 h-4" /> एस्केलेट करें
                    </Button>
                 </div>
               </motion.div>
             ))}
           </div>
        </div>

      </div>

      {/* Case Detail Bottom Sheet */}
      <BottomSheet isOpen={!!selectedCase} onClose={() => setSelectedCase(null)} title={selectedCase?.name || ''}>
        {selectedCase && (
          <div className="px-5 py-4 pb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className={cn(
                "px-2 py-1 rounded-full text-[10px] font-bold border",
                selectedCase.level === 'high' 
                  ? "text-[#8B1C1C] bg-[#FDF3F3] border-[#8B1C1C]/20" 
                  : "text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20"
              )}>
                {selectedCase.level === 'high' ? 'उच्च जोखिम' : 'मध्यम जोखिम'}
              </span>
            </div>
            
            <div className="bg-[#FDFBF9] rounded-2xl p-4 mb-4 border border-[#e0bfbc]/30">
              <p className="text-sm font-bold text-[#251817] mb-2">{selectedCase.issue}</p>
              <div className="flex items-center gap-2 text-xs text-[#605e5a]">
                <Clock className="w-3 h-3" />
                <span>अंतिम जाँच: {selectedCase.lastChecked}</span>
              </div>
            </div>

            <h4 className="font-bold text-[#251817] text-sm mb-3">अनुशंसित कार्रवाइयां</h4>
            <div className="space-y-2 mb-6">
              {selectedCase.actions.map((action, i) => (
                <div key={i} className="flex items-start gap-2 bg-white rounded-xl p-3 border border-[#e0bfbc]/30 shadow-sm">
                  <div className="w-5 h-5 rounded-full bg-[#8B1C1C]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[10px] font-bold text-[#8B1C1C]">{i + 1}</span>
                  </div>
                  <p className="text-sm font-bold text-[#251817]">{action}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => handleCall(selectedCase.phone)}
                className="flex-1 bg-[#8B1C1C] text-white py-3 rounded-2xl font-bold text-sm hover:bg-[#6B1414] transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> मरीज़ को कॉल करें
              </button>
              <button 
                onClick={() => { setSelectedCase(null); setShowEscalateConfirm(true); }}
                className="flex-1 bg-[#8B1C1C]/10 text-[#8B1C1C] py-3 rounded-2xl font-bold text-sm border border-[#8B1C1C]/20 hover:bg-[#8B1C1C]/20 transition-colors active:scale-95"
              >
                एस्केलेट करें
              </button>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Escalate Confirmation Bottom Sheet */}
      <BottomSheet isOpen={showEscalateConfirm} onClose={() => setShowEscalateConfirm(false)} title="एस्केलेट करें">
        <div className="px-5 py-4 pb-8">
          <div className="flex items-start gap-3 mb-4 bg-[#FDF3F3] rounded-2xl p-4 border border-[#8B1C1C]/20">
            <Info className="w-5 h-5 text-[#8B1C1C] flex-shrink-0 mt-0.5" />
            <p className="text-sm font-bold text-[#251817]">
              क्या आप वाकई इस मामले को उच्च स्तर पर एस्केलेट करना चाहते हैं? यह आपके सुपरवाइजर, CHC, और जिला अधिकारी को तत्काल सूचित करेगा।
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowEscalateConfirm(false)}
              className="flex-1 bg-[#e0bfbc]/20 text-[#251817] py-3 rounded-2xl font-bold text-sm hover:bg-[#e0bfbc]/30 transition-colors active:scale-95"
            >
              रद्द करें
            </button>
            <button 
              onClick={handleEscalate}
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
            <span>मामला सफलतापूर्वक एस्केलेट किया गया!</span>
            <button onClick={() => setEscalatedToast(false)} className="ml-auto p-1">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}


