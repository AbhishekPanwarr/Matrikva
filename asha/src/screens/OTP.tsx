import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/Layouts';
import { Button } from '../components/UI';
import { motion } from 'motion/react';

export default function OTP() {
  const navigate = useNavigate();

  return (
    <AuthLayout className="justify-center">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="bg-white rounded-3xl md:rounded-3xl p-6 w-full shadow-xl z-20 flex flex-col items-center mt-32 relative"
      >
        <div className="w-12 h-1.5 bg-[#e0bfbc]/50 rounded-full mx-auto mb-6"></div>
        
        <h1 className="text-xl font-bold text-[#251817] mb-2">OTP सत्यापन</h1>
        <p className="text-[#605e5a] text-center mb-8 text-sm font-medium">
          +91 98765 43210 पर 4 अंकों का OTP<br/>भेजा गया है
        </p>

        <div className="flex gap-4 justify-center mb-8">
          {[1, 2, 3, 4].map((i) => (
            <motion.div 
              key={i} 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`w-14 h-14 border-2 rounded-2xl flex items-center justify-center text-2xl font-bold transition-all ${i === 1 ? 'border-[#8B1C1C] text-[#251817] shadow-md shadow-[#8B1C1C]/10' : 'border-[#e0bfbc]/50 text-[#e0bfbc]'}`}
            >
              {i === 1 ? '5' : i === 2 ? '8' : '-'}
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-sm text-[#605e5a] mb-8 font-medium">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
          <span>00:28</span>
          <span className="w-1 h-1 bg-[#605e5a] rounded-full"></span>
          <button className="text-[#8B1C1C] font-bold hover:underline">पुन: भेजें</button>
        </div>

        <Button fullWidth onClick={() => navigate('/aadhar')} className="rounded-2xl">
          सत्यापित करें
        </Button>
      </motion.div>
    </AuthLayout>
  );
}
