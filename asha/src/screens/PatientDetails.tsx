import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit2, Calendar, Phone, Plus, AlertTriangle, Droplet, Contact, UserPlus, BriefcaseMedical, CreditCard, Share2, Check, AlertCircle, FileText, MapPin, Info, X } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { cn } from '../lib/utils';
import { Button } from '../components/UI';
import { motion, AnimatePresence } from 'motion/react';

export default function PatientDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('Overview');
  const [showEditInfo, setShowEditInfo] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [showReportPreview, setShowReportPreview] = useState<string | null>(null);

  const tabs = ['Overview', 'ANC History', 'Birth Plan', 'Reports'];

  return (
    <MainLayout hideBottomNav className="bg-[#FDFBF9] pb-24">
      {/* Red Header Section */}
      <div className="bg-[#8B1C1C] px-4 pt-4 pb-12 text-white relative rounded-b-3xl z-10 shadow-lg shadow-[#8B1C1C]/20">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors active:scale-95">
             <ArrowLeft className="w-6 h-6" />
          </button>
           <h1 className="text-xl font-bold flex-1 text-center">रीना देवी</h1>
           <button 
             onClick={() => setShowEditInfo(true)}
             className="p-2 hover:bg-white/10 rounded-full transition-colors relative"
             aria-label="संपादन जानकारी"
           >
             <Edit2 className="w-5 h-5" />
             <AnimatePresence>
               {showEditInfo && (
                 <motion.div
                   initial={{ opacity: 0, y: 10, scale: 0.95 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   exit={{ opacity: 0, y: 10, scale: 0.95 }}
                   className="absolute right-0 top-12 w-64 bg-white text-[#251817] rounded-2xl shadow-xl p-4 z-50 border border-[#e0bfbc]/30"
                 >
                   <div className="flex items-start gap-2">
                     <Info className="w-5 h-5 text-[#8B1C1C] flex-shrink-0 mt-0.5" />
                     <div>
                       <p className="text-sm font-bold text-[#251817]">संपादन अधिकार सीमित</p>
                       <p className="text-xs text-[#605e5a] font-medium mt-1">
                         आशा कार्यकर्ता मरीज़ की बुनियादी जानकारी नहीं बदल सकते। केवल डॉक्टर या ANM द्वारा सत्यापित रिपोर्ट के आधार पर अपडेट हो सकता है।
                       </p>
                     </div>
                   </div>
                   <button 
                     onClick={(e) => { e.stopPropagation(); setShowEditInfo(false); }}
                     className="absolute top-2 right-2 p-1 hover:bg-[#FDFBF9] rounded-full transition-colors"
                   >
                     <X className="w-3 h-3 text-[#605e5a]" />
                   </button>
                 </motion.div>
               )}
             </AnimatePresence>
           </button>
        </div>

        <div className="flex justify-center gap-3 mb-2">
           <div className="bg-white/10 px-4 py-1.5 rounded-full text-sm font-bold border border-white/20 whitespace-nowrap backdrop-blur-sm">
             MTR-2026-042
           </div>
           <div className="bg-white/10 px-4 py-1.5 rounded-full text-sm font-bold border border-white/20 backdrop-blur-sm">
             28 सप्ताह
           </div>
        </div>
        
        {/* Absolute status badge */}
        <div className="absolute -bottom-3 right-6 bg-[#216e39] text-white px-3 py-1 rounded-full text-sm font-bold border-2 border-[#FDFBF9] flex items-center justify-center gap-1 shadow-md">
           <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> सामान्य
        </div>
      </div>

      <div className="px-5 -mt-6 relative z-0">
        {/* Info Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/30 p-4 pt-10 mb-6 flex flex-wrap justify-between gap-y-3 shadow-black/5">
           <div className="flex items-center gap-2 bg-[#FDF3F3] text-[#8B1C1C] px-3 py-1.5 rounded-xl text-sm font-bold w-fit">
             <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="6" r="4"/><path d="M14 13h-4a4 4 0 00-4 4v5h12v-5a4 4 0 00-4-4z"/></svg>
             G2P1
           </div>
           <div className="flex items-center gap-2 bg-[#FDF3F3] text-[#8B1C1C] px-3 py-1.5 rounded-xl text-sm font-bold w-fit">
             <Calendar className="w-4 h-4" />
             EDD: 15 सितम्बर
           </div>
           <div className="flex items-center gap-2 bg-[#FDF3F3] text-[#8B1C1C] px-3 py-1.5 rounded-xl text-sm font-bold w-fit mx-auto mt-1">
             <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             LMP: 08 दिसम्बर
           </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#e0bfbc]/30 mb-6 overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-3 pb-3 text-sm font-bold whitespace-nowrap transition-all border-b-2 relative",
                activeTab === tab 
                  ? "text-[#8B1C1C] border-[#8B1C1C]" 
                  : "text-[#605e5a] border-transparent hover:text-[#251817]"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'Overview' && <OverviewTab />}
          {activeTab === 'ANC History' && <HistoryTab navigate={navigate} />}
          {activeTab === 'Reports' && <ReportsTab onReportClick={(title) => setShowReportPreview(title)} />}
          {activeTab === 'Birth Plan' && <BirthPlanTab />}
        </motion.div>
      </div>

      {/* Share Toast */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 bg-[#251817] text-white px-4 py-3 rounded-2xl shadow-lg z-50 flex items-center justify-center gap-2 font-bold text-sm"
          >
            <Check className="w-4 h-4 text-[#216e39]" /> प्लान क्लिपबोर्ड पर कॉपी किया गया
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report Preview Overlay */}
      <AnimatePresence>
        {showReportPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowReportPreview(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-[#251817]">{showReportPreview}</h3>
                <button onClick={() => setShowReportPreview(null)} className="p-1 hover:bg-[#FDFBF9] rounded-full">
                  <X className="w-5 h-5 text-[#605e5a]" />
                </button>
              </div>
              <div className="bg-[#FDFBF9] rounded-xl p-8 flex items-center justify-center border border-[#e0bfbc]/30">
                <FileText className="w-16 h-16 text-[#8B1C1C]/30" />
              </div>
              <p className="text-sm text-[#605e5a] text-center mt-4 font-medium">रिपोर्ट देखने के लिए ऊपर दी गई फ़ाइल खोलें।</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 md:max-w-md w-full bg-white border-t border-[#e0bfbc]/30 p-4 flex gap-3 z-30 pb-safe shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <Button onClick={() => navigate(`/patient/${id}/log-anc`)} className="flex-1 flex items-center justify-center gap-2 shadow-sm text-sm rounded-2xl">
           <Plus className="w-4 h-4" /> ANC विज़िट करें
        </Button>
        <Button 
          variant="outline" 
          onClick={() => navigate('/referrals')}
          className="flex-1 text-sm bg-white shadow-sm border-[#e0bfbc]/50 text-[#251817] hover:bg-[#FDFBF9] rounded-2xl"
        >
           रेफ़र करें
        </Button>
        <Button 
          variant="outline" 
          onClick={() => window.location.href = 'tel:9876543210'}
          className="w-12 px-0 bg-white shadow-sm border-[#e0bfbc]/50 text-[#251817] flex-shrink-0 flex items-center justify-center hover:bg-[#FDFBF9] rounded-2xl"
          aria-label="मरीज़ को कॉल करें"
        >
           <Phone className="w-5 h-5" />
        </Button>
      </div>
    </MainLayout>
  );
}

function OverviewTab() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/30 p-5 overflow-hidden shadow-black/5">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-[#251817]">नवीनतम जाँच</h2>
        <span className="text-sm text-[#605e5a] font-bold">Today</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <VitalBox title="Hb" value="11.2" unit="g/dL" dangerDot />
        <VitalBox title="BP" value="120/80" />
        <VitalBox title="Weight" value="62" unit="kg" />
        <VitalBox title="FBS" value="95" unit="mg/dL" />
        <VitalBox title="Urine Albumin" value="Nil" />
        <VitalBox title="FHR" value="140" unit="bpm" />
      </div>

      <div className="bg-[#FDF3F3] rounded-2xl p-4 flex gap-4 items-center relative overflow-hidden border border-[#e0bfbc]/30">
        <div className="w-12 h-12 bg-[#8B1C1C]/10 rounded-xl flex-shrink-0 flex items-center justify-center">
          <Calendar className="w-6 h-6 text-[#8B1C1C]" />
        </div>
        <div className="flex-1 relative z-10">
          <h3 className="font-bold text-[#251817] text-sm">आगामी अपॉइंटमेंट</h3>
          <p className="font-bold text-[#8B1C1C] text-lg mb-1">3 अगस्त 2026</p>
          <p className="text-xs text-[#605e5a] flex items-center gap-1 mb-1 font-medium"><MapPin className="w-3 h-3"/> PHC Kalyanpur</p>
          <p className="text-xs text-[#605e5a] flex items-center gap-1 font-medium"><DoctorIcon className="w-3 h-3"/> Dr. Sharma</p>
        </div>
        <div className="flex flex-col items-center">
           <div className="w-10 h-6 bg-[#8B1C1C] rounded-full p-1 flex items-center shadow-inner cursor-pointer justify-end">
              <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
           </div>
           <span className="text-[10px] text-[#605e5a] font-bold mt-1">याद दिलाएं</span>
        </div>
      </div>
    </div>
  );
}

function VitalBox({ title, value, unit, dangerDot }: { title: string, value: string, unit?: string, dangerDot?: boolean }) {
  return (
    <div className="border border-[#e0bfbc]/30 rounded-2xl p-3 bg-[#FDFBF9] relative shadow-sm">
      {dangerDot && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#C9A227] rounded-full"></div>}
      <p className="text-xs text-[#605e5a] font-bold mb-1">{title}</p>
      <p className="text-xl font-bold text-[#251817] flex items-baseline gap-1">
        {value} {unit && <span className="text-xs text-[#605e5a] font-bold">{unit}</span>}
      </p>
    </div>
  );
}

function HistoryTab({ navigate }: { navigate: any }) {
  return (
    <div className="pl-4 border-l-2 border-[#e0bfbc]/30 space-y-6 relative ml-2">
      {/* ANC 4 Upcoming */}
      <div className="relative pl-6">
        <div className="absolute w-3 h-3 rounded-full border-2 border-[#8B1C1C] bg-white -left-[27px] top-3 shadow" />
        <div className="border-2 border-dashed border-[#8B1C1C]/30 rounded-2xl p-4 bg-white shadow-sm">
           <div className="flex justify-between items-start">
             <div>
               <h3 className="font-bold text-[#251817]">ANC #4</h3>
               <p className="text-sm text-[#605e5a] font-medium">Upcoming: 24 अगस्त 2026</p>
             </div>
             <Calendar className="w-5 h-5 text-[#8B1C1C] opacity-50" />
           </div>
        </div>
      </div>

      {/* ANC 3 Overdue */}
      <div className="relative pl-6">
        <div className="absolute w-3 h-3 rounded-full bg-[#8B1C1C] border-2 border-white -left-[27px] top-3 shadow-md" />
        <div className="border border-[#8B1C1C]/30 rounded-2xl p-4 bg-white shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
           <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#8B1C1C]"></div>
           <h3 className="font-bold text-[#8B1C1C] flex items-center gap-1">
             <AlertTriangle className="w-4 h-4" /> 
             ANC #3
           </h3>
           <p className="text-sm text-[#8B1C1C] mb-4 font-bold">Overdue: 24 जुलाई 2026</p>
           <Button className="w-full h-10 text-sm rounded-2xl">शेड्यूल करें</Button>
        </div>
      </div>

      {/* ANC 2 Completed */}
      <div className="relative pl-6">
        <div className="absolute w-3 h-3 rounded-full bg-[#216e39] border-2 border-white -left-[27px] top-3 shadow-md" />
        <div className="border border-[#216e39]/30 rounded-2xl p-4 bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/patient/1/anc-visit')}>
           <div className="flex justify-between mb-1">
             <h3 className="font-bold text-[#251817] text-lg">ANC #2</h3>
             <div className="flex gap-2 text-[#8B1C1C]">
               <button className="p-1"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
               <button className="p-1"><Edit2 className="w-4 h-4" /></button>
             </div>
           </div>
           <p className="text-[#605e5a] text-sm mb-3 font-medium">10 जुलाई 2026</p>
           <div className="flex gap-2">
             <span className="px-2 py-1 bg-[#FDFBF9] rounded-lg text-xs font-bold text-[#8B1C1C] border border-[#e0bfbc]/30">BP: 110/70</span>
             <span className="px-2 py-1 bg-[#FDFBF9] rounded-lg text-xs font-bold text-[#8B1C1C] border border-[#e0bfbc]/30">Hb: 11.0</span>
             <span className="px-2 py-1 bg-[#FDFBF9] rounded-lg text-xs font-bold text-[#8B1C1C] border border-[#e0bfbc]/30">Wt: 62 kg</span>
           </div>
        </div>
      </div>

      {/* ANC 1 Completed */}
      <div className="relative pl-6">
        <div className="absolute w-3 h-3 rounded-full bg-[#216e39] border-2 border-white -left-[27px] top-3 shadow-md" />
        <div className="border border-[#216e39]/30 rounded-2xl p-4 bg-white shadow-sm">
           <div className="flex justify-between items-center mb-1">
             <div className="flex items-center gap-2">
                <h3 className="font-bold text-[#251817] text-lg">ANC #1</h3>
                <span className="px-2 py-0.5 bg-[#FDFBF9] text-[#605e5a] text-[10px] rounded-lg font-bold border border-[#e0bfbc]/30">ASHA Logged</span>
             </div>
             <div className="flex gap-2 text-[#605e5a]">
               <button className="p-1"><svg className="w-4 h-4 text-[#605e5a]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button>
               <button className="p-1"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg></button>
             </div>
           </div>
           <p className="text-[#605e5a] text-sm mb-3 font-medium">15 जून 2026</p>
           <div className="flex gap-2">
             <span className="px-2 py-1 bg-[#FDFBF9] rounded-lg text-xs font-bold text-[#8B1C1C] border border-[#e0bfbc]/30">BP: 120/80</span>
             <span className="px-2 py-1 bg-[#FDFBF9] rounded-lg text-xs font-bold text-[#8B1C1C] border border-[#e0bfbc]/30">Hb: 11.5</span>
             <span className="px-2 py-1 bg-[#FDFBF9] rounded-lg text-xs font-bold text-[#8B1C1C] border border-[#e0bfbc]/30">Wt: 60 kg</span>
           </div>
        </div>
      </div>
    </div>
  );
}

function ReportsTab({ onReportClick }: { onReportClick: (title: string) => void }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <ReportCard title="ANC #2 - ब्लड रिपोर्ट" date="12 Oct 2023" type="doc" onClick={() => onReportClick('ANC #2 - ब्लड रिपोर्ट')} />
      <ReportCard title="सोनोग्राफी - 20 सप्ताह" date="05 Sep 2023" type="image" onClick={() => onReportClick('सोनोग्राफी - 20 सप्ताह')} />
      <ReportCard title="वजन चार्ट" date="Updated 12 Oct" type="chart" onClick={() => onReportClick('वजन चार्ट')} />
      
      {/* Floating Action Button specific to Reports */}
      <button className="fixed bottom-24 right-4 w-12 h-12 bg-[#8B1C1C] rounded-full shadow-lg shadow-[#8B1C1C]/30 flex items-center justify-center text-white hover:bg-[#6B1414] transition-colors z-40">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}

function ReportCard({ title, date, type, onClick }: { title: string, date: string, type: 'doc' | 'image' | 'chart', onClick: () => void }) {
  return (
    <div 
      className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/30 overflow-hidden shadow-black/5 cursor-pointer hover:shadow-md transition-shadow active:scale-95"
      onClick={onClick}
    >
      <div className="aspect-square bg-[#FDFBF9] flex items-center justify-center p-2">
        <div className="w-full h-full bg-[#8B1C1C]/5 rounded-xl shadow-inner flex items-center justify-center">
            {type === 'doc' && <FileText className="w-8 h-8 text-[#8B1C1C]" />}
            {type === 'image' && <svg className="w-8 h-8 text-[#8B1C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>}
            {type === 'chart' && <svg className="w-8 h-8 text-[#8B1C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>}
        </div>
      </div>
      <div className="p-2">
        <h4 className="text-[10px] font-bold text-[#251817] leading-tight mb-1 truncate">{title}</h4>
        <p className="text-[9px] text-[#605e5a] font-bold">{date}</p>
      </div>
    </div>
  );
}

function BirthPlanTab() {
  return (
    <div className="space-y-4 px-1">
      {/* Circle Progress */}
      <div className="flex flex-col items-center justify-center bg-[#FDF3F3]/50 rounded-2xl py-6 border border-[#e0bfbc]/30 mb-2 shadow-sm">
         <div className="relative w-28 h-28">
           <svg viewBox="0 0 36 36" className="w-28 h-28 transform -rotate-90">
             <path className="text-[#e0bfbc]/30" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
             <path className="text-[#216e39]" strokeWidth="4" strokeDasharray="57, 100" stroke="currentColor" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
           </svg>
           <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-[#8B1C1C]">4/7</span>
              <span className="text-xs text-[#251817] font-bold tracking-wide">पूर्ण</span>
           </div>
         </div>
      </div>

      <div className="bg-[#FDF3F3] border border-[#8B1C1C]/20 rounded-2xl p-3 flex gap-3 text-[#8B1C1C] items-start shadow-sm">
         <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
         <p className="text-sm font-bold leading-relaxed">
            ध्यान दें: आपकी गर्भावस्था 36 सप्ताह से अधिक है, कृपया योजना पूरी करें।
         </p>
      </div>

      <div className="space-y-3 pb-6">
         <PlanCard 
            title="प्रसव स्थान" 
            status="complete" 
            statusText="पूर्ण" 
            icon={<span className="text-[#216e39] font-bold text-lg leading-none">+</span>}
            desc="CHC फतेहपुर (CEmONC) - 4.2 किमी"
            actionLabel="बदलें"
         />
         <PlanCard 
            title="परिवहन" 
            status="incomplete" 
            statusText="व्यवस्था नहीं" 
            icon={<svg className="w-4 h-4 text-[#8B1C1C]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>}
            actionBtn="चुनें"
         />
         <PlanCard 
            title="रक्तदाता" 
            status="complete" 
            statusText="पूर्ण" 
            icon={<Droplet className="w-4 h-4 text-[#216e39]" />}
            desc="रक्त बैंक, CHC फतेहपुर"
            tag="संस्था"
         />
         <PlanCard 
            title="आपातकालीन संपर्क" 
            status="complete" 
            statusText="पूर्ण" 
            icon={<Contact className="w-4 h-4 text-[#216e39]" />}
            desc="राजेश कुमार (पति) - 9876543210"
         />
         <PlanCard 
            title="सहायक" 
            status="incomplete" 
            statusText="कोई नहीं" 
            icon={<UserPlus className="w-4 h-4 text-[#8B1C1C]" />}
            actionBtn="चुनें"
         />
         <PlanCard 
            title="प्रसव किट" 
            status="pending" 
            statusText="तैयार नहीं" 
            icon={<BriefcaseMedical className="w-4 h-4 text-[#605e5a]" />}
            actionBtn="भरें"
         />
         <PlanCard 
            title="आयुष्मान कार्ड" 
            status="active" 
            statusText="सक्रिय" 
            icon={<CreditCard className="w-4 h-4 text-[#216e39]" />}
            desc="XXXX-XXXX-8829"
         />
      </div>

      <div className="mt-4 pt-2">
        <Button 
          variant="outline" 
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'रीना देवी - प्रसव योजना',
                text: 'प्रसव स्थान: CHC फतेहपुर, रक्तदाता: रक्त बैंक CHC, आपातकालीन संपर्क: राजेश कुमार 9876543210',
              }).catch(() => {});
            } else {
              navigator.clipboard.writeText('प्रसव स्थान: CHC फतेहपुर, रक्तदाता: रक्त बैंक CHC, आपातकालीन संपर्क: राजेश कुमार 9876543210');
              setShowShareToast(true);
              setTimeout(() => setShowShareToast(false), 2000);
            }
          }}
          className="w-full h-12 flex items-center justify-center gap-2 border-2 border-[#8B1C1C] text-[#8B1C1C] bg-white font-bold rounded-2xl shadow-sm active:scale-95 transition-transform"
        >
           <Share2 className="w-5 h-5" /> प्लान शेयर करें
        </Button>
      </div>
    </div>
  )
}

function PlanCard({ title, status, statusText, icon, desc, tag, actionLabel, actionBtn }: { title: string, status: 'complete'|'incomplete'|'pending'|'active', statusText: string, icon: React.ReactNode, desc?: string, tag?: string, actionLabel?: string, actionBtn?: string }) {
  const isComplete = status === 'complete' || status === 'active';
  const isPending = status === 'pending';
  
  const bgColor = (isComplete || isPending) ? 'bg-white' : 'bg-[#FDF3F3]';

  return (
    <div className={cn("border border-[#e0bfbc]/30 rounded-2xl p-4 shadow-sm relative overflow-hidden flex flex-col gap-2", bgColor, "shadow-black/5")}>
       <div className={cn("absolute left-0 top-0 bottom-0 w-1.5", isComplete ? 'bg-[#216e39]' : isPending ? 'bg-[#605e5a]' : 'bg-[#8B1C1C]')}></div>
       
       <div className="flex justify-between items-start ml-1">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-xl bg-[#FDFBF9] border border-[#e0bfbc]/30 flex items-center justify-center shadow-sm">
                {icon}
             </div>
             <h3 className="font-bold text-[#251817] text-[15px]">{title}</h3>
          </div>
          
          <div className={cn("px-2 py-0.5 rounded-full text-[11px] font-bold border flex items-center gap-1", 
             isComplete ? "text-[#216e39] bg-[#216e39]/10 border-[#216e39]/20" : 
             "text-[#8B1C1C] bg-[#8B1C1C]/10 border-[#8B1C1C]/20"
          )}>
             {isComplete ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
             {statusText}
          </div>
       </div>

       {desc && (
         <div className="ml-12 mt-1 flex flex-col gap-1.5 items-start">
            <p className="text-[#605e5a] text-sm font-bold leading-relaxed">{desc}</p>
            {tag && <span className="px-2 py-0.5 bg-[#216e39] text-white text-[10px] rounded-lg font-bold">{tag}</span>}
            {actionLabel && <button className="text-[#8B1C1C] text-sm font-bold underline underline-offset-2 mt-0.5">{actionLabel}</button>}
         </div>
       )}

       {actionBtn && (
         <div className="ml-12 mt-1">
            <button className="px-5 py-1.5 rounded-full border border-[#8B1C1C] text-[#8B1C1C] text-sm font-bold hover:bg-[#FDF3F3]">
               {actionBtn}
            </button>
         </div>
       )}
    </div>
  )
}

function DoctorIcon({className}: {className?:string}) { return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> }
