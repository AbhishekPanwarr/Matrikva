import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layouts';
import { Button } from '../components/UI';
import { AlertTriangle, Calendar, User, FileText, ChevronRight, Check, Info, X, Clock, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BottomSheet from '../components/BottomSheet';

interface MDSRCase {
  id: string;
  name: string;
  age: number;
  date: string;
  place: string;
  status: 'reported' | 'investigating' | 'reviewed' | 'closed';
  delay1: boolean;
  delay2: boolean;
  delay3: boolean;
  description: string;
  investigation: string;
}

const mockCases: MDSRCase[] = [
  { id: '1', name: 'अनामिका देवी', age: 24, date: '12 जून 2026', place: 'वार्ड 3, रामपुर', status: 'investigating', delay1: true, delay2: false, delay3: true, description: 'प्रसव के दौरान रक्तस्राव, CHC में देरी से पहुँचने के कारण मृत्यु।', investigation: '48 घंटे की जाँच जारी। परिवार और CHC स्टाफ़ से बयान लिए जा रहे हैं।' },
  { id: '2', name: 'सीता कुमारी', age: 28, date: '10 जून 2026', place: 'वार्ड 5, रामपुर', status: 'reviewed', delay1: false, delay2: true, delay3: false, description: 'उच्च रक्तचाप के कारण प्रसव पूर्व मृत्यु। परिवहन में देरी हुई।', investigation: 'समीक्षा पूर्ण। परिवहन व्यवस्था में सुधार की सिफारिश।' },
  { id: '3', name: 'माया देवी', age: 19, date: '8 जून 2026', place: 'वार्ड 2, रामपुर', status: 'closed', delay1: true, delay2: true, delay3: true, description: 'गंभीर एनीमिया और जटिल प्रसव। तीनों देरी हुई।', investigation: 'जाँच बंद। सभी देरी का कारण पहचाना गया। रिपोर्ट DM को भेजी गई।' },
];

const tabs = ['सक्रिय मामले', 'बंद मामले', 'समीक्षा'];

export default function MDSR() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('सक्रिय मामले');
  const [selectedCase, setSelectedCase] = useState<MDSRCase | null>(null);
  const [showDelayInfo, setShowDelayInfo] = useState<number | null>(null);

  const filtered = mockCases.filter(c => {
    if (activeTab === 'सक्रिय मामले') return c.status === 'reported' || c.status === 'investigating';
    if (activeTab === 'बंद मामले') return c.status === 'closed';
    if (activeTab === 'समीक्षा') return c.status === 'reviewed';
    return true;
  });

  const delayLabels = [
    { label: 'घर पर', desc: 'परिवार द्वारा निर्णय लेने में देरी' },
    { label: 'परिवहन', desc: 'सुविधा तक पहुँचने में परिवहन देरी' },
    { label: 'सुविधा', desc: 'सुविधा में उपचार में देरी' },
  ];

  return (
    <MainLayout title="MDSR - मातृ मृत्यु समीक्षा" className="bg-[#FDFBF9]">
      <div className="px-4 py-4 space-y-4">
        {/* Alert Banner */}
        <div className="bg-[#8B1C1C]/10 border border-[#8B1C1C]/20 rounded-2xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#8B1C1C] flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-[#8B1C1C] text-sm">MDSR प्रोटोकॉल अनिवार्य</h4>
            <p className="text-xs text-[#605e5a] mt-1 font-medium">प्रत्येक मातृ मृत्यु की 48 घंटे के भीतर रिपोर्ट और 30 दिन में समीक्षा अनिवार्य है।</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#8B1C1C]">3</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">वर्तमान मामले</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#216e39]">18</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">पूर्ण समीक्षा</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#8B1C1C]">85%</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">48h रिपोर्टिंग</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#e0bfbc]/40">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 pb-3 text-sm font-bold transition-all border-b-2",
                activeTab === tab
                  ? "text-[#8B1C1C] border-[#8B1C1C]"
                  : "text-[#605e5a] border-transparent"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cases List */}
        <div className="space-y-3 pb-6">
          {filtered.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              onClick={() => setSelectedCase(c)}
              className={cn(
                "bg-white rounded-2xl p-4 border shadow-sm cursor-pointer active:scale-[0.98] transition-transform hover:shadow-md",
                c.status === 'investigating' ? "border-[#8B1C1C]/30" : "border-[#e0bfbc]/40"
              )}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    c.status === 'investigating' ? "bg-[#8B1C1C]/10 text-[#8B1C1C]" :
                    c.status === 'reviewed' ? "bg-[#C9A227]/10 text-[#8B6914]" :
                    "bg-[#216e39]/10 text-[#216e39]"
                  )}>
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#251817] text-sm">{c.name}, {c.age} वर्ष</h3>
                    <div className="flex items-center gap-2 text-xs text-[#605e5a] mt-0.5">
                      <Calendar className="w-3 h-3" />
                      <span>{c.date}</span>
                    </div>
                  </div>
                </div>
                <StatusBadge status={c.status === 'investigating' ? 'high_risk' : c.status === 'reviewed' ? 'warning' : 'success'} text={getStatusText(c.status)} />
              </div>

              {/* Three Delays */}
              <div className="bg-[#FDFBF9] rounded-xl p-3 mb-3">
                <h4 className="text-xs font-bold text-[#251817] mb-2">तीन देरी का विश्लेषण</h4>
                <div className="grid grid-cols-3 gap-2">
                  {delayLabels.map((delay, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => { e.stopPropagation(); setShowDelayInfo(idx); }}
                      className={cn(
                        "rounded-lg px-2 py-1.5 text-center text-[10px] font-bold transition-colors",
                        [c.delay1, c.delay2, c.delay3][idx] ? "bg-[#8B1C1C]/10 text-[#8B1C1C] hover:bg-[#8B1C1C]/20" : "bg-[#216e39]/10 text-[#216e39] hover:bg-[#216e39]/20"
                      )}
                    >
                      {[c.delay1, c.delay2, c.delay3][idx] ? <AlertTriangle className="w-3 h-3 mx-auto mb-0.5" /> : <Check className="w-3 h-3 mx-auto mb-0.5" />}
                      {delay.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-[#605e5a]">
                  <User className="w-3 h-3" />
                  <span>{c.place}</span>
                </div>
                <Button variant="outline" size="sm" className="rounded-xl h-8 text-xs">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Detail Bottom Sheet */}
      <BottomSheet isOpen={!!selectedCase} onClose={() => setSelectedCase(null)} title={selectedCase?.name || ''}>
        {selectedCase && (
          <div className="px-5 py-4 pb-8">
            <div className="flex items-center gap-2 mb-4">
              <StatusBadge status={selectedCase.status === 'investigating' ? 'high_risk' : selectedCase.status === 'reviewed' ? 'warning' : 'success'} text={getStatusText(selectedCase.status)} />
            </div>
            
            <div className="bg-[#FDFBF9] rounded-2xl p-4 mb-4 border border-[#e0bfbc]/30">
              <h4 className="font-bold text-[#251817] text-sm mb-2">मामला विवरण</h4>
              <p className="text-sm text-[#605e5a] font-medium mb-3">{selectedCase.description}</p>
              <div className="flex items-center gap-2 text-xs text-[#605e5a]">
                <Calendar className="w-3 h-3" />
                <span>{selectedCase.date}</span>
                <span className="mx-1">•</span>
                <User className="w-3 h-3" />
                <span>{selectedCase.place}</span>
              </div>
            </div>

            <h4 className="font-bold text-[#251817] text-sm mb-2">जाँच स्थिति</h4>
            <p className="text-sm text-[#605e5a] font-medium mb-4 bg-[#FDFBF9] rounded-xl p-3 border border-[#e0bfbc]/30">
              {selectedCase.investigation}
            </p>

            <div className="flex gap-3">
              <button className="flex-1 bg-[#8B1C1C] text-white py-3 rounded-2xl font-bold text-sm hover:bg-[#6B1414] transition-colors active:scale-95 flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" /> रिपोर्ट देखें
              </button>
              <button className="flex-1 bg-[#8B1C1C]/10 text-[#8B1C1C] py-3 rounded-2xl font-bold text-sm border border-[#8B1C1C]/20 hover:bg-[#8B1C1C]/20 transition-colors active:scale-95">
                <Phone className="w-4 h-4 inline mr-1" /> संपर्क करें
              </button>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Delay Info Tooltip */}
      <AnimatePresence>
        {showDelayInfo !== null && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 bg-[#251817] text-white px-4 py-3 rounded-2xl shadow-lg z-50 flex items-center gap-3 font-bold text-sm"
          >
            <Info className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
            <div>
              <p className="font-bold">{delayLabels[showDelayInfo].label} देरी</p>
              <p className="text-xs font-medium opacity-80">{delayLabels[showDelayInfo].desc}</p>
            </div>
            <button onClick={() => setShowDelayInfo(null)} className="ml-auto p-1">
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
    high_risk: "text-[#8B1C1C] bg-[#FDF3F3] border-[#8B1C1C]/20",
    warning: "text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20",
    success: "text-[#216e39] bg-[#F0F7F2] border-[#216e39]/20",
  };
  
  const dots: Record<string, string> = {
    high_risk: "bg-[#8B1C1C]",
    warning: "bg-[#C9A227]",
    success: "bg-[#216e39]",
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
    reported: 'रिपोर्टेड',
    investigating: 'जाँच में',
    reviewed: 'समीक्षित',
    closed: 'बंद'
  };
  return map[status] || status;
}

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}
