import { Link, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { Button, Steps } from '../components/UI';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function SetPin() {
  const navigate = useNavigate();
  const [pin1, setPin1] = useState<string[]>(['', '', '', '']);
  const [pin2, setPin2] = useState<string[]>(['', '', '', '']);

  const PinDots = ({ filled, length = 4 }: { filled: number, length?: number }) => (
    <div className="flex gap-4 justify-center">
      {Array.from({ length }).map((_, i) => (
        <div key={i} className={cn(
          "w-4 h-4 rounded-full transition-all duration-300",
          i < filled ? "bg-[#8B1C1C] scale-100" : "bg-[#e0bfbc]/50 scale-75"
        )} />
      ))}
    </div>
  );

  return (
    <MainLayout headerClassName="bg-[#8B1C1C]" hideBottomNav>
      <div className="bg-[#8B1C1C] px-4 pt-10 pb-[120px] text-center flex flex-col items-center text-white relative">
        <div className="flex items-center justify-center gap-2 mb-2 font-bold text-2xl">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/30">
            <img src="/matrivka-suraksha-app-logo.jpeg" alt="Matritva Suraksha" className="w-full h-full object-cover" />
          </div>
          <h1>आँचल</h1>
        </div>
        <p className="text-white/80 font-medium">आशा पंजीकरण</p>
      </div>

      <div className="px-4 -mt-24 relative z-10 w-full mb-8 flex-1 flex flex-col">
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <Steps steps={['बुनियादी', 'आधार', 'पिन']} currentStep={3} />

          <div className="text-center mt-6 mb-8">
            <h2 className="text-2xl font-bold text-[#251817] mb-2">सुरक्षा पिन सेट करें</h2>
            <p className="text-[#605e5a] text-sm px-4 font-medium">अपने खाते को सुरक्षित रखने के लिए 4 अंकों का नया पिन दर्ज करें।</p>
          </div>

          <div className="space-y-6">
            <div>
               <label className="text-sm font-semibold text-[#251817] mb-3 block">नया पिन <span className="text-[#8B1C1C]">*</span></label>
               <div className="border-2 border-[#e0bfbc]/50 rounded-2xl px-8 py-4 bg-[#FDFBF9]">
                  <PinDots filled={2} />
               </div>
            </div>

            <div>
               <label className="text-sm font-semibold text-[#251817] mb-3 block">पिन की पुष्टि करें <span className="text-[#8B1C1C]">*</span></label>
               <div className="border-2 border-[#e0bfbc]/50 rounded-2xl px-8 py-4 bg-[#FDFBF9]">
                  <PinDots filled={2} />
               </div>
            </div>

            <Button fullWidth onClick={() => navigate('/success')} className="mt-8 flex items-center justify-center gap-2 rounded-2xl">
              पंजीकरण करें <span className="text-xl">→</span>
            </Button>
          </div>
        </div>
        
        <div className="mt-auto pt-8 pb-4 text-center">
            <p className="text-[#605e5a] text-sm font-medium">
            समस्या आ रही है? <Link to="#" className="text-[#8B1C1C] font-bold hover:underline">सहायता प्राप्त करें</Link>
            </p>
        </div>
      </div>
    </MainLayout>
  );
}

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}
