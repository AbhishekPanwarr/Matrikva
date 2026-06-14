import { useNavigate } from 'react-router-dom';
import { MapPin, IdCard, ChevronDown } from 'lucide-react';
import { MainLayout } from '../components/Layouts';
import { Button, Steps } from '../components/UI';
import { motion } from 'motion/react';

export default function Aadhar() {
  const navigate = useNavigate();

  return (
    <MainLayout headerClassName="bg-[#8B1C1C]" hideBottomNav>
      <div className="bg-[#8B1C1C] px-4 pt-12 pb-[120px] text-center text-white relative">
        <div className="flex items-center justify-center gap-2 mb-2 font-bold text-2xl">
          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/30">
            <img src="/matrivka-suraksha-app-logo.jpeg" alt="Matritva Suraksha" className="w-full h-full object-cover" />
          </div>
          <h1>मातृत्व सुरक्षा</h1>
        </div>
        <p className="text-white/80 font-medium">आशा पंजीकरण</p>
      </div>

      <div className="px-4 -mt-24 relative z-10 w-full mb-8">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="bg-white rounded-3xl p-6 shadow-xl"
        >
          <Steps steps={['विवरण', 'पहचान', 'बैंक']} currentStep={2} />

          <h2 className="text-xl font-bold text-[#251817] mt-2 mb-1">पहचान विवरण</h2>
          <p className="text-[#605e5a] text-sm mb-6 font-medium">कृपया अपना स्थान और आधार विवरण दर्ज करें।</p>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-[#251817] mb-1.5 block">आधार नंबर <span className="text-[#8B1C1C]">*</span></label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#605e5a]">
                  <IdCard className="w-5 h-5" />
                </div>
                <input type="text" placeholder="XXXX XXXX 1234" className="w-full pl-10 pr-4 py-3 border border-[#e0bfbc]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/30 focus:border-[#8B1C1C] text-[#251817] font-medium" />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-[#251817] mb-1.5 block">राज्य <span className="text-[#8B1C1C]">*</span></label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#605e5a]">
                  <MapPin className="w-5 h-5" />
                </div>
                <input type="text" value="उत्तर प्रदेश" readOnly className="w-full pl-10 pr-10 py-3 bg-[#FDF3F3] border border-[#8B1C1C]/20 text-[#251817] font-medium rounded-xl focus:outline-none" />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#605e5a] w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-[#251817] mb-1.5 block">जिला <span className="text-[#8B1C1C]">*</span></label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#605e5a]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                </div>
                <select className="w-full pl-10 pr-10 py-3 border border-[#e0bfbc]/50 rounded-xl appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/30 focus:border-[#8B1C1C] text-[#251817] font-medium">
                  <option value="" disabled selected>जिला चुनें</option>
                  <option value="lko">Lucknow</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#605e5a] w-5 h-5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-[#251817] mb-1.5 block">ब्लॉक / तहसील <span className="text-[#8B1C1C]">*</span></label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#605e5a]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                </div>
                <select className="w-full pl-10 pr-10 py-3 border border-[#e0bfbc]/50 rounded-xl appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/30 focus:border-[#8B1C1C] text-[#251817] font-medium">
                  <option value="" disabled selected>ब्लॉक चुनें</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#605e5a] w-5 h-5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-[#251817] mb-1.5 block">गाँव / वार्ड <span className="text-[#8B1C1C]">*</span></label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#605e5a]">
                  <MapPin className="w-5 h-5" />
                </div>
                <input type="text" placeholder="गाँव या वार्ड का नाम दर्ज करें" className="w-full pl-10 pr-4 py-3 border border-[#e0bfbc]/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/30 focus:border-[#8B1C1C] text-[#251817] font-medium" />
              </div>
            </div>
            
            <div className="pt-4 flex justify-end">
              <Button onClick={() => navigate('/set-pin')} className="flex items-center gap-2 !w-max rounded-2xl">
                आगे बढ़ें <span className="text-xl">→</span>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
}
