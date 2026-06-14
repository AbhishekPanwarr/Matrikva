import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layouts';

import { Package, CheckCircle2, Clock, Truck, MapPin, User, ChevronRight, Plus, Filter, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BottomSheet from '../components/BottomSheet';

interface Distribution {
  id: string;
  kitName: string;
  beneficiary: string;
  mtrId: string;
  status: 'distributed' | 'pending' | 'in_transit';
  date: string;
  items: string[];
  location: string;
  deliveredBy: string;
  deliveredDate?: string;
}

const mockDistributions: Distribution[] = [
  { id: '1', kitName: 'Janani Suraksha Kit', beneficiary: 'रीना देवी', mtrId: 'MTR-2026-042', status: 'distributed', date: '14 जून', items: ['साफ सूती कपड़े', 'साबुन', 'स्टराइल ब्लेड', 'टॉवल'], location: 'वार्ड 4, रामपुर', deliveredBy: 'ASHA सुनीता', deliveredDate: '14 जून 2026' },
  { id: '2', kitName: 'IFA + Calcium Kit', beneficiary: 'सुनीता देवी', mtrId: 'MTR-2026-088', status: 'distributed', date: '13 जून', items: ['IFA गोलियाँ (100)', 'Calcium (60)', 'Vitamin D'], location: 'वार्ड 2, रामपुर', deliveredBy: 'ASHA सुनीता', deliveredDate: '13 जून 2026' },
  { id: '3', kitName: 'ANC Monitoring Kit', beneficiary: 'मीना कुमारी', mtrId: 'MTR-2026-092', status: 'pending', date: '16 जून', items: ['BP Monitor', 'Stethoscope', 'Hb Meter', 'Weighing Scale'], location: 'वार्ड 4, रामपुर', deliveredBy: 'Pending' },
  { id: '4', kitName: 'Institutional Delivery Kit', beneficiary: 'कविता शर्मा', mtrId: 'MTR-2026-145', status: 'in_transit', date: '15 जून', items: ['Delivery Kit', 'Suture Set', 'Gloves', 'IV Set'], location: 'CHC Kalyanpur', deliveredBy: 'Facility', deliveredDate: 'Expected 15 जून' },
];

const filters = ['सभी', 'वितरित', 'लंबित', 'परिवहन में'];

export default function KitDistribution() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('सभी');
  const [selectedDist, setSelectedDist] = useState<Distribution | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const filtered = useMemo(() => {
    if (activeFilter === 'सभी') return mockDistributions;
    return mockDistributions.filter(d => {
      if (activeFilter === 'वितरित') return d.status === 'distributed';
      if (activeFilter === 'लंबित') return d.status === 'pending';
      if (activeFilter === 'परिवहन में') return d.status === 'in_transit';
      return true;
    });
  }, [activeFilter]);

  return (
    <MainLayout title="किट वितरण ट्रैकर" className="bg-[#FDFBF9]">
      <div className="px-4 py-4 space-y-4">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#216e39]">248</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">वितरित</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#8B1C1C]">12</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">लंबित</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#C9A227]">5</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">परिवहन में</div>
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

        {/* Distribution List */}
        <div className="space-y-3 pb-6">
          {filtered.map((dist, i) => (
            <motion.div
              key={dist.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              onClick={() => setSelectedDist(dist)}
              className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm cursor-pointer active:scale-[0.98] transition-transform hover:shadow-md"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    dist.status === 'distributed' ? "bg-[#216e39]/10 text-[#216e39]" :
                    dist.status === 'pending' ? "bg-[#8B1C1C]/10 text-[#8B1C1C]" :
                    "bg-yellow-50 text-[#C9A227]"
                  )}>
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#251817] text-sm">{dist.kitName}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#605e5a] mt-0.5">
                      <User className="w-3 h-3" />
                      <span>{dist.beneficiary}</span>
                    </div>
                  </div>
                </div>
                <StatusBadge 
                  status={dist.status === 'distributed' ? 'success' : dist.status === 'pending' ? 'high_risk' : 'warning'} 
                  text={dist.status === 'distributed' ? 'वितरित' : dist.status === 'pending' ? 'लंबित' : 'परिवहन में'} 
                />
              </div>
              
              <div className="bg-[#FDFBF9] rounded-xl p-3 mb-3">
                <div className="flex flex-wrap gap-1.5">
                  {dist.items.map((item, idx) => (
                    <span key={idx} className="px-2 py-1 bg-white rounded-lg text-[10px] font-bold text-[#605e5a] border border-[#e0bfbc]/30">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-[#605e5a]">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{dist.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{dist.location}</span>
                  </div>
                </div>
                <button className="p-2 rounded-full bg-[#8B1C1C]/10 text-[#8B1C1C]">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAB */}
      <button 
        className="fixed bottom-20 right-4 w-14 h-14 bg-[#8B1C1C] rounded-full shadow-xl shadow-[#8B1C1C]/30 flex items-center justify-center text-white hover:bg-[#6B1414] transition-all active:scale-95 z-40 pulse-glow"
        onClick={() => setShowInfo(true)}
        aria-label="नया किट वितरण जोड़ें"
      >
        <Plus className="w-7 h-7" />
      </button>

      {/* Distribution Detail Bottom Sheet */}
      <BottomSheet isOpen={!!selectedDist} onClose={() => setSelectedDist(null)} title={selectedDist?.kitName || ''}>
        {selectedDist && (
          <div className="px-5 py-4 pb-8">
            <div className="flex items-center justify-between mb-4">
              <StatusBadge 
                status={selectedDist.status === 'distributed' ? 'success' : selectedDist.status === 'pending' ? 'high_risk' : 'warning'} 
                text={selectedDist.status === 'distributed' ? 'वितरित' : selectedDist.status === 'pending' ? 'लंबित' : 'परिवहन में'} 
              />
            </div>
            
            <div className="bg-[#FDFBF9] rounded-2xl p-4 mb-4 border border-[#e0bfbc]/30">
              <h4 className="font-bold text-[#251817] text-sm mb-2">वितरण विवरण</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#605e5a] font-medium">लाभार्थी:</span>
                  <span className="font-bold text-[#251817]">{selectedDist.beneficiary}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#605e5a] font-medium">MTR ID:</span>
                  <span className="font-bold text-[#251817]">{selectedDist.mtrId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#605e5a] font-medium">स्थान:</span>
                  <span className="font-bold text-[#251817]">{selectedDist.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#605e5a] font-medium">वितरित द्वारा:</span>
                  <span className="font-bold text-[#251817]">{selectedDist.deliveredBy}</span>
                </div>
                {selectedDist.deliveredDate && (
                  <div className="flex justify-between">
                    <span className="text-[#605e5a] font-medium">वितरण तिथि:</span>
                    <span className="font-bold text-[#251817]">{selectedDist.deliveredDate}</span>
                  </div>
                )}
              </div>
            </div>

            <h4 className="font-bold text-[#251817] text-sm mb-2">किट में शामिल</h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedDist.items.map((item, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-[#FDFBF9] rounded-xl text-sm font-bold text-[#251817] border border-[#e0bfbc]/30">
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Info Toast */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 bg-[#251817] text-white px-4 py-3 rounded-2xl shadow-lg z-50 flex items-center gap-3 font-bold text-sm"
          >
            <Info className="w-5 h-5 text-[#C9A227]" />
            <span>किट वितरण ANM/सुपरवाइजर द्वारा अनुमोदित होना चाहिए।</span>
            <button onClick={() => setShowInfo(false)} className="ml-auto p-1">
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
    success: "text-[#216e39] bg-[#F0F7F2] border-[#216e39]/20",
    high_risk: "text-[#8B1C1C] bg-[#FDF3F3] border-[#8B1C1C]/20",
    warning: "text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20",
  };
  
  const dots: Record<string, string> = {
    success: "bg-[#216e39]",
    high_risk: "bg-[#8B1C1C]",
    warning: "bg-[#C9A227]",
  };

  return (
    <span className={cn("px-2 py-1 rounded-full text-[10px] font-bold border flex items-center gap-1", styles[status])}>
      <span className={cn("w-1.5 h-1.5 rounded-full", dots[status])}></span>
      {text}
    </span>
  );
}

function Calendar({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}



function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}
