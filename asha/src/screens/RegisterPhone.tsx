import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/Layouts';
import { Button, Input, Steps } from '../components/UI';
import { motion } from 'motion/react';
export default function RegisterPhone() {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <div className="flex flex-col items-center mt-2 mb-6 text-white z-20">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-16 h-16 flex items-end justify-center mb-3 rounded-2xl overflow-hidden border border-white/30"
        >
          <img src="/matrivka-suraksha-app-logo.jpeg" alt="Matritva Suraksha" className="w-full h-full object-cover" />
        </motion.div>
        <h1 className="text-2xl font-black mb-1">आँचल</h1>
        <p className="text-sm font-medium tracking-wide text-white/80">हर माँ की गिनती, हर शिशु का सुरक्षा</p>
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        className="bg-white rounded-3xl p-6 w-full shadow-xl z-20 flex flex-col items-center text-center"
      >
        <h2 className="text-2xl font-bold text-[#251817] mb-1">आशा पंजीकरण</h2>
        <p className="text-[#605e5a] mb-8 text-sm font-medium">अपना विवरण भरें</p>

        <Steps steps={['मोबाइल', 'पहचान', 'पिन']} currentStep={1} />

        <div className="w-full text-left space-y-2 mt-4">
          <Input 
            label="मोबाइल नंबर दर्ज करें"
            placeholder="10 अंकों का नंबर"
            leftAddon="+91"
            type="tel"
          />
          <p className="text-sm text-[#605e5a] text-center mt-2 font-medium">हम सत्यापन के लिए एक OTP भेजेंगे।</p>
        </div>

        <Button fullWidth onClick={() => navigate('/otp')} className="mt-8 flex items-center justify-center gap-2 rounded-2xl">
          OTP भेजें <span className="text-xl">→</span>
        </Button>
      </motion.div>
      
      <div className="mt-auto mb-4 z-20 pt-8">
         <p className="text-[#605e5a] text-sm font-medium">
           पहले से पंजीकृत हैं? <Link to="/login" className="text-[#8B1C1C] font-bold hover:underline">लॉग इन करें</Link>
         </p>
      </div>
    </AuthLayout>
  );
}
