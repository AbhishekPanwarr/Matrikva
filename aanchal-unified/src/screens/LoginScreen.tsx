import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function LoginScreen({ onLogin, onRegister }: { onLogin: () => void; onRegister?: () => void }) {
  const [mobile, setMobile] = useState('');
  const [otpVisible, setOtpVisible] = useState(false);
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      setError('कृपया 10 अंकों का मोबाइल नंबर दर्ज करें');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setOtpVisible(true);
    }, 1500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      setError('कृपया 6 अंकों का OTP दर्ज करें');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] relative flex flex-col items-center overflow-x-hidden overflow-y-auto font-body">
      {/* Red Arc Background */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#690008] text-white w-[150%] h-52 rounded-b-[50%] absolute top-0 -left-[25%] z-0 flex flex-col items-center pt-10"
      >
        <motion.div
          initial={{ scale: 0, y: -20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
          className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg mb-3 overflow-hidden"
        >
          <motion.img
            src="/matrivka-suraksha-app-logo.jpeg"
            alt="Aanchal Logo"
            className="w-full h-full object-cover"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          />
        </motion.div>
        <p className="text-sm font-medium tracking-wide">हर माँ की गिनती, हर शिशु की सुरक्षा</p>
      </motion.div>

      {/* Main Content */}
      <main className="w-full max-w-[448px] px-5 mt-[180px] z-10 flex flex-col pb-8">
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl shadow-lg p-6 border border-[#e0bfbc]"
        >
          <h1 className="text-[#690008] font-black text-[26px] mb-1 font-heading tracking-tight">लॉग इन</h1>
          <p className="text-[#484643] text-sm mb-6 font-medium">अपना मोबाइल नंबर डालें</p>

          <form className="space-y-6" onSubmit={handleLogin}>
            {/* Mobile Number */}
            <div>
              <label className="block text-sm font-bold text-[#251817] mb-2">मोबाइल नंबर</label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-[#484643] font-medium">+91</span>
                <input
                  type="tel"
                  maxLength={10}
                  className="w-full pl-12 pr-4 h-14 bg-white border-2 border-[#e0bfbc] rounded-xl focus:border-[#690008] focus:ring-0 outline-none transition-colors font-body text-base text-[#251817]"
                  placeholder="10 अंकों का नंबर"
                  value={mobile}
                  onChange={(e) => { setMobile(e.target.value.replace(/\D/g, '')); setError(''); }}
                  required
                  disabled={otpVisible}
                />
              </div>
            </div>

            {/* OTP Section */}
            {otpVisible && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <label className="block text-sm font-bold text-[#251817] mb-2">ओटीपी डालें</label>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    maxLength={6}
                    className="w-full px-4 h-14 bg-white border-2 border-[#e0bfbc] rounded-xl focus:border-[#690008] focus:ring-0 outline-none transition-colors tracking-widest text-lg font-body text-[#251817]"
                    placeholder="6 अंकों का ओटीपी"
                    value={otp}
                    onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '')); setError(''); }}
                    required
                  />
                </div>
                <p className="text-xs text-[#484643] mt-2 font-medium">OTP 987654 है (डेमो)</p>
              </motion.div>
            )}

            {error && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[#ba1a1a] text-sm font-bold bg-[#ffdad6] px-3 py-2 rounded-lg"
              >
                {error}
              </motion.p>
            )}

            {!otpVisible ? (
              <motion.button
                type="button"
                onClick={handleSendOtp}
                disabled={isLoading}
                whileTap={{ scale: 0.97 }}
                className={`w-full h-14 bg-[#690008] text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 ${mobile.length !== 10 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    OTP भेजें <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            ) : (
              <motion.button
                type="submit"
                disabled={isLoading}
                whileTap={{ scale: 0.97 }}
                className="w-full h-14 bg-[#690008] text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    लॉग इन करें <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            )}
          </form>

          <div className="mt-8 text-center">
            <button 
              className="text-sm font-bold text-[#690008] hover:underline transition-colors"
              onClick={() => onRegister?.()}
            >
              नया पंजीकरण? यहां क्लिक करें
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
