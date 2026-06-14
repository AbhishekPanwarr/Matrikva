import { useState, useEffect, useRef } from 'react';
import { X, Heart, Plus, Minus, RotateCcw, Clock, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function KickCounterModal({ closeModal }: { closeModal: () => void }) {
  const [kicks, setKicks] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [sessionHistory, setSessionHistory] = useState<{time: string; kicks: number; duration: string}[]>([
    { time: 'सुबह 9:30', kicks: 8, duration: '45 मिनट' },
    { time: 'दोपहर 2:15', kicks: 12, duration: '32 मिनट' },
  ]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setElapsed(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleKick = () => {
    if (!isActive) setIsActive(true);
    setKicks(prev => prev + 1);
  };

  const handleReset = () => {
    if (kicks > 0) {
      const now = new Date();
      const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
      setSessionHistory(prev => [{ time: timeStr, kicks, duration: formatTime(elapsed) }, ...prev]);
    }
    setKicks(0);
    setElapsed(0);
    setIsActive(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeModal}
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-[28px] overflow-hidden flex flex-col shadow-2xl mx-4 relative z-10 max-h-[90vh]"
      >
        <div className="bg-white p-5 flex justify-between items-center border-b border-[#e0bfbc]/30">
          <h2 className="text-xl font-black text-[#690008] tracking-tight font-heading">Kick Counter</h2>
          <button 
            onClick={closeModal}
            className="p-2 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors"
          >
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {/* Timer & Counter */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white px-5 py-2.5 rounded-xl border border-[#e0bfbc]/50 mb-6">
              <Clock size={18} className="text-[#690008]" />
              <span className="font-mono text-xl font-bold text-[#251817]">{formatTime(elapsed)}</span>
            </div>
            
            <div className="relative w-52 h-52 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-[8px] border-[#f5dddb]" />
              <motion.div 
                className="absolute inset-0 rounded-full border-[8px] border-[#690008]"
                style={{ borderTopColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: 'transparent' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={kicks}
                      initial={{ scale: 1.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="text-7xl font-black text-[#690008] font-heading"
                    >
                      {kicks}
                    </motion.div>
                  </AnimatePresence>
                  <p className="text-[#484643] font-medium text-sm mt-1">किक्स गिनी</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center mb-4">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleKick}
                className="w-20 h-20 bg-[#690008] rounded-full flex items-center justify-center shadow-lg shadow-[#690008]/30"
              >
                <Heart size={36} className="text-white" fill="white" />
              </motion.button>
            </div>
            <p className="text-[#484643] text-sm font-medium mb-6">किक महसूस होने पर बटन दबाएं</p>

            <div className="flex gap-3 justify-center">
              <button 
                onClick={() => setKicks(Math.max(0, kicks - 1))}
                className="w-12 h-12 bg-white border-2 border-[#e0bfbc] rounded-full flex items-center justify-center hover:bg-[#f5f0eb] transition-colors"
              >
                <Minus size={20} className="text-[#484643]" />
              </button>
              <button 
                onClick={handleReset}
                className="w-12 h-12 bg-white border-2 border-[#e0bfbc] rounded-full flex items-center justify-center hover:bg-[#f5f0eb] transition-colors"
              >
                <RotateCcw size={20} className="text-[#484643]" />
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="bg-[#ffdad6]/30 rounded-2xl p-4 mb-6 border border-[#ba1a1a]/10">
            <div className="flex items-start gap-3">
              <Activity size={18} className="text-[#ba1a1a] mt-0.5 shrink-0" />
              <p className="text-sm text-[#484643] leading-relaxed font-medium">
                2 घंटे में कम से कम 10 किक्स महसूस होना चाहिए। यदि कम हो तो तुरंत डॉक्टर से संपर्क करें।
              </p>
            </div>
          </div>

          {/* History */}
          <div>
            <h3 className="font-black text-[#251817] text-[16px] mb-3 tracking-wide font-heading">इतिहास</h3>
            <div className="space-y-2">
              {sessionHistory.map((session, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-[#e0bfbc]/50 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#f5dddb] rounded-xl flex items-center justify-center">
                      <Heart size={18} className="text-[#690008]" />
                    </div>
                    <div>
                      <p className="font-bold text-[#251817] text-sm">{session.kicks} किक्स</p>
                      <p className="text-xs text-[#484643]">{session.time}</p>
                    </div>
                  </div>
                  <span className="text-sm text-[#484643] font-medium">{session.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
