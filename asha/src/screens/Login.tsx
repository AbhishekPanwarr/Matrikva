import { Link, useNavigate } from 'react-router-dom';
import { EyeOff, Eye, Shield, AlertCircle } from 'lucide-react';
import { AuthLayout } from '../components/Layouts';
import { Button, Input } from '../components/UI';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function Login() {
  const navigate = useNavigate();
  const [showPin, setShowPin] = useState(false);
  const [mobile, setMobile] = useState('');
  const [pin, setPin] = useState('');
  const [errors, setErrors] = useState<{ mobile?: string; pin?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: { mobile?: string; pin?: string } = {};
    if (!mobile || mobile.length < 10) {
      newErrors.mobile = 'कृपया 10 अंकों का मोबाइल नंबर दर्ज करें';
    }
    if (!pin || pin.length < 4) {
      newErrors.pin = 'कृपया 4 अंकों का पिन दर्ज करें';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (!validate()) return;
    setIsSubmitting(true);
    // Simulate login delay
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <AuthLayout>
      {/* Top Header Text */}
      <div className="flex flex-col items-center mt-4 mb-8 text-white z-20">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-sm border border-white/20 overflow-hidden"
        >
          <img src="/matrivka-suraksha-app-logo.jpeg" alt="Matritva Suraksha" className="w-full h-full object-cover" />
        </motion.div>
        <h1 className="text-2xl font-black mb-2">आँचल</h1>
        <p className="text-sm font-medium tracking-wide text-white/80">हर माँ की गिनती, हर शिशु का सुरक्षा</p>
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        className="bg-white rounded-3xl p-6 w-full shadow-xl z-20"
      >
        <h2 className="text-2xl font-bold text-[#251817] mb-1">आशा लॉग इन</h2>
        <p className="text-[#605e5a] mb-8 text-sm font-medium">अपना मोबाइल नंबर और पिन डालें</p>

        <div className="space-y-5">
          <div>
            <Input 
              label="मोबाइल नंबर"
              placeholder="10 अंकों का नंबर"
              leftAddon="+91"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              error={errors.mobile}
            />
            {errors.mobile && (
              <p className="text-xs text-[#8B1C1C] font-medium mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.mobile}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
               <label className="text-sm font-bold text-[#251817]">पिन</label>
               <Link to="/forgot-pin" className="text-sm text-[#8B1C1C] font-bold hover:underline">पिन भूल गए?</Link>
            </div>
            <div className="relative">
              <input
                type={showPin ? "text" : "password"}
                placeholder="••••"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className={`flex h-12 w-full border bg-white px-4 py-2 text-base rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1C1C]/30 focus-visible:border-[#8B1C1C] text-center tracking-[0.5em] font-bold text-[#251817] ${
                  errors.pin ? 'border-[#8B1C1C]' : 'border-[#e0bfbc]'
                }`}
              />
              <button 
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#605e5a]"
              >
                {showPin ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>
            {errors.pin && (
              <p className="text-xs text-[#8B1C1C] font-medium mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.pin}
              </p>
            )}
          </div>

          <Button 
            fullWidth 
            onClick={handleLogin} 
            disabled={isSubmitting}
            className="mt-4 flex items-center justify-center gap-2 rounded-2xl"
          >
            {isSubmitting ? (
              <span className="animate-spin inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
            ) : (
              <>लॉग इन <span className="text-xl">→</span></>
            )}
          </Button>
        </div>
      </motion.div>
      
      <div className="mt-8 z-20">
         <p className="text-[#605e5a] text-sm font-medium">
           नया खाता बनाएं? <Link to="/register" className="text-[#8B1C1C] font-bold hover:underline">पंजीकरण करें</Link>
         </p>
      </div>
    </AuthLayout>
  );
}
