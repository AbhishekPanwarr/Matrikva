import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, EyeOff } from 'lucide-react';
import { AuthLayout } from '../components/Layouts';
import { Button } from '../components/UI';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function ForgotPIN() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: phone, 2: otp, 3: new pin, 4: success
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const steps = ['मोबाइल', 'OTP', 'नया पिन'];

  return (
    <AuthLayout>
      <div className="flex flex-col items-center mt-4 mb-8 text-white z-20">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm border border-white/20"
        >
          <Shield className="w-10 h-10 text-white" />
        </motion.div>
        <h1 className="text-2xl font-black mb-2">पिन रीसेट</h1>
        <p className="text-sm font-medium tracking-wide text-white/80">अपना पिन सुरक्षित रूप से बदलें</p>
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        className="bg-white rounded-3xl p-6 w-full shadow-xl z-20"
      >
        {/* Steps */}
        <div className="flex justify-between items-center w-full px-2 mb-6 relative">
          <div className="absolute top-4 left-8 right-8 h-[2px] bg-[#e0bfbc]/30 z-0"></div>
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center relative z-10 gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                step > i + 1 ? 'bg-[#216e39] border-[#216e39] text-white' :
                step === i + 1 ? 'bg-[#8B1C1C] border-[#8B1C1C] text-white' :
                'bg-[#FDFBF9] border-[#e0bfbc] text-[#605e5a]'
              }`}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className={`text-[10px] font-bold ${step === i + 1 ? 'text-[#8B1C1C]' : 'text-[#605e5a]'}`}>{s}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-5">
            <h2 className="text-xl font-bold text-[#251817] mb-1">मोबाइल नंबर दर्ज करें</h2>
            <p className="text-[#605e5a] text-sm font-medium mb-6">OTP भेजने के लिए अपना पंजीकृत मोबाइल नंबर दर्ज करें।</p>
            
            <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">मोबाइल नंबर</label>
              <div className="flex items-center">
                <div className="h-12 px-4 bg-[#FADCDC] text-[#8B1C1C] border border-r-0 border-[#e0bfbc] rounded-l-xl font-bold flex items-center justify-center">
                  +91
                </div>
                <input
                  type="tel"
                  placeholder="10 अंकों का नंबर"
                  className="flex h-12 w-full border border-[#e0bfbc] bg-white px-4 py-2 text-base rounded-r-xl focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/30 focus:border-[#8B1C1C] font-bold text-[#251817]"
                />
              </div>
            </div>
            
            <Button fullWidth onClick={() => setStep(2)} className="rounded-2xl">
              OTP भेजें
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-5">
            <h2 className="text-xl font-bold text-[#251817] mb-1">OTP सत्यापन</h2>
            <p className="text-[#605e5a] text-sm font-medium mb-6">+91 98765 43210 पर 4 अंकों का OTP भेजा गया है।</p>
            
            <div className="flex gap-3 justify-center mb-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`w-14 h-14 border-2 rounded-2xl flex items-center justify-center text-2xl font-bold transition-all ${
                  i === 1 ? 'border-[#8B1C1C] text-[#251817] shadow-md shadow-[#8B1C1C]/10' : 'border-[#e0bfbc]/50 text-[#e0bfbc]'
                }`}>
                  {i === 1 ? '5' : i === 2 ? '8' : '-'}
                </div>
              ))}
            </div>
            
            <p className="text-sm text-[#605e5a] text-center font-medium">
              OTP नहीं मिला? <button className="text-[#8B1C1C] font-bold hover:underline">पुनः भेजें</button>
            </p>
            
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-2xl">वापस</Button>
              <Button onClick={() => setStep(3)} className="flex-1 rounded-2xl">सत्यापित करें</Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-5">
            <h2 className="text-xl font-bold text-[#251817] mb-1">नया पिन सेट करें</h2>
            <p className="text-[#605e5a] text-sm font-medium mb-6">4 अंकों का नया पिन दर्ज करें।</p>
            
            <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">नया पिन</label>
              <div className="relative">
                <input
                  type={showPin ? "text" : "password"}
                  placeholder="••••"
                  maxLength={4}
                  className="flex h-12 w-full border border-[#e0bfbc] bg-white px-4 py-2 text-base rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/30 focus:border-[#8B1C1C] font-bold text-[#251817] text-center tracking-[0.5em]"
                />
                <button 
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#605e5a]"
                >
                  {showPin ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-bold text-[#251817] mb-1.5 block">पिन की पुष्टि करें</label>
              <div className="relative">
                <input
                  type={showConfirmPin ? "text" : "password"}
                  placeholder="••••"
                  maxLength={4}
                  className="flex h-12 w-full border border-[#e0bfbc] bg-white px-4 py-2 text-base rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/30 focus:border-[#8B1C1C] font-bold text-[#251817] text-center tracking-[0.5em]"
                />
                <button 
                  onClick={() => setShowConfirmPin(!showConfirmPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#605e5a]"
                >
                  {showConfirmPin ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1 rounded-2xl">वापस</Button>
              <Button onClick={() => setStep(4)} className="flex-1 rounded-2xl">पिन बदलें</Button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center py-8">
            <div className="w-20 h-20 bg-[#216e39]/10 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-[#216e39]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#251817] mb-2">पिन सफलतापूर्वक बदला गया!</h3>
            <p className="text-sm text-[#605e5a] font-medium mb-6">अब आप नए पिन से लॉग इन कर सकते हैं।</p>
            <Button fullWidth onClick={() => navigate('/login')} className="rounded-2xl">
              लॉग इन पर जाएं
            </Button>
          </motion.div>
        )}
      </motion.div>

      <div className="mt-8 z-20">
        <p className="text-[#605e5a] text-sm font-medium">
          <Link to="/login" className="text-[#8B1C1C] font-bold hover:underline flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> लॉग इन पर वापस जाएं
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
