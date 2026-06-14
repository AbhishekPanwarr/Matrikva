import { useState } from 'react';
import { X, ArrowRight, ArrowLeft, CheckCircle, AlertTriangle, Plus, PhoneCall, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const questions = [
  {
    id: 1,
    question: 'मैं अपने आप में खुश महसूस करने में सक्षम हूँ',
    options: [
      { label: 'हमेशा', value: 0 },
      { label: 'ज़्यादातर', value: 1 },
      { label: 'कभी-कभी', value: 2 },
      { label: 'कभी नहीं', value: 3 },
    ],
  },
  {
    id: 2,
    question: 'मैं आसानी से हँस सकती हूँ और चीज़ों के उजले पहलू को देख सकती हूँ',
    options: [
      { label: 'हमेशा', value: 0 },
      { label: 'ज़्यादातर', value: 1 },
      { label: 'कभी-कभी', value: 2 },
      { label: 'कभी नहीं', value: 3 },
    ],
  },
  {
    id: 3,
    question: 'क्या पिछले 7 दिनों में आप अक्सर उदास या निराश महसूस करती रही हैं?',
    options: [
      { label: 'हाँ, अक्सर', value: 3 },
      { label: 'कभी-कभी', value: 1 },
      { label: 'बिल्कुल नहीं', value: 0 },
    ],
  },
];

export default function EpdsScreeningModal({ closeModal }: { closeModal: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [direction, setDirection] = useState(1);

  const handleAnswer = (value: number) => {
    setAnswers(prev => ({ ...prev, [questions[currentQuestion].id]: value }));
    
    if (currentQuestion < questions.length - 1) {
      setDirection(1);
      setTimeout(() => setCurrentQuestion(prev => prev + 1), 300);
    } else {
      setTimeout(() => setShowResult(true), 500);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setDirection(-1);
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const isHighRisk = totalScore >= 10;

  if (showResult) {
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
          className="bg-[#f5f0eb] w-full max-w-[448px] rounded-[28px] overflow-hidden flex flex-col shadow-2xl h-[85vh] relative z-10"
        >
          <div className="flex items-center p-4 border-b border-[#e0bfbc] bg-white sticky top-0">
            <button onClick={closeModal} className="p-2 -ml-2 rounded-full hover:bg-[#f5f0eb] transition-colors">
              <ArrowLeft className="text-[#251817]" size={24} />
            </button>
            <h1 className="flex-1 text-center text-xl font-black text-[#690008] tracking-wide pr-6 font-heading">EPDS परिणाम</h1>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col p-6 items-center text-center">
            
            <div className="mt-6 mb-8">
              {!isHighRisk ? (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-36 h-36 bg-[#e8f5e9] rounded-full flex items-center justify-center"
                >
                  <div className="w-28 h-28 bg-[#2e7d32] rounded-full flex items-center justify-center text-white shadow-xl shadow-[#2e7d32]/20">
                    <CheckCircle size={56} className="stroke-[2.5px]" />
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-36 h-36 bg-[#ffdad6]/50 rounded-full flex items-center justify-center"
                >
                  <div className="w-28 h-28 bg-white border-[5px] border-[#ba1a1a] rounded-full flex items-center justify-center shadow-xl shadow-[#ba1a1a]/10">
                    <div className="bg-[#ffdad6] p-3 rounded-2xl">
                      <AlertTriangle size={40} className="text-[#ba1a1a] stroke-[2.5px]" />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-4xl font-black text-[#251817] mb-2 tracking-tight font-heading">आपका स्कोर: <span className={isHighRisk ? 'text-[#ba1a1a]' : 'text-[#690008]'}>{totalScore}</span>/30</h2>
              <h3 className={`text-xl font-black mb-8 tracking-wide font-heading ${isHighRisk ? 'text-[#ba1a1a]' : 'text-[#2e7d32]'}`}>
                {isHighRisk ? 'आपको सहायता की आवश्यकता हो सकती है' : 'आपका परिणाम सामान्य है'}
              </h3>
              
              <div className={`rounded-3xl p-6 mb-auto shadow-sm mx-2 ${isHighRisk ? 'bg-[#ffdad6]/50 border border-[#ba1a1a]/20' : 'bg-[#e8f5e9]/50 border border-[#2e7d32]/20'}`}>
                <p className={`leading-relaxed font-bold text-[15px] ${isHighRisk ? 'text-[#ba1a1a]' : 'text-[#2e7d32]'}`}>
                  {isHighRisk 
                    ? 'आपका स्कोर इंगित करता है कि आप मानसिक तनाव महसूस कर रही हैं। यह सामान्य है और सहायता उपलब्ध है। आप अकेली नहीं हैं।'
                    : 'आप अच्छा महसूस कर रही हैं। गर्भावस्था के दौरान थोड़ा उतार-चढ़ाव सामान्य है। अपनी सेहत का ध्यान रखें और खुश रहें।'
                  }
                </p>
              </div>
            </motion.div>

            <div className="w-full space-y-4 mt-12 pb-4">
              {isHighRisk ? (
                <>
                  <a 
                    href="tel:108"
                    className="w-full bg-[#690008] active:bg-[#8b1a1a] text-white font-black py-4.5 rounded-2xl text-[17px] flex items-center justify-center gap-3 shadow-lg shadow-[#690008]/20 transition-all block text-center"
                  >
                    <PhoneCall size={22} fill="white" /> काउंसलर से अभी बात करें
                  </a>
                  <button 
                    onClick={closeModal}
                    className="w-full bg-white border-[3px] border-[#690008] text-[#690008] font-black py-4 rounded-2xl text-[17px] flex items-center justify-center gap-3 shadow-sm hover:bg-[#f5f0eb]"
                  >
                    <AlertTriangle size={22} className="stroke-[2.5px]" /> ASHA दीदी को सूचित करें
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={closeModal}
                    className="w-full bg-[#690008] active:bg-[#8b1a1a] text-white font-black py-4.5 rounded-2xl text-lg shadow-lg shadow-[#690008]/20 transition-all"
                  >
                    टिप्स देखें
                  </button>
                  <button 
                    onClick={closeModal}
                    className="w-full bg-white border-[3px] border-[#690008] text-[#690008] font-black py-4 rounded-2xl text-lg shadow-sm hover:bg-[#f5f0eb]"
                  >
                    ASHA दीदी से बात करें
                  </button>
                  <p className="text-[13px] text-[#484643] pt-3 font-medium leading-relaxed">यह स्क्रीनिंग केवल जानकारी के लिए है। यदि आप अधिक उदास महसूस करें, तो कृपया डॉक्टर से मिलें।</p>
                </>
              )}
            </div>
          </div>
          
          {isHighRisk && (
            <div className="bg-[#ffdad6]/50 p-5 flex items-center justify-between border-t border-[#ba1a1a]/20">
              <div className="flex items-center gap-3.5">
                <div className="bg-[#ba1a1a] text-white p-2.5 rounded-xl shadow-md">
                  <Plus size={24} className="stroke-[3px]" />
                </div>
                <div>
                  <p className="font-black text-[#251817] text-[15px] tracking-wide font-heading">आपात स्थिति के लिए</p>
                  <p className="text-[13px] text-[#ba1a1a] font-bold">तुरंत एम्बुलेंस बुलाएं</p>
                </div>
              </div>
              <a href="tel:108" className="bg-[#ba1a1a] active:bg-[#93000a] text-white font-black py-3 px-5 rounded-xl text-[15px] shadow-lg shadow-[#ba1a1a]/20 transition-all block">
                108 डायल करें
              </a>
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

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
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-[28px] overflow-hidden flex flex-col shadow-2xl h-[85vh] relative z-10"
      >
        
        <div className="bg-white px-5 py-4 flex justify-between items-center border-b border-[#e0bfbc]/30">
          <h2 className="text-lg font-black text-[#251817] tracking-wide font-heading">EPDS स्क्रीनिंग</h2>
          <button onClick={closeModal} className="p-2 hover:bg-[#f5f0eb] rounded-full transition-colors">
            <X size={20} className="text-[#484643]" />
          </button>
        </div>

        <div className="bg-white px-5 py-3 border-b border-[#e0bfbc]">
          <div className="flex items-center gap-4 text-sm font-bold text-[#690008]">
            <span className="shrink-0 tracking-wide font-heading">प्रश्न {currentQuestion + 1} / {questions.length}</span>
            <div className="flex-1 h-2.5 bg-[#f5dddb] rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#690008] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={currentQuestion}
            initial={{ x: direction * 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 p-6 overflow-y-auto flex flex-col justify-center bg-[#f5f0eb]"
          >
            <h3 className="text-[26px] font-black text-center text-[#251817] mb-4 leading-tight tracking-tight font-heading">
              {question.question}
            </h3>
            <p className="text-center text-[#484643] mb-10 font-medium leading-relaxed">
              कृपया वह विकल्प चुनें जो आपकी वर्तमान स्थिति को सबसे अच्छी तरह दर्शाता हो।
            </p>

            <div className="space-y-4">
              {question.options.map((option, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full text-left p-5 rounded-2xl border-2 border-[#e0bfbc] text-[#251817] font-bold text-lg bg-white hover:bg-[#f5dddb] hover:border-[#690008]/30 focus:border-[#690008] focus:bg-[#f5dddb] transition-all shadow-sm"
                >
                  {option.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="bg-white p-5 border-t border-[#e0bfbc] flex justify-between items-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
          <button 
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            className={`text-[#484643] font-bold flex items-center gap-1.5 transition-colors ${currentQuestion === 0 ? 'opacity-30' : 'hover:text-[#251817]'}`}
          >
            <ArrowLeft size={18} className="stroke-[2.5px]"/> पिछला
          </button>
          <div className="text-sm text-[#484643] font-medium">
            {currentQuestion + 1} / {questions.length}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
