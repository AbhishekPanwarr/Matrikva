import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Eye, Calendar, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { Button } from '../components/UI';
import { motion } from 'motion/react';

export default function RiskResult() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5f0eb] flex flex-col font-sans pb-20 md:max-w-md w-full mx-auto shadow-xl relative h-[100dvh] overflow-hidden">
        {/* Grey Background Header Area matching the screenshot (very large grey area) */}
        <div className="h-1/2 bg-[#A89F9A] w-full absolute top-0 z-0"></div>

        {/* Modal-like Card sliding up */}
        <div className="absolute top-[40%] bottom-0 w-full z-10 bg-white rounded-t-3xl overflow-y-auto shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
            {/* Orange border on top */}
            <div className="w-full h-1.5 bg-[#C9A227] rounded-t-3xl absolute top-0 -mt-0.5"></div>
            
            <div className="px-6 py-6 pb-24 space-y-6">
                
                {/* Header */}
                <div className="flex gap-3 items-start">
                    <div className="w-12 h-12 bg-[#C9A227]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-7 h-7 text-[#C9A227]" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-[#251817] leading-tight">जोखिम मूल्यांकन परिणाम</h1>
                        <p className="text-[#605e5a] mt-1 font-bold">रीना देवी</p>
                    </div>
                </div>

                {/* Risk Box */}
                <div className="border border-[#C9A227]/30 bg-[#FFFDF2] rounded-2xl p-4 shadow-sm relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C9A227]"></div>
                    <h2 className="text-lg font-bold text-[#8B6914] mb-2">पीला फ्लैग - मध्यम जोखिम</h2>
                    <p className="text-[#251817] font-bold">स्थिति: मध्यम एनीमिया (Hb 9.5)</p>
                </div>

                {/* Recommendations */}
                <div>
                   <h3 className="text-[#605e5a] text-sm font-bold mb-3">अनुशंसित कार्रवाइयां</h3>
                   
                   <div className="space-y-3">
                      <ActionItem 
                         icon={<Eye className="w-5 h-5 text-[#C9A227]" />}
                         text="निगरानी बढ़ाएं"
                      />
                      <ActionItem 
                         icon={<Calendar className="w-5 h-5 text-[#C9A227]" />}
                         text="अगली विज़िट 2 सप्ताह में"
                      />
                      <ActionItem 
                         icon={<Phone className="w-5 h-5 text-[#C9A227]" />}
                         text="कॉल सेंटर फ़ॉलो-अप"
                      />
                   </div>
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="fixed bottom-0 md:max-w-md w-full bg-white border-t border-[#e0bfbc]/30 p-4 flex gap-3 z-30 pb-safe pb-8 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
               <Button onClick={() => navigate('/dashboard')} variant="outline" className="flex-1 bg-white border-[#8B1C1C] text-[#8B1C1C] hover:bg-[#FDFBF9] h-12 rounded-2xl">
                   बाद में
               </Button>
               <Button onClick={() => navigate('/dashboard')} className="flex-[1.5] bg-[#C9A227] hover:bg-[#B8960B] border-none text-[#251817] h-12 shadow-sm rounded-2xl">
                   निगरानी शुरू करें
               </Button>
            </div>
        </div>
    </div>
  );
}

function ActionItem({ icon, text }: { icon: React.ReactNode, text: string }) {
    return (
        <div className="border border-[#e0bfbc]/30 bg-[#FDFBF9] rounded-2xl p-3 py-3.5 flex items-center gap-3 shadow-sm">
            <div className="flex-shrink-0 text-[#C9A227] opacity-80">
               {icon}
            </div>
            <p className="text-[#251817] font-bold">{text}</p>
        </div>
    );
}
