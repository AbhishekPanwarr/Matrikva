import { useState, useRef, useEffect } from 'react';
import { X, Send, User, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getStoredUserData, getStoredPregnancyData, getBabySizeText } from '../types';

interface ChatMessage {
  id: number;
  role: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

function generateBotResponses() {
  const userData = getStoredUserData();
  const pregData = getStoredPregnancyData();
  const name = userData?.name?.split(' ')[0] || 'माता';
  const weeks = pregData?.weeks || 28;
  const edd = pregData?.edd || '15 सितम्बर 2026';
  const bp = pregData?.bp || '118/76';
  const hb = pregData?.hb?.toFixed(1) || '10.2';
  const nextAnc = pregData?.nextAncDate || '3 अगस्त 2026';
  const ancDone = pregData?.ancCompleted || 2;
  const ancTotal = pregData?.ancTotal || 4;
  const birthDone = pregData?.birthPlanCompleted || 4;
  const birthTotal = pregData?.birthPlanTotal || 7;
  const babySize = getBabySizeText(weeks);
  
  return {
    'default': `नमस्ते! मैं आंचल आपकी सहायक हूँ। मैं आपको गर्भावस्था, स्वास्थ्य और योजनाओं के बारे में जानकारी दे सकती हूँ। आप क्या जानना चाहेंगी?`,
    'hello': `नमस्ते ${name} जी! मैं आपकी कैसे सहायता कर सकती हूँ? आज आपका ${weeks}वाँ सप्ताह चल रहा है! 🌸`,
    'hi': `नमस्ते! मैं आंचल आपकी सहायक हूँ। आप कैसी हैं?`,
    'namaste': `नमस्ते ${name} जी! आज आप कैसी महसूस कर रही हैं?`,
    'swasthya': `आपका स्वास्थy बहुत महत्वपूर्ण है! आज आपका BP ${bp} है और Hb ${hb} g/dL। आयरन की गोलियां नियमित रूप से लेती रहें। पालक, चुकंदर और गुड़ ज़रूर खाएं।`,
    'health': `आपका स्वास्थy बहुत महत्वपूर्ण है! आज आपका BP ${bp} है और Hb ${hb} g/dL। आयरन की गोलियां नियमित रूप से लेती रहें। पालक, चुकंदर और गुड़ ज़रूर खाएं।`,
    'sehat': `आपकी सेहत ठीक है! Hb ${hb} है। आयरन युक्त खाद्य पदार्थ ज़्यादा खाएं। अगली ANC जाँच ${nextAnc} को है।`,
    'khana': `इस समय आपको प्रोटीन, आयरन और कैल्शियम युक्त आहार लेना चाहिए। दाल, दूध, पालक, अंडे, और Seasonal फल खाएं। Junk food और बाहर का खाना कम करें।`,
    'food': `इस समय आपको प्रोटीन, आयरन और कैल्शियम युक्त आहार लेना चाहिए। दाल, दूध, पालक, अंडे, और Seasonal फल खाएं। Junk food और बाहर का खाना कम करें।`,
    'yojana': `आपकी योजनाएं: जननी सुरक्षा (₹6,000 प्राप्त), PMMVY (₹5,000 लंबित), आयुष्मान भारत (आवेदन करें), और JSSK (सक्रिय)।`,
    'scheme': `आपकी योजनाएं: जननी सुरक्षा (₹6,000 प्राप्त), PMMVY (₹5,000 लंबित), आयुष्मान भारत (आवेदन करें), और JSSK (सक्रिय)।`,
    'anc': `आपकी अगली ANC जाँच ${nextAnc} को है। ${ancTotal} में से ${ancDone} जाँच पूर्ण हो चुकी हैं। कृपया समय पर पहुंचें!`,
    'checkup': `आपकी अगली ANC जाँच ${nextAnc} को है। ${ancTotal} में से ${ancDone} जाँच पूर्ण हो चुकी हैं। कृपया समय पर पहुंचें!`,
    'janam': `आपकी संभावित प्रसव तिथि (EDD) ${edd} है। अभी आप ${weeks} सप्ताह की गर्भवती हैं। जन्म योजना में ${birthDone}/${birthTotal} कदम पूर्ण हुए हैं।`,
    'delivery': `आपकी संभावित प्रसव तिथि (EDD) ${edd} है। अभी आप ${weeks} सप्ताह की गर्भवती हैं। जन्म योजना में ${birthDone}/${birthTotal} कदम पूर्ण हुए हैं।`,
    'shishu': `इस सप्ताह आपका शिशु ${babySize.title}! ${babySize.description} शिशु की हलचल दिन में कम से कम 10 बार महसूस होनी चाहिए।`,
    'baby': `इस सप्ताह आपका शिशु ${babySize.title}! ${babySize.description} शिशु की हलचल दिन में कम से कम 10 बार महसूस होनी चाहिए।`,
    'kick': `शिशु की हलचल गिनना बहुत ज़रूरी है! 2 घंटे में कम से कम 10 किक्स महसूस होनी चाहिए। यदि कम हो तो तुरंत डॉक्टर से संपर्क करें।`,
    'ashadidi': `आपकी ASHA दीदी सुनीता का नंबर 9876543211 है। आप उनसे कभी भी संपर्क कर सकती हैं।`,
    'asha': `आपकी ASHA दीदी सुनीता का नंबर 9876543211 है। आप उनसे कभी भी संपर्क कर सकती हैं।`,
    'emergency': `आपातकालीन स्थिति में तुरंत 108 पर कॉल करें। आपकी ASHA दीदी भी तुरंत पहुंच सकती हैं।`,
    'aapati': `आपातकालीन स्थिति में तुरंत 108 पर कॉल करें। आपकी ASHA दीदी भी तुरंत पहुंच सकती हैं।`,
    'khushi': `मैं समझ सकती हूँ कि गर्भावस्था के दौरान थोड़ा उतार-चढ़ाव सामान्य है। आप अकेली नहीं हैं! अपनी ASHA दीदी से बात करें या 104 हेल्पलाइन पर कॉल करें। आप बहुत मज़बूत हैं! 💪`,
    'udas': `मैं समझ सकती हूँ कि गर्भावस्था के दौरान थोड़ा उतार-चढ़ाव सामान्य है। आप अकेली नहीं हैं! अपनी ASHA दीदी से बात करें या 104 हेल्पलाइन पर कॉल करें। आप बहुत मज़बूत हैं! 💪`,
    'sad': `मैं समझ सकती हूँ कि गर्भावस्था के दौरान थोड़ा उतार-चढ़ाव सामान्य है। आप अकेली नहीं हैं! अपनी ASHA दीदी से बात करें या 104 हेल्पलाइन पर कॉल करें। आप बहुत मज़बूत हैं! 💪`,
    'dhanyawad': `आपका बहुत-बहुत धन्यवाद! 😊 मुझे आपकी सहायता करके बहुत खुशी हो रही है। यदि आपको और कुछ जानना हो तो बेझिझक पूछें।`,
    'thank': `आपका बहुत-बहुत धन्यवाद! 😊 मुझे आपकी सहायता करके बहुत खुशी हो रही है। यदि आपको और कुछ जानना हो तो बेझिझक पूछें।`,
    'bye': `ठीक है ${name} जी! अपना ख्याल रखें। यदि आपको कुछ भी चाहिए तो मैं यहीं हूँ। शुभकामनाएं! 🙏`,
    'alvida': `ठीक है ${name} जी! अपना ख्याल रखें। यदि आपको कुछ भी चाहिए तो मैं यहीं हूँ। शुभकामनाएं! 🙏`,
  };
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  const responses = generateBotResponses();
  for (const key of Object.keys(responses)) {
    if (lower.includes(key)) return responses[key as keyof typeof responses];
  }
  return 'मुझे खेद है, मैं इसे समझ नहीं पाई। कृपया अपना सवाल दोहराएं या "स्वास्थy", "योजना", "ANC", "खाना", या "आपातकाल" जैसे शब्दों का उपयोग करें। मैं आपकी सहायता के लिए यहीं हूँ! 🤗';
}

export default function ChatBot({ closeModal }: { closeModal: () => void }) {
  const userData = getStoredUserData();
  const pregData = getStoredPregnancyData();
  const name = userData?.name?.split(' ')[0] || 'माता';
  const weeks = pregData?.weeks || 28;
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: 'bot', text: `नमस्ते ${name} जी! 🌸 मैं आंचल आपकी सहायक हूँ। आज आपका ${weeks}वाँ सप्ताह चल रहा है। आप क्या जानना चाहेंगी?`, timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: 'user',
      text: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(userMsg.text);
      const botMsg: ChatMessage = {
        id: Date.now() + 1,
        role: 'bot',
        text: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const quickReplies = [
    'मेरी सेहत कैसी है?',
    'अगली ANC कब है?',
    'मुझे क्या खाना चाहिए?',
    'मेरी योजनाएं बताएं',
    'शिशु की हलचल',
    'आपातकालीन संपर्क',
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={closeModal}
      />
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-t-[32px] h-[85vh] shadow-2xl relative z-10 flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#690008] text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center relative overflow-hidden border-2 border-white/30">
              <img src="/matrivka-suraksha-app-logo.jpeg" alt="Aanchal" className="w-full h-full object-cover" />
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#2e7d32] rounded-full border-2 border-[#690008] animate-pulse" />
            </div>
            <div>
              <h2 className="font-bold text-lg font-heading">आंचल सहायक</h2>
              <p className="text-[11px] opacity-80 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-[#2e7d32] rounded-full animate-pulse" />
                ऑनलाइन - हिंदी में
              </p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 overflow-hidden ${
                msg.role === 'bot' ? 'bg-white border border-[#e0bfbc]' : 'bg-[#e0bfbc]'
              }`}>
                {msg.role === 'bot' ? (
                  <img src="/matrivka-suraksha-app-logo.jpeg" alt="Aanchal" className="w-full h-full object-cover" />
                ) : (
                  <User size={16} className="text-[#690008]" />
                )}
              </div>
              <div className={`max-w-[75%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                msg.role === 'bot'
                  ? 'bg-white text-[#251817] border border-[#e0bfbc]/50 rounded-tl-sm'
                  : 'bg-[#690008] text-white rounded-tr-sm'
              }`}>
                <p className="font-medium">{msg.text}</p>
                <p className={`text-[10px] mt-1.5 ${msg.role === 'bot' ? 'text-[#484643]' : 'text-white/60'}`}>
                  {msg.timestamp.toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-2.5"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-[#e0bfbc] flex items-center justify-center shrink-0 overflow-hidden">
                <img src="/matrivka-suraksha-app-logo.jpeg" alt="Aanchal" className="w-full h-full object-cover" />
              </div>
              <div className="bg-white border border-[#e0bfbc]/50 rounded-2xl rounded-tl-sm p-3.5">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-[#e0bfbc] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-[#e0bfbc] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-[#e0bfbc] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Quick Replies */}
        <div className="px-4 pb-2 shrink-0">
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
            {quickReplies.map((reply, i) => (
              <button
                key={i}
                onClick={() => {
                  setInput(reply);
                  setTimeout(() => sendMessage(), 100);
                }}
                className="bg-white border border-[#e0bfbc] text-[#690008] text-xs font-bold px-3 py-2 rounded-full whitespace-nowrap hover:bg-[#f5dddb] transition-colors shrink-0"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-[#e0bfbc] shrink-0">
          <div className="flex items-center gap-2">
            <button className="p-2.5 text-[#484643] hover:bg-[#f5f0eb] rounded-full transition-colors">
              <Mic size={20} />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="हिंदी में टाइप करें..."
              className="flex-1 bg-[#f5f0eb] border border-[#e0bfbc] rounded-full px-4 py-2.5 text-sm text-[#251817] outline-none focus:border-[#690008] transition-colors font-medium"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || isTyping}
              className={`p-2.5 rounded-full transition-colors ${
                input.trim() && !isTyping
                  ? 'bg-[#690008] text-white hover:bg-[#8b1a1a]'
                  : 'bg-[#e0bfbc] text-[#484643]'
              }`}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
