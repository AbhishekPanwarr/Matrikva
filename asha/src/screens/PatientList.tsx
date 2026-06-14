import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MessageSquare, Phone, Plus, ArrowUpRight } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import NewPatientSheet from '../modals/NewPatient';

interface Patient {
  id: string;
  name: string;
  statusText: string;
  statusVariant: 'normal' | 'high_risk' | 'monitoring';
  mtrId: string;
  gestation: string;
  nextAncDate: string;
  isToday?: boolean;
  phone: string;
  trimester: number;
}

const allPatients: Patient[] = [
  { id: '1', name: 'रीना देवी', statusText: 'सामान्य', statusVariant: 'normal', mtrId: 'MTR-2026-042', gestation: '28 सप्ताह', nextAncDate: '3 अगस्त', phone: '9876543210', trimester: 3 },
  { id: '2', name: 'सुनीता शर्मा', statusText: 'उच्च', statusVariant: 'high_risk', mtrId: 'MTR-2026-088', gestation: '32 सप्ताह', nextAncDate: 'आज', isToday: true, phone: '9876543211', trimester: 3 },
  { id: '3', name: 'आरती कुमारी', statusText: 'निगरानी', statusVariant: 'monitoring', mtrId: 'MTR-2026-102', gestation: '14 सप्ताह', nextAncDate: '15 अगस्त', phone: '9876543212', trimester: 2 },
  { id: '4', name: 'कविता शर्मा', statusText: 'सामान्य', statusVariant: 'normal', mtrId: 'MTR-2026-145', gestation: '8 सप्ताह', nextAncDate: '22 अगस्त', phone: '9876543213', trimester: 1 },
  { id: '5', name: 'मीना देवी', statusText: 'उच्च', statusVariant: 'high_risk', mtrId: 'MTR-2026-092', gestation: '34 सप्ताह', nextAncDate: '14 जून', isToday: true, phone: '9876543214', trimester: 3 },
  { id: '6', name: 'राधा शर्मा', statusText: 'निगरानी', statusVariant: 'monitoring', mtrId: 'MTR-2026-067', gestation: '22 सप्ताह', nextAncDate: '5 अगस्त', phone: '9876543215', trimester: 2 },
];

export default function PatientList() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('सभी');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPatient, setShowNewPatient] = useState(false);

  const filteredPatients = useMemo(() => {
    let result = allPatients;
    
    // Apply filter
    if (activeFilter !== 'सभी') {
      if (activeFilter === 'HRP') {
        result = result.filter(p => p.statusVariant === 'high_risk');
      } else if (activeFilter === 'ANC बाकी') {
        result = result.filter(p => p.isToday || p.statusVariant === 'monitoring');
      } else if (activeFilter === 'तीसरी तिमाही') {
        result = result.filter(p => p.trimester === 3);
      } else if (activeFilter === 'प्रसव...') {
        result = result.filter(p => p.trimester === 3 && p.gestation.includes('36') || p.gestation.includes('34') || p.gestation.includes('32'));
      }
    }
    
    // Apply search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.mtrId.toLowerCase().includes(q) ||
        p.phone.includes(q)
      );
    }
    
    return result;
  }, [activeFilter, searchQuery]);

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleMessage = (phone: string) => {
    window.location.href = `sms:${phone}`;
  };

  const filters = ['सभी', 'HRP', 'ANC बाकी', 'तीसरी तिमाही', 'प्रसव...'];

  return (
    <MainLayout 
      title="मेरी महिलाएं" 
      showBack 
      rightAction={<button className="p-2 rounded-full hover:bg-[#8B1C1C]/10"><Filter className="w-5 h-5 text-[#251817]"/></button>}
      className="bg-[#FDFBF9]"
    >
      <div className="px-4 py-4 space-y-4">
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#605e5a] w-5 h-5" />
          <input 
            type="text" 
            placeholder="नाम, मो.नं. या मैटरनिटी आईडी" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#e0bfbc]/40 rounded-2xl pl-12 pr-4 py-3.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 text-[#251817] font-medium"
          />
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

        <p className="text-[#605e5a] font-bold text-sm">कुल: {filteredPatients.length} महिलाएं</p>

        {/* Patient List */}
        <div className="space-y-3 pb-6">
          {filteredPatients.map((patient, i) => (
            <motion.div
              key={patient.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <PatientCard 
                patient={patient} 
                onClick={() => navigate(`/patient/${patient.id}`)}
                onCall={() => handleCall(patient.phone)}
                onMessage={() => handleMessage(patient.phone)}
              />
            </motion.div>
          ))}
          
          {filteredPatients.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#605e5a] font-bold text-lg">कोई मरीज़ नहीं मिला</p>
              <p className="text-sm text-[#605e5a]/60 font-medium mt-1">अपनी खोज बदलें या नई मरीज़ जोड़ें</p>
            </div>
          )}
        </div>
      </div>

       {/* Floating Action Button */}
       <button 
        className="fixed bottom-[84px] md:bottom-24 right-4 w-14 h-14 bg-[#8B1C1C] rounded-full shadow-xl shadow-[#8B1C1C]/30 flex items-center justify-center text-white hover:bg-[#6B1414] transition-all active:scale-95 z-40 pulse-glow"
        onClick={() => setShowNewPatient(true)}
        aria-label="नई गर्भवती महिला जोड़ें"
      >
        <Plus className="w-8 h-8" />
      </button>

      {/* New Patient Bottom Sheet */}
      <NewPatientSheet isOpen={showNewPatient} onClose={() => setShowNewPatient(false)} />
    </MainLayout>
  );
}

function PatientCard({ patient, onClick, onCall, onMessage }: { patient: Patient, onClick: () => void, onCall: () => void, onMessage: () => void }) {
  const getBorderColor = () => {
    switch (patient.statusVariant) {
      case 'high_risk': return 'border-l-[#8B1C1C]';
      case 'monitoring': return 'border-l-[#C9A227]';
      default: return 'border-l-[#216e39]';
    }
  };

  const getStatusBadge = () => {
    switch (patient.statusVariant) {
      case 'high_risk': return 'text-[#8B1C1C] bg-[#8B1C1C]/10 border-[#8B1C1C]/20';
      case 'monitoring': return 'text-[#8B6914] bg-[#FFFBF0] border-[#C9A227]/20';
      default: return 'text-[#216e39] bg-[#F0F7F2] border-[#216e39]/20';
    }
  };

  const getStatusDot = () => {
    switch (patient.statusVariant) {
      case 'high_risk': return 'bg-[#8B1C1C]';
      case 'monitoring': return 'bg-[#C9A227]';
      default: return 'bg-[#216e39]';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={cn(
        "bg-white rounded-2xl shadow-sm border p-4 flex justify-between items-center cursor-pointer hover:shadow-md transition-shadow",
        "border-l-[6px]", getBorderColor(),
        patient.statusVariant === 'monitoring' ? 'bg-[#FDFBF9] border-[#e0bfbc]/30' : 'border-[#e0bfbc]/30'
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-1">
           <h3 className="font-bold text-lg text-[#251817] truncate">{patient.name}</h3>
           <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1", getStatusBadge())}>
             <span className={cn("w-1.5 h-1.5 rounded-full", getStatusDot())}></span>
             {patient.statusText}
           </span>
        </div>
        <p className="text-sm text-[#605e5a] font-bold">
          {patient.mtrId} • {patient.gestation}
        </p>
      </div>

      <div className="text-right flex flex-col items-end pl-2 border-l border-[#e0bfbc]/30 ml-2">
         {patient.statusVariant === 'monitoring' ? (
           <div className="flex items-center gap-2">
             <div className="text-right mr-2">
                <p className="text-[10px] text-[#605e5a] font-bold">अगली:</p>
                <p className="font-bold text-[#251817]">{patient.nextAncDate}</p>
             </div>
             <button 
               className="w-8 h-8 rounded-full bg-[#8B1C1C]/10 shadow-sm flex items-center justify-center text-[#8B1C1C] hover:bg-[#8B1C1C]/20 transition-colors active:scale-95" 
               onClick={(e)=>{e.stopPropagation(); onMessage();}}
               aria-label="SMS भेजें"
             >
               <MessageSquare className="w-4 h-4" />
             </button>
             <button 
               className="w-8 h-8 rounded-full bg-[#8B1C1C]/10 shadow-sm flex items-center justify-center text-[#8B1C1C] hover:bg-[#8B1C1C]/20 transition-colors active:scale-95" 
               onClick={(e)=>{e.stopPropagation(); onCall();}}
               aria-label="कॉल करें"
             >
               <Phone className="w-4 h-4" />
             </button>
           </div>
         ) : (
           <div>
             <p className="text-sm text-[#605e5a] font-bold">अगली:</p>
             <p className={cn("font-bold text-base whitespace-nowrap", patient.isToday ? "text-[#8B1C1C]" : "text-[#251817]")}>
               {patient.nextAncDate}
             </p>
           </div>
         )}
      </div>
    </div>
  );
}
