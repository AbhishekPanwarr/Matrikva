import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MoreVertical, FileText, Calendar, MapPin, User, Stethoscope, Droplets, Weight, Thermometer } from 'lucide-react';
import { motion } from 'motion/react';

export default function ANCVisitDetails() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FDFBF9] font-sans pb-20 md:max-w-md w-full mx-auto shadow-xl relative overflow-hidden">
        <div className="h-[120px] bg-[#A89F9A] w-full absolute top-0 z-0 flex px-4 pt-10 text-[#8B1C1C]">
            <div className="bg-white w-full h-12 flex justify-between items-center rounded-2xl px-2 mt-2 absolute left-0 top-0 shadow-sm border-b border-[#e0bfbc]/20 mx-4">
               <button onClick={() => navigate(-1)} className="p-2 text-[#605e5a]">
                  <ArrowLeft className="w-5 h-5 text-[#8B1C1C]" />
               </button>
               <h1 className="text-lg font-bold text-[#251817]">Patient Details</h1>
               <button className="p-2 text-[#605e5a]">
                   <MoreVertical className="w-5 h-5 text-[#8B1C1C]" />
               </button>
            </div>
        </div>

        <div className="absolute top-20 bottom-0 w-full z-10 bg-white rounded-t-[32px] overflow-y-auto px-6 py-6 pb-24 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-start mb-6 pt-4">
                <div>
                   <h2 className="text-xl font-bold text-[#251817] leading-tight">ANC #2 जाँच का<br/>विवरण</h2>
                   <p className="text-sm text-[#605e5a] mt-1 font-bold">10 जुलाई 2026</p>
                </div>
                <span className="px-3 py-1 bg-[#FDF3F3] text-[#8B1C1C] text-xs font-bold rounded-full border border-[#e0bfbc]/20">
                   Routine
                </span>
            </div>

            <div className="space-y-6">
               <Section title="Vitals">
                  <div className="grid grid-cols-2 gap-3">
                     <VitalBox label="BP" value="110/70" unit="mmHg" icon={<Stethoscope className="w-4 h-4" />} />
                     <VitalBox label="Hb" value="11.0" unit="g/dL" icon={<Droplets className="w-4 h-4" />} />
                     <VitalBox label="Weight" value="60" unit="kg" icon={<Weight className="w-4 h-4" />} />
                     <VitalBox label="Temp" value="98.6" unit="°F" icon={<Thermometer className="w-4 h-4" />} />
                  </div>
               </Section>

               <Section title="Clinical Notes">
                 <div className="bg-[#FDF3F3] text-[#8B1C1C] p-4 rounded-2xl text-sm leading-relaxed border border-[#8B1C1C]/10 font-bold">
                   Patient reports mild fatigue. Prescribed IFA tablets. Advised rest and hydration.
                 </div>
               </Section>

               <Section title="Attachments">
                 <div className="flex gap-4">
                    <AttachmentBox />
                    <AttachmentBox />
                 </div>
               </Section>
            </div>
        </div>
    </div>
  );
}

function Section({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[#251817] text-[15px] font-bold mb-3">{title}</h3>
      <div className="h-px bg-[#e0bfbc]/30 w-full mb-4"></div>
      {children}
    </div>
  );
}

function VitalBox({ label, value, unit, icon }: { label: string, value: string, unit: string, icon?: React.ReactNode }) {
  return (
    <div className="border border-[#e0bfbc]/30 rounded-2xl p-3 bg-white shadow-sm flex flex-col justify-center min-h-[80px] shadow-black/5">
       <div className="flex items-center gap-1.5 mb-1.5 text-[#605e5a] text-xs font-bold">
         {icon && <span className="text-[#8B1C1C]/50">{icon}</span>}
         {label}
       </div>
       <div className="flex items-baseline gap-1">
         <span className="text-lg font-bold text-[#251817]">{value}</span>
         <span className="text-xs text-[#605e5a] font-bold">{unit}</span>
       </div>
    </div>
  );
}

function AttachmentBox() {
  return (
    <div className="w-20 h-24 bg-[#FDF3F3] rounded-2xl flex items-center justify-center border border-[#e0bfbc]/30 text-[#8B1C1C] shadow-sm">
      <FileText className="w-6 h-6" />
    </div>
  );
}
