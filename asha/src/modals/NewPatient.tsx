import { useState } from 'react';
import { Phone, MapPin, User, Calendar, Hash, Droplets, ChevronRight, Check } from 'lucide-react';
import { Button, Input } from '../components/UI';
import BottomSheet from '../components/BottomSheet';
import { motion } from 'motion/react';

interface NewPatientSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const steps = ['बुनियादी', 'विवरण', 'पुष्टि'];

export default function NewPatientSheet({ isOpen, onClose }: NewPatientSheetProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setStep(1);
      onClose();
    }, 2000);
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="नई गर्भवती महिला जोड़ें">
      <div className="px-5 py-4 pb-8">
        {/* Steps */}
        <div className="flex items-center justify-between mb-6 px-2">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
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

        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center py-8"
          >
            <div className="w-16 h-16 bg-[#216e39]/10 rounded-full flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-[#216e39]" />
            </div>
            <h3 className="text-lg font-bold text-[#251817] mb-1">सफलतापूर्वक जोड़ा गया!</h3>
            <p className="text-sm text-[#605e5a] font-medium">रीना देवी को मेरी महिलाएं में जोड़ा गया।</p>
          </motion.div>
        ) : (
          <>
            {step === 1 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-4">
                <Input label="पूरा नाम" placeholder="मरीज़ का पूरा नाम" leftAddon={<User className="w-4 h-4" />} />
                <Input label="मोबाइल नंबर" placeholder="10 अंकों का नंबर" leftAddon="+91" type="tel" />
                <Input label="MTR ID (यदि उपलब्ध हो)" placeholder="MTR-2026-XXX" leftAddon={<Hash className="w-4 h-4" />} />
                <div>
                  <label className="text-sm font-bold text-[#251817] mb-1.5 block">पति/संरक्षक का नाम</label>
                  <input type="text" placeholder="पति का नाम" className="w-full border border-[#e0bfbc]/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-medium text-[#251817]" />
                </div>
                <Button fullWidth onClick={() => setStep(2)} className="mt-4 rounded-2xl">
                  आगे बढ़ें <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-[#251817] mb-1.5 block">LMP (आखिरी मासिक धर्म)</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                    <input type="date" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-medium text-[#251817]" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-bold text-[#251817] mb-1.5 block">EDD (अपेक्षित प्रसव तिथि)</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                    <input type="date" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-medium text-[#251817]" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-bold text-[#251817] mb-1.5 block">गर्भावस्था की अवधि</label>
                  <div className="relative">
                    <Droplets className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                    <select className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-medium text-[#251817] bg-white">
                      <option>पहली तिमाही (0-12 सप्ताह)</option>
                      <option>दूसरी तिमाही (13-27 सप्ताह)</option>
                      <option>तीसरी तिमाही (28-40 सप्ताह)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-bold text-[#251817] mb-1.5 block">पता</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#605e5a]" />
                    <input type="text" placeholder="गाँव, ब्लॉक, जिला" className="w-full border border-[#e0bfbc]/50 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8B1C1C]/20 focus:border-[#8B1C1C]/30 font-medium text-[#251817]" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-2xl">वापस</Button>
                  <Button onClick={() => setStep(3)} className="flex-1 rounded-2xl">
                    आगे बढ़ें <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-4">
                <div className="bg-[#FDFBF9] rounded-2xl p-4 border border-[#e0bfbc]/30">
                  <h3 className="font-bold text-[#251817] mb-3">पुष्टि</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#605e5a] font-medium">नाम:</span>
                      <span className="font-bold text-[#251817]">रीना देवी</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#605e5a] font-medium">मोबाइल:</span>
                      <span className="font-bold text-[#251817]">+91 98765 43210</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#605e5a] font-medium">गर्भावस्था:</span>
                      <span className="font-bold text-[#251817]">28 सप्ताह</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#605e5a] font-medium">EDD:</span>
                      <span className="font-bold text-[#251817]">15 सितंबर 2026</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)} className="flex-1 rounded-2xl">वापस</Button>
                  <Button onClick={handleSubmit} className="flex-1 rounded-2xl">
                    <Check className="w-4 h-4 mr-1" /> सबमिट करें
                  </Button>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </BottomSheet>
  );
}
