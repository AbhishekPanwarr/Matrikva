import { useState } from 'react';
import { X, AlertTriangle, Phone, Info, CheckCircle2, ChevronRight, Clock, HeartPulse, Droplets, Thermometer, Baby, Activity, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DangerSignDetail {
  id: string;
  icon: string;
  label: string;
  severity: 'high' | 'medium';
  description: string;
  causes: string[];
  symptoms: string[];
  whenToCall: string;
  immediateActions: string[];
  prevention: string[];
  relatedSigns: string[];
  emergencyContact: string;
  emergencyNumber: string;
}

const dangerSignDetails: Record<string, DangerSignDetail> = {
  'रक्तस्राव': {
    id: 'bleeding',
    icon: '🩸',
    label: 'रक्तस्राव',
    severity: 'high',
    description: 'गर्भावस्था के दौरान किसी भी प्रकार का रक्तस्राव (योनि से खून आना) गंभीर चेतावनी है।',
    causes: [
      'गर्भपात (Miscarriage) का खतरा',
      'प्लेसेंटा प्रीविया (Placenta Previa)',
      'प्लेसेंटल अब्रप्शन (Placental Abruption)',
      'गर्भाशय ग्रीवा की समस्या',
      'तीसरी तिमाही में प्रसव पूर्व रक्तस्राव',
    ],
    symptoms: [
      'योनि से हल्का या भारी खून बहना',
      'पेट में दर्द या ऐंठन',
      'पीठ दर्द',
      'चक्कर आना',
      'कमजोरी महसूस होना',
    ],
    whenToCall: 'तुरंत! यह गंभीर आपातकालीन स्थिति है। 108 पर कॉल करें या तुरंत अस्पताल जाएं।',
    immediateActions: [
      'बिल्कुल शांत रहें, लेट जाएं',
      'किसी भी चीज़ को योनि में न डालें',
      'कपड़े या पैड बदलें और खून की मात्रा देखें',
      'तुरंत किसी को साथ लेकर अस्पताल जाएं',
      'सड़क पर जाने से बचें - एम्बुलेंस बुलाएं',
    ],
    prevention: [
      'नियमित ANC जाँच कराएं',
      'भारी काम और तनाव से बचें',
      'संभोग से बचें (डॉक्टर की सलाह पर)',
      'आयरन और फोलिक एसिड नियमित लें',
    ],
    relatedSigns: ['पेट दर्द', 'सिरदर्द', 'शिशु की हलचल कम'],
    emergencyContact: 'निकटतम CHC/जिला अस्पताल',
    emergencyNumber: '108',
  },
  'तेज सिरदर्द': {
    id: 'headache',
    icon: '🤕',
    label: 'तेज सिरदर्द',
    severity: 'high',
    description: 'गर्भावस्था में असाधारण रूप से तेज सिरदर्द प्री-एक्लेम्पसिया (Pre-eclampsia) का संकेत हो सकता है।',
    causes: [
      'प्री-एक्लेम्पसिया (उच्च BP + प्रोटीन)',
      'माइग्रेन (पहले से थी तो बढ़ सकती है)',
      'तनाव और चिंता',
      'निर्जलीकरण (पानी की कमी)',
      'नींद की कमी',
    ],
    symptoms: [
      'सिर के पीछे या माथे पर तेज दर्द',
      'आंखों के सामने धुंधला दिखना',
      'चक्कर आना',
      'उल्टी या मितली',
      'चेहरे, हाथ-पैरों में सूजन',
    ],
    whenToCall: 'तुरंत अपनी ANM/ASHA या डॉक्टर से संपर्क करें। यदि सिरदर्द के साथ सूजन या धुंधलापन है तो 108 पर कॉल करें।',
    immediateActions: [
      'शांत जगह में लेट जाएं, आंखें बंद करें',
      'ठंडे पानी की पट्टी माथे पर रखें',
      'BP चेक करें (यदि संभव हो)',
      'पानी पिएं - निर्जलीकरण दूर करें',
      'तुरंत डॉक्टर से संपर्क करें',
    ],
    prevention: [
      'नियमित BP जाँच कराएं',
      'नमक कम खाएं',
      'पर्याप्त नींद लें (7-9 घंटे)',
      'पानी अधिक पिएं (10-12 गिलास)',
      'तनाव कम करें - योग/मेडिटेशन करें',
    ],
    relatedSigns: ['बुखार', 'पेट दर्द', 'दौरे पड़ना'],
    emergencyContact: 'ASHA दीदी / PHC',
    emergencyNumber: '104',
  },
  'बुखार': {
    id: 'fever',
    icon: '🌡️',
    label: 'बुखार',
    severity: 'medium',
    description: 'गर्भावस्था में बुखार शरीर में किसी संक्रमण का संकेत है जो शिशु को प्रभावित कर सकता है।',
    causes: [
      'यूटीआई (मूत्र पथ संक्रमण)',
      'फ्लू या सर्दी-जुकाम',
      'मलेरिया या डेंगू (मच्छर से)',
      'टाइफाइड',
      'गर्भाशय में संक्रमण',
    ],
    symptoms: [
      'तापमान 100.4°F (38°C) से अधिक',
 'ठंड लगना और कांपना',
      'पसीना आना',
      'सिरदर्द और थकान',
      'पेशाब में जलन (यदि UTI)',
    ],
    whenToCall: 'यदि बुखार 24 घंटे से अधिक रहे या 102°F से अधिक हो तो तुरंत डॉक्टर से संपर्क करें।',
    immediateActions: [
      'अधिक पानी और तरल पदार्थ पिएं',
      'हल्के कपड़े पहनें',
      'ठंडे पानी से पोछा लगाएं',
      'पैरासिटामोल लें (डॉक्टर की सलाह से)',
      'खुद दवा न बनाएं - डॉक्टर से मिलें',
    ],
    prevention: [
      'साफ-सफाई रखें',
      'मच्छरदानी का उपयोग करें',
      'संक्रमित लोगों से दूरी बनाएं',
      'नियमित हाथ धोएं',
      'पानी उबालकर पिएं',
    ],
    relatedSigns: ['तेज सिरदर्द', 'पेट दर्द', 'शिशु की हलचल कम'],
    emergencyContact: 'PHC/CHC डॉक्टर',
    emergencyNumber: '104',
  },
  'पेट दर्द': {
    id: 'stomach_pain',
    icon: '🤢',
    label: 'पेट दर्द',
    severity: 'high',
    description: 'गर्भावस्था में पेट दर्द कई गंभीर समस्याओं का संकेत हो सकता है। अधिक दर्द को नज़रअंदाज़ न करें।',
    causes: [
      'गर्भाशय में ऐंठन (Contractions)',
      'प्लेसेंटल अब्रप्शन',
      'एक्टोपिक गर्भधारण (बाह्य गर्भधारण)',
      'पेट में गैस/कब्ज़',
      'पथरी या अपेंडिक्स',
    ],
    symptoms: [
      'पेट के निचले हिस्से में दर्द',
      'ऐंठन या सिकुड़न महसूस होना',
      'पीठ दर्द के साथ',
      'योनि से रक्तस्राव',
      'उल्टी या मितली',
    ],
    whenToCall: 'तुरंत! यदि दर्द लगातार है, ऐंठन है, या रक्तस्राव के साथ है तो 108 पर कॉल करें।',
    immediateActions: [
      'बिल्कुल शांत रहें, लेट जाएं',
      'पेट पर गर्म पानी की बोतल न रखें (बिना डॉक्टर के)',
      'किसी भी दवा को स्वयं न लें',
      'दर्द की स्थिति और समय नोट करें',
      'तुरंत अस्पताल जाएं या एम्बुलेंस बुलाएं',
    ],
    prevention: [
      'नियमित ANC जाँच कराएं',
      'भारी काम और उठक-बैठक से बचें',
      'सही मुद्रा में सोएं (बाईं ओर)',
      'हल्का, पौष्टिक भोजन लें',
      'तनाव कम करें',
    ],
    relatedSigns: ['रक्तस्राव', 'तेज सिरदर्द', 'शिशु की हलचल कम'],
    emergencyContact: 'निकटतम अस्पताल',
    emergencyNumber: '108',
  },
  'शिशु की हलचल कम': {
    id: 'reduced_movement',
    icon: '👶',
    label: 'शिशु की हलचल कम',
    severity: 'high',
    description: 'तीसरी तिमाही में शिशु की हलचल कम होना गंभीर संकेत है। शिशु की सेहत का पता हलचल से चलता है।',
    causes: [
      'शिशु को ऑक्सीजन की कमी',
      'प्लेसेंटा में समस्या',
      'गर्भाशय में तरल कम होना',
      'शिशु की वृद्धि में कमी (IUGR)',
      'माँ का BP बहुत अधिक या कम',
    ],
    symptoms: [
      '2 घंटे में 10 किक्स से कम',
      'हलचल बहुत कमज़ोर महसूस होना',
      'हलचल का पैटर्न बदलना',
      'पहले की तुलना में स्पष्ट कमी',
    ],
    whenToCall: 'तुरंत! अभी किक काउंटर का उपयोग करें और 108/अपने डॉक्टर को तुरंत कॉल करें।',
    immediateActions: [
      'बाईं ओर लेट जाएं',
      'कुछ मीठा खाएं या जूस पिएं',
      'शांत जगह में बैठें और 2 घंटे गिनें',
      'किक काउंटर का उपयोग करें',
      'यदि 10 किक्स न हों - तुरंत कॉल करें',
    ],
    prevention: [
      'नियमित किक काउंटिंग करें (दिन में 3 बार)',
      'शिशु की हलचल का रिकॉर्ड रखें',
      'नियमित ANC जाँच कराएं',
      'धूम्रपान और शराब से बचें',
      'स्वस्थ आहार और पर्याप्त आराम लें',
    ],
    relatedSigns: ['पेट दर्द', 'बुखार', 'रक्तस्राव'],
    emergencyContact: 'अपना डॉक्टर / 108',
    emergencyNumber: '108',
  },
  'दौरे पड़ना': {
    id: 'seizures',
    icon: '🧎‍♀️',
    label: 'दौरे पड़ना',
    severity: 'high',
    description: 'गर्भावस्था में दौरे (Eclampsia) जानलेवा स्थिति है। यह तुरंत अस्पताल ले जाने वाली आपातकाल है।',
    causes: [
      'एक्लेम्पसिया (Pre-eclampsia से बढ़ा)',
      'बहुत अधिक BP (200/120 से अधिक)',
      'मस्तिष्क में रक्तस्राव',
      'तेज बुखार के बाद',
      'पहले से मिर्गी (Epilepsy)',
    ],
    symptoms: [
      'शरीर का अकड़ना और कांपना',
      'होश खो देना',
      'आंखें ऊपर की ओर जाना',
      'मुंह से झाग निकलना',
      'जीभ कट जाना',
      'श्वास रुकना',
    ],
    whenToCall: '108 तुरंत डायल करें! यह सबसे गंभीर आपातकाल है। किसी को साथ रखें और शांत रहें।',
    immediateActions: [
      'शांत रहें, गिरने से बचाएं',
      'सिर के नीचे कुछ नरम रखें',
      'मुंह में कुछ न डालें',
      'साइड में लेटा दें (बाईं ओर)',
      'दौरे की समयसीमा नोट करें',
      'दौरे के बाद तुरंत अस्पताल ले जाएं',
    ],
    prevention: [
      'नियमित BP जाँच कराएं',
      'प्री-एक्लेम्पसिया के लक्षण देखें',
      'नमक कम खाएं',
      'नियमित दवा लें (डॉक्टर की सलाह से)',
      'भारी काम और तनाव से बचें',
    ],
    relatedSigns: ['तेज सिरदर्द', 'बुखार', 'पेट दर्द'],
    emergencyContact: '108 - एम्बुलेंस',
    emergencyNumber: '108',
  },
};

export default function DangerSignDetailModal({ signLabel, closeModal }: { signLabel: string; closeModal: () => void }) {
  const data = dangerSignDetails[signLabel];
  const [activeTab, setActiveTab] = useState<'overview' | 'actions' | 'prevention'>('overview');
  const [isLoaded, setIsLoaded] = useState(false);

  setTimeout(() => setIsLoaded(true), 100);

  if (!data) return null;

  const tabs = [
    { id: 'overview' as const, label: 'जानकारी', icon: Info },
    { id: 'actions' as const, label: 'कार्रवाई', icon: AlertTriangle },
    { id: 'prevention' as const, label: 'बचाव', icon: CheckCircle2 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeModal}
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-t-[32px] pt-3 pb-6 px-5 relative z-10 flex flex-col max-h-[90vh] shadow-2xl"
      >
        <div className="w-14 h-1.5 bg-[#e0bfbc] rounded-full mx-auto mb-5 shrink-0" />

        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="pr-4 flex-1">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3 shadow-md ${
              data.severity === 'high' ? 'bg-[#ffdad6]' : 'bg-[#fffde7]'
            }`}>
              {data.icon}
            </div>
            <h2 className="text-[26px] font-black text-[#251817] mb-1 leading-tight tracking-tight font-heading">{data.label}</h2>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                data.severity === 'high' 
                  ? 'bg-[#ffdad6] text-[#ba1a1a]' 
                  : 'bg-[#fffde7] text-[#f9a825]'
              }`}>
                {data.severity === 'high' ? '⚠️ उच्च गंभीरता' : '⚠️ मध्यम गंभीरता'}
              </span>
              <span className="text-[#484643] text-xs font-medium">ID: {data.id}</span>
            </div>
          </div>
          <button onClick={closeModal} className="p-2.5 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors">
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        {/* Emergency Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          className={`rounded-2xl p-4 mb-4 border shadow-sm ${
            data.severity === 'high'
              ? 'bg-[#ffdad6]/50 border-[#ba1a1a]/20'
              : 'bg-[#fffde7]/50 border-[#f9a825]/20'
          }`}
        >
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className={`shrink-0 mt-0.5 ${data.severity === 'high' ? 'text-[#ba1a1a]' : 'text-[#f9a825]'}`} />
            <div>
              <p className={`text-sm font-bold ${data.severity === 'high' ? 'text-[#ba1a1a]' : 'text-[#f9a825]'}`}>
                कब कॉल करें?
              </p>
              <p className="text-[#484643] text-[13px] font-medium mt-1 leading-relaxed">{data.whenToCall}</p>
            </div>
          </div>
        </motion.div>

        {/* Emergency CTA */}
        <a
          href={`tel:${data.emergencyNumber}`}
          className={`w-full mb-5 font-black py-3.5 rounded-2xl text-[17px] flex items-center justify-center gap-2 shadow-lg transition-all block text-center ${
            data.severity === 'high'
              ? 'bg-[#ba1a1a] text-white hover:bg-[#93000a] shadow-[#ba1a1a]/20'
              : 'bg-[#f9a825] text-[#251817] hover:bg-[#f57f17] shadow-[#f9a825]/20'
          }`}
        >
          <Phone size={20} /> {data.emergencyNumber} पर तुरंत कॉल करें
        </a>

        {/* Tabs */}
        <div className="flex bg-white rounded-xl p-1.5 shadow-sm border border-[#e0bfbc] mb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 font-heading ${
                  activeTab === tab.id ? 'bg-[#690008] text-white shadow-sm' : 'text-[#484643] hover:bg-[#f5f0eb]'
                }`}
              >
                <Icon size={14} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pb-4 scrollbar-hide space-y-4">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="bg-white rounded-2xl p-5 border border-[#e0bfbc]/50 shadow-sm">
                  <h3 className="font-black text-[#251817] text-[17px] mb-3 font-heading">विवरण</h3>
                  <p className="text-[#484643] text-[13px] font-medium leading-relaxed">{data.description}</p>
                </div>

                <div>
                  <h3 className="font-black text-[#251817] text-[17px] mb-3 ml-1 font-heading">संभावित कारण</h3>
                  <div className="space-y-2">
                    {data.causes.map((cause, i) => (
                      <div key={i} className="bg-white rounded-xl p-3 border border-[#e0bfbc]/50 shadow-sm flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-[#f5dddb] flex items-center justify-center text-[10px] font-bold text-[#690008]">
                          {i + 1}
                        </div>
                        <p className="text-[#484643] text-[13px] font-medium">{cause}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-black text-[#251817] text-[17px] mb-3 ml-1 font-heading">लक्षण</h3>
                  <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 shadow-sm">
                    <div className="grid grid-cols-2 gap-2">
                      {data.symptoms.map((symptom, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Activity size={12} className="text-[#690008] shrink-0" />
                          <p className="text-[#484643] text-[12px] font-medium">{symptom}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'actions' && (
              <motion.div
                key="actions"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="font-black text-[#251817] text-[17px] mb-3 ml-1 font-heading">तुरंत करें</h3>
                  <div className="space-y-2">
                    {data.immediateActions.map((action, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-xl p-3.5 border border-[#e0bfbc]/50 shadow-sm flex items-start gap-3"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#ffdad6]/50 flex items-center justify-center shrink-0 mt-0.5">
                          <AlertTriangle size={14} className="text-[#ba1a1a]" />
                        </div>
                        <p className="text-[#484643] text-[13px] font-bold leading-relaxed">{action}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#690008] rounded-2xl p-4 text-white">
                  <h3 className="font-black text-[15px] mb-2 flex items-center gap-2">
                    <Phone size={16} /> आपातकालीन संपर्क
                  </h3>
                  <p className="text-[13px] opacity-90 font-medium mb-3">{data.emergencyContact}</p>
                  <a
                    href={`tel:${data.emergencyNumber}`}
                    className="w-full bg-white text-[#690008] font-bold py-2.5 rounded-xl text-[13px] flex items-center justify-center gap-2 hover:bg-[#f5dddb] transition-colors block"
                  >
                    <Phone size={14} /> {data.emergencyNumber} पर कॉल करें
                  </a>
                </div>
              </motion.div>
            )}

            {activeTab === 'prevention' && (
              <motion.div
                key="prevention"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h3 className="font-black text-[#251817] text-[17px] mb-3 ml-1 font-heading">बचाव के उपाय</h3>
                  <div className="space-y-2">
                    {data.prevention.map((tip, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-xl p-3.5 border border-[#e0bfbc]/50 shadow-sm flex items-start gap-3"
                      >
                        <div className="w-7 h-7 rounded-full bg-[#e8f5e9] flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 size={14} className="text-[#2e7d32]" />
                        </div>
                        <p className="text-[#484643] text-[13px] font-medium leading-relaxed">{tip}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-black text-[#251817] text-[17px] mb-3 ml-1 font-heading">संबंधित संकेत</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.relatedSigns.map((sign, i) => (
                      <span key={i} className="bg-[#f5dddb] text-[#690008] text-[11px] font-bold px-3 py-1.5 rounded-full border border-[#e0bfbc]/50">
                        {sign}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
