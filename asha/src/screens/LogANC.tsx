import { useNavigate, useParams } from 'react-router-dom';
import { Camera, Calendar, Check, X, Stethoscope, Droplets, Weight, Heart, Ruler, Thermometer, AlertTriangle } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { Button, Input } from '../components/UI';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function LogANC() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [bleeding, setBleeding] = useState<'yes'|'no'|'unknown'>('no');
  const [burning, setBurning] = useState<'yes'|'no'|'unknown'|null>(null);

  return (
    <MainLayout 
      title="ANC विज़िट लॉग करें" 
      showBack 
      hideBottomNav
      className="bg-[#FDFBF9] pb-28"
    >
      <div className="px-4 py-4 max-w-lg mx-auto">
        {/* Patient Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white border-l-4 border-[#8B1C1C] rounded-2xl p-4 flex justify-between items-start mb-6 shadow-sm border border-[#e0bfbc]/30"
        >
          <div>
             <h2 className="font-bold text-[#251817]">रीना देवी</h2>
             <p className="text-xs text-[#605e5a] mt-1 font-bold">MTR-2026-042</p>
             <p className="text-xs text-[#605e5a] font-bold">28 Weeks Gestation</p>
          </div>
          <span className="px-2 py-1 bg-[#8B1C1C]/10 text-[#8B1C1C] text-[10px] font-bold rounded-full flex items-center gap-1 border border-[#8B1C1C]/20">
             <span className="w-1.5 h-1.5 bg-[#8B1C1C] rounded-full animate-pulse"></span> High Risk
          </span>
        </motion.div>

        {/* Section 1: Basic Info */}
        <Section title="बुनियादी जानकारी">
           <div className="absolute top-0 right-0 bg-[#8B1C1C] text-white px-3 py-1 text-xs font-bold rounded-bl-xl rounded-tr-xl">
             ANC #3
           </div>
           
           <div className="space-y-4 pt-2">
              <div>
                 <label className="text-sm font-bold text-[#251817] mb-1.5 block flex items-center gap-1">
                   विवरण की तारीख <span className="text-[#8B1C1C]">*</span>
                 </label>
                 <div className="relative">
                    <input type="text" value="15-05-2024" readOnly className="w-full border border-[#e0bfbc]/50 rounded-xl px-4 py-3 focus:outline-none font-medium text-[#251817]" />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                 </div>
              </div>
              
              <div>
                 <label className="text-sm font-bold text-[#251817] mb-1.5 block">
                   स्वास्थ्य केंद्र (Facility)
                 </label>
                 <select className="w-full border border-[#e0bfbc]/50 rounded-xl px-4 py-3 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-medium text-[#251817]">
                    <option>CHC Ramnagar</option>
                 </select>
              </div>

              <div>
                 <label className="text-sm font-bold text-[#251817] mb-1.5 block">
                   जांचकर्ता डॉक्टर
                 </label>
                 <input type="text" placeholder="Dr. Anita Sharma" className="w-full border border-[#e0bfbc]/50 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-medium text-[#251817]" />
              </div>
           </div>
        </Section>

        {/* Section 2: Vitals */}
        <Section title="महत्वपूर्ण आँकड़े (Vitals)">
           <div className="space-y-4">
              <div className="flex gap-2 items-end">
                 <div className="flex-1">
                    <label className="text-sm font-bold text-[#251817] mb-1.5 flex justify-between">
                       Blood Pressure (mmHg) <span className="text-[#8B1C1C] text-[10px] items-center flex gap-1 font-bold"><span className="w-1 h-1 bg-[#8B1C1C] rounded-full"></span> High</span>
                    </label>
                    <div className="flex items-center gap-2">
                       <input type="text" defaultValue="140" className="w-full border-2 border-[#8B1C1C]/30 text-[#8B1C1C] rounded-xl px-3 py-2.5 text-center font-bold focus:outline-none" />
                       <span className="text-[#e0bfbc] text-xl font-light">/</span>
                       <input type="text" defaultValue="90" className="w-full border-2 border-[#8B1C1C]/30 text-[#8B1C1C] rounded-xl px-3 py-2.5 text-center font-bold focus:outline-none" />
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 <div>
                    <label className="text-sm font-bold text-[#251817] mb-1.5 flex justify-between items-center">
                       Hb (g/dL) * <span className="w-1.5 h-1.5 bg-[#216e39] rounded-full"></span>
                    </label>
                    <div className="relative">
                      <Droplets className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                      <input type="text" defaultValue="11.0" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-bold text-[#251817]" />
                    </div>
                 </div>
                 <div>
                    <label className="text-sm font-bold text-[#251817] mb-1.5 flex justify-between items-center">
                       Weight (kg) * <span className="w-1.5 h-1.5 bg-[#216e39] rounded-full"></span>
                    </label>
                    <div className="relative">
                      <Weight className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                      <input type="text" defaultValue="55" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-bold text-[#251817]" />
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 <div>
                    <label className="text-sm font-bold text-[#251817] mb-1.5 block">FHR (bpm)</label>
                    <div className="relative">
                      <Heart className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                      <input type="text" defaultValue="140" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-bold text-[#251817]" />
                    </div>
                 </div>
                 <div>
                    <label className="text-sm font-bold text-[#251817] mb-1.5 block">Fundal Height</label>
                    <div className="relative">
                      <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                      <input type="text" placeholder="e.g. 28cm" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-9 pr-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-bold text-[#251817]" />
                    </div>
                 </div>
              </div>

              <div>
                 <label className="text-sm font-bold text-[#251817] mb-1.5 block">Urine Albumin</label>
                 <div className="relative">
                   <Thermometer className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                   <select className="w-full border border-[#e0bfbc]/50 rounded-xl pl-9 pr-3 py-2.5 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-bold text-[#251817]">
                      <option>1+</option>
                   </select>
                 </div>
              </div>
           </div>
        </Section>

        {/* Section 3: Documents */}
        <Section title="दस्तावेज़ अपलोड">
           <div className="border-2 border-dashed border-[#8B1C1C]/30 bg-[#FDF3F3]/50 rounded-xl p-6 flex flex-col items-center justify-center text-[#8B1C1C] cursor-pointer hover:bg-[#FCE8E8]/50 transition-colors mb-4">
              <Camera className="w-8 h-8 mb-2" />
              <p className="text-sm font-bold">रिपोर्ट या पर्ची स्कैन करें</p>
           </div>
           <div className="flex gap-2">
              <div className="w-16 h-16 bg-[#FDFBF9] rounded-xl border border-[#e0bfbc]/30 flex items-center justify-center relative">
                 <button className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm text-[#8B1C1C]">
                    <X className="w-3 h-3" />
                 </button>
              </div>
              <div className="w-16 h-16 bg-[#FDFBF9] rounded-xl border border-[#e0bfbc]/30 flex items-center justify-center relative">
                 <button className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm text-[#8B1C1C]">
                    <X className="w-3 h-3" />
                 </button>
              </div>
           </div>
        </Section>

        {/* Section 4: Risk Assessment */}
        <Section title="जोखिम मूल्यांकन (Annexure-II)">
           <div className="space-y-6">
              <div>
                 <p className="text-sm font-bold text-[#251817] mb-3">क्या योनि से कोई असामान्य रक्तस्राव हो रहा है?</p>
                 <div className="flex border border-[#e0bfbc]/40 rounded-full overflow-hidden bg-white shadow-sm">
                    <ToggleOption label="हाँ" active={bleeding === 'yes'} onClick={() => setBleeding('yes')} />
                    <div className="w-[1px] bg-[#e0bfbc]/30"></div>
                    <ToggleOption label="नहीं" active={bleeding === 'no'} onClick={() => setBleeding('no')} className="bg-[#8B1C1C] text-white font-bold" />
                    <div className="w-[1px] bg-[#e0bfbc]/30"></div>
                    <ToggleOption label="पता नहीं" active={bleeding === 'unknown'} onClick={() => setBleeding('unknown')} />
                 </div>
              </div>

              <div>
                 <p className="text-sm font-bold text-[#251817] mb-3">क्या बुखार या पेशाब करते समय जलन है?</p>
                 <div className="flex border border-[#e0bfbc]/40 rounded-full overflow-hidden bg-white shadow-sm">
                    <ToggleOption label="हाँ" active={burning === 'yes'} onClick={() => setBurning('yes')} />
                    <div className="w-[1px] bg-[#e0bfbc]/30"></div>
                    <ToggleOption label="नहीं" active={burning === 'no'} onClick={() => setBurning('no')} />
                    <div className="w-[1px] bg-[#e0bfbc]/30"></div>
                    <ToggleOption label="पता नहीं" active={burning === 'unknown'} onClick={() => setBurning('unknown')} />
                 </div>
              </div>
           </div>
        </Section>

        {/* Section 5: Next Visit */}
        <Section title="अगली विज़िट">
           <div className="bg-[#FDF3F3] border border-[#8B1C1C]/20 rounded-xl p-3 flex gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-[#8B1C1C] flex-shrink-0" />
              <p className="text-xs text-[#605e5a] font-bold">इस विज़िट की तारीख आप केवल एक बार बदल सकते हैं।</p>
           </div>
           <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">प्रस्तावित तारीख</label>
              <div className="relative">
                 <input type="text" value="12-06-2024" readOnly className="w-full border border-[#e0bfbc]/50 rounded-xl px-4 py-3 focus:outline-none bg-white font-bold text-[#251817]" />
                 <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
              </div>
           </div>
        </Section>
        
        <div className="flex justify-center mb-6">
           <div className="bg-[#251817] text-white px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#216e39]" /> ड्राफ्ट सहेजा गया
           </div>
        </div>

      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 md:max-w-md w-full bg-white border-t border-[#e0bfbc]/30 p-4 flex gap-3 z-30 pb-safe shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <Button variant="outline" className="flex-1 bg-white border-[#8B1C1C] text-[#8B1C1C] hover:bg-[#FDFBF9] rounded-2xl">
           ड्राफ्ट सहेजें
        </Button>
        <Button onClick={() => navigate(`/patient/${id}/risk-result`)} className="flex-[1.5] shadow-md flex items-center justify-center gap-2 text-lg rounded-2xl">
           सबमिट करें <span>&gt;</span>
        </Button>
      </div>
    </MainLayout>
  );
}

function Section({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="mb-6 relative">
      <div className="flex items-center gap-2 mb-3">
         <h3 className="text-[#8B1C1C] text-sm font-bold whitespace-nowrap">{title}</h3>
         <div className="h-px bg-[#e0bfbc]/30 flex-1"></div>
      </div>
      <div className="bg-white/80 rounded-2xl p-4 shadow-sm border border-[#e0bfbc]/30 relative">
         {children}
      </div>
    </div>
  );
}

function ToggleOption({ label, active, onClick, className }: { label: string, active: boolean, onClick: () => void, className?: string }) {
  return (
    <button 
      onClick={onClick} 
      className={cn(
        "flex-1 py-2.5 text-sm font-bold transition-colors",
        active && !className ? "bg-[#8B1C1C] text-white font-bold" : "text-[#605e5a] hover:bg-[#FDFBF9]",
        className
      )}
    >
      {label}
    </button>
  );
}
