import { useState, useCallback } from 'react';
import { X, ChevronRight, CheckCircle2, AlertTriangle, Heart, Info, Leaf, Apple, Carrot, Milk, Fish, Egg, Wheat, Cookie, Beer, Coffee, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FoodItem {
  name: string;
  icon: React.ReactNode;
  benefits: string;
  frequency: string;
  trimester: number[];
}

interface NutritionCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  gradient: string;
  icon: React.ReactNode;
  foods: FoodItem[];
  tips: string[];
  warnings?: string[];
}

const nutritionData: Record<string, NutritionCategory> = {
  eat: {
    id: 'eat',
    title: 'क्या खाएं',
    subtitle: 'गर्भावस्था के दौरान पौष्टिक आहार',
    image: '/Healthy food bowl.png',
    gradient: 'from-[#690008] to-[#8b1a1a]',
    icon: <Heart className="w-6 h-6" />,
    foods: [
      { name: 'पालक (Spinach)', icon: <Leaf className="w-5 h-5" />, benefits: 'आयरन, फोलेट, कैल्शियम', frequency: 'रोजाना 1 कटोरी', trimester: [1, 2, 3] },
      { name: 'दालें (Lentils)', icon: <Wheat className="w-5 h-5" />, benefits: 'प्रोटीन, फाइबर, फोलेट', frequency: 'रोजाना 1 कटोरी', trimester: [1, 2, 3] },
      { name: 'दूध (Milk)', icon: <Milk className="w-5 h-5" />, benefits: 'कैल्शियम, प्रोटीन, विटामिन D', frequency: 'रोजाना 2 गिलास', trimester: [2, 3] },
      { name: 'मछली (Fish)', icon: <Fish className="w-5 h-5" />, benefits: 'ओमेगा-3, प्रोटीन', frequency: 'सप्ताह में 2 बार', trimester: [2, 3] },
      { name: 'अंडे (Eggs)', icon: <Egg className="w-5 h-5" />, benefits: 'प्रोटीन, कोलीन, विटामिन D', frequency: 'रोजाना 1-2 अंडे', trimester: [1, 2, 3] },
      { name: 'सेब (Apple)', icon: <Apple className="w-5 h-5" />, benefits: 'फाइबर, विटामिन C, एंटीऑक्सिडेंट', frequency: 'रोजाना 1-2', trimester: [1, 2, 3] },
      { name: 'गाजर (Carrot)', icon: <Carrot className="w-5 h-5" />, benefits: 'विटामिन A, बीटा-कैरोटीन', frequency: 'रोजाना 1-2', trimester: [1, 2, 3] },
      { name: 'मूंगफली (Peanuts)', icon: <Wheat className="w-5 h-5" />, benefits: 'प्रोटीन, फोलेट, स्वस्थ वसा', frequency: 'मुट्ठी भर रोजाना', trimester: [2, 3] },
    ],
    tips: [
      'छोटे-छोटे भोजन दिन में 5-6 बार लें',
      'हर भोजन में प्रोटीन और फाइबर शामिल करें',
      'भोजन के साथ विटामिन C युक्त फल खाएं (आयरन अवशोषण के लिए)',
      'पानी अधिक पिएं - कम से कम 8-10 गिलास',
      'गुड़ और गुड़ की चीज़ें खाएं (प्राकृतिक आयरन)',
    ],
  },
  avoid: {
    id: 'avoid',
    title: 'क्या न खाएं',
    subtitle: 'गर्भावस्था में बचने वाले खाद्य पदार्थ',
    image: '/Junk food.png',
    gradient: 'from-[#484643] to-[#605e5a]',
    icon: <AlertTriangle className="w-6 h-6" />,
    foods: [
      { name: 'कच्चा अंडा/मांस', icon: <Egg className="w-5 h-5" />, benefits: 'साल्मोनेला जोखिम', frequency: 'पूर्णतः बचें', trimester: [1, 2, 3] },
      { name: 'अधिक कैफीन', icon: <Coffee className="w-5 h-5" />, benefits: 'गर्भपात का जोखिम बढ़ता है', frequency: '200mg से कम/दिन', trimester: [1, 2, 3] },
      { name: 'अल्कोहल', icon: <Beer className="w-5 h-5" />, benefits: 'FAS, विकास संबंधी समस्याएं', frequency: 'पूर्णतः बचें', trimester: [1, 2, 3] },
      { name: 'जंक फूड', icon: <Cookie className="w-5 h-5" />, benefits: 'वजन बढ़ना, पोषण की कमी', frequency: 'कम से कम करें', trimester: [1, 2, 3] },
      { name: 'समुद्री मछली (Mercury)', icon: <Fish className="w-5 h-5" />, benefits: 'मरकरी जोखिम', frequency: 'सीमित मात्रा में', trimester: [1, 2, 3] },
      { name: 'अधिक नमक', icon: <XCircle className="w-5 h-5" />, benefits: 'BP बढ़ना, सूजन', frequency: '5g से कम/दिन', trimester: [2, 3] },
      { name: 'कच्चा पनीर', icon: <Milk className="w-5 h-5" />, benefits: 'लिस्टीरिया जोखिम', frequency: 'पास्चराइज़्ड ही लें', trimester: [1, 2, 3] },
      { name: 'स्प्राउट्स', icon: <Leaf className="w-5 h-5" />, benefits: 'बैक्टीरिया जोखिम', frequency: 'अच्छी तरह पकाएं', trimester: [1, 2, 3] },
    ],
    tips: [
      'बाहर का खाना कम से कम करें',
      'हमेशा ताजा और अच्छी तरह पका हुआ खाना खाएं',
      'सलाद और फलों को अच्छी तरह धोएं',
      'बचाव के लिए पानी को उबालकर पिएं',
    ],
    warnings: [
      'कच्चा पापीटा - गर्भपात का जोखिम',
      'अधिक पाइनएप्पल - गर्भाशय संकुचन',
    ],
  },
  recipe: {
    id: 'recipe',
    title: 'सहज रेसिपी',
    subtitle: 'सरल और पौष्टिक घरेलू रेसिपी',
    image: '/Moringa leaves.png',
    gradient: 'from-[#2e7d32] to-[#1b5e20]',
    icon: <CheckCircle2 className="w-6 h-6" />,
    foods: [
      { name: 'मूंग दाल की खिचड़ी', icon: <Wheat className="w-5 h-5" />, benefits: 'प्रोटीन, फाइबर, सर digestion', frequency: 'सप्ताह में 2-3 बार', trimester: [1, 2, 3] },
      { name: 'पालक का सूप', icon: <Leaf className="w-5 h-5" />, benefits: 'आयरन, फोलेट, कैल्शियम', frequency: 'रोजाना शाम को', trimester: [2, 3] },
      { name: 'गाजर का हलवा', icon: <Carrot className="w-5 h-5" />, benefits: 'विटामिन A, ऊर्जा, दूध उत्पादन', frequency: 'सप्ताह में 1 बार', trimester: [3] },
      { name: 'मूंगफली की चटनी', icon: <Wheat className="w-5 h-5" />, benefits: 'प्रोटीन, स्वस्थ वसा', frequency: 'रोजाना रोटी के साथ', trimester: [1, 2, 3] },
      { name: 'सत्तू का शरबत', icon: <Milk className="w-5 h-5" />, benefits: 'प्रोटीन, ऊर्जा, हाइड्रेशन', frequency: 'गर्मियों में रोजाना', trimester: [2, 3] },
      { name: 'डेट्स और दूध', icon: <Milk className="w-5 h-5" />, benefits: 'आयरन, कैल्शियम, ऊर्जा', frequency: 'रोजाना सुबह', trimester: [2, 3] },
      { name: 'मिक्स सब्जी दाल', icon: <Leaf className="w-5 h-5" />, benefits: 'विटामिन, प्रोटीन, फाइबर', frequency: 'रोजाना रोटी के साथ', trimester: [1, 2, 3] },
      { name: 'स्प्राउट्स सलाद', icon: <Leaf className="w-5 h-5" />, benefits: 'प्रोटीन, फाइबर, विटामिन', frequency: 'सप्ताह में 2-3 बार', trimester: [1, 2, 3] },
    ],
    tips: [
      'सब्जियों को धीमी आंच पर पकाएं - पोषण बचेगा',
      'दालों को रात भर भिगोएं - पचाने में आसान',
      'गुड़ का इस्तेमाल करें - स्वाद + आयरन',
      'नारियल पानी पिएं - प्राकृतिक इलेक्ट्रोलाइट',
    ],
  },
};

export default function NutritionDetailModal({ categoryId, closeModal }: { categoryId: string; closeModal: () => void }) {
  const data = nutritionData[categoryId];
  const [selectedTrimester, setSelectedTrimester] = useState(3);
  const [isLoaded, setIsLoaded] = useState(false);

  setTimeout(() => setIsLoaded(true), 100);

  const filteredFoods = data?.foods.filter(f => f.trimester.includes(selectedTrimester)) || [];

  if (!data) return null;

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
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${data.gradient} flex items-center justify-center text-white mb-3 shadow-md`}>
              {data.icon}
            </div>
            <h2 className="text-[26px] font-black text-[#251817] mb-1 leading-tight tracking-tight font-heading">{data.title}</h2>
            <p className="text-[#484643] text-sm font-medium">{data.subtitle}</p>
          </div>
          <button onClick={closeModal} className="p-2.5 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors">
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        {/* Hero Image */}
        <div className="w-full h-40 rounded-2xl overflow-hidden mb-5 relative shadow-md">
          <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-t ${data.gradient} opacity-40`} />
        </div>

        {/* Trimester Filter */}
        <div className="flex bg-white rounded-xl p-1.5 shadow-sm border border-[#e0bfbc] mb-5">
          {[1, 2, 3].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTrimester(t)}
              className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-colors font-heading ${
                selectedTrimester === t ? 'bg-[#690008] text-white shadow-sm' : 'text-[#484643] hover:bg-[#f5f0eb]'
              }`}
            >
              {t} Trimester
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pb-4 scrollbar-hide space-y-5">
          {/* Foods List */}
          <div>
            <h3 className="font-black text-[19px] text-[#251817] mb-3 ml-1 font-heading">{data.id === 'avoid' ? 'सावधानी' : 'सुझावित आहार'}</h3>
            <div className="grid grid-cols-2 gap-3">
              {filteredFoods.map((food, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      data.id === 'avoid' ? 'bg-[#ffdad6]/50 text-[#ba1a1a]' : 'bg-[#e8f5e9]/50 text-[#2e7d32]'
                    }`}>
                      {food.icon}
                    </div>
                    <h4 className="font-bold text-[#251817] text-[13px] leading-tight font-heading">{food.name}</h4>
                  </div>
                  <p className="text-[11px] text-[#484643] font-medium mb-1.5">{food.benefits}</p>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                    data.id === 'avoid' ? 'bg-[#ffdad6] text-[#ba1a1a]' : 'bg-[#e8f5e9] text-[#2e7d32]'
                  }`}>
                    {food.frequency}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div>
            <h3 className="font-black text-[19px] text-[#251817] mb-3 ml-1 font-heading">महत्वपूर्ण टिप्स</h3>
            <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 shadow-sm space-y-3">
              {data.tips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-[#f5dddb] flex items-center justify-center shrink-0 mt-0.5">
                    <Info size={12} className="text-[#690008]" />
                  </div>
                  <p className="text-[13px] text-[#484643] font-medium leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Warnings for avoid */}
          {data.warnings && (
            <div>
              <h3 className="font-black text-[19px] text-[#251817] mb-3 ml-1 font-heading">विशेष चेतावनी</h3>
              <div className="bg-[#ffdad6]/50 rounded-2xl p-4 border border-[#ba1a1a]/20 shadow-sm space-y-3">
                {data.warnings.map((warning, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <AlertTriangle size={16} className="text-[#ba1a1a] shrink-0 mt-0.5" />
                    <p className="text-[13px] text-[#ba1a1a] font-bold leading-relaxed">{warning}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
