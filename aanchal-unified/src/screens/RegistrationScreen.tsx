import { useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, HelpCircle, User, Activity, Check, Info, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { UserData } from '../types';
import { DEFAULT_USER_DATA, calculatePregnancyData, savePregnancyData } from '../types';

export default function RegistrationScreen({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState<UserData>(DEFAULT_USER_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = useCallback((currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'नाम आवश्यक है';
      if (!formData.age || parseInt(formData.age) < 18) newErrors.age = 'वैध उम्र आवश्यक है (18+)';
      if (!formData.address.trim()) newErrors.address = 'पता आवश्यक है';
      if (!formData.pincode || formData.pincode.length !== 6) newErrors.pincode = '6 अंकों का पिन कोड आवश्यक है';
      if (!formData.district) newErrors.district = 'ज़िला चुनें';
      if (!formData.block) newErrors.block = 'प्रखंड चुनें';
    }
    
    if (currentStep === 2) {
      if (!formData.aadhaar.trim()) newErrors.aadhaar = 'आधार नंबर आवश्यक है';
    }
    
    if (currentStep === 3) {
      if (!formData.lmp) newErrors.lmp = 'LMP तारीख आवश्यक है';
      if (!formData.weight || parseInt(formData.weight) < 30) newErrors.weight = 'वैध वजन आवश्यक है';
      if (!formData.bloodGroup) newErrors.bloodGroup = 'रक्त समूह आवश्यक है';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const nextStep = () => {
    if (validateStep(step)) {
      setDirection(1);
      if (step < 4) setStep(step + 1);
    }
  };
  
  const prevStep = () => {
    setDirection(-1);
    if (step > 1) setStep(step - 1);
  };

  const handleComplete = () => {
    if (!formData.consent) {
      setErrors({ consent: 'कृपया सहमति दें' });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('aanchal_user_data', JSON.stringify(formData));
      // Calculate and save pregnancy data from LMP
      const pregData = calculatePregnancyData(formData.lmp, formData.weight);
      savePregnancyData(pregData);
      setLoading(false);
      onComplete();
    }, 1500);
  };

  const updateForm = (field: keyof UserData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => { const newErrors = { ...prev }; delete newErrors[field]; return newErrors; });
  };

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] text-[#251817] flex flex-col font-body overflow-x-hidden">
      {/* Top Bar */}
      <header className="bg-white w-full px-4 py-4 flex justify-between items-center border-b border-[#e0bfbc] sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            className="text-[#690008] hover:bg-[#f5dddb] rounded-full p-2 active:scale-95 transition-all"
            onClick={prevStep}
            disabled={step === 1}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[22px] font-black text-[#690008] font-heading tracking-tight">पंजीकरण</h1>
        </div>
        <button className="text-[#484643] hover:bg-[#f5dddb] rounded-full p-2 transition-colors">
          <HelpCircle className="w-6 h-6" />
        </button>
      </header>

      <main className="flex-grow px-4 py-6 w-full max-w-[448px] mx-auto flex flex-col gap-6 overflow-y-auto pb-32">
        {/* Stepper */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc] p-4"
        >
          <div className="flex justify-between items-center relative mb-4 px-2">
            <div className="absolute top-1/2 left-[10%] right-[10%] h-[2px] bg-[#f5dddb] -z-10 -translate-y-1/2" />
            
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex flex-col items-center gap-1 z-10 bg-white px-1">
                {step > s ? (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-8 h-8 rounded-full bg-[#2e7d32] border-2 border-[#2e7d32] text-white flex items-center justify-center"
                  >
                    <Check className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 ${step === s ? 'bg-[#690008] border-[#690008] text-white' : 'bg-white border-[#e0bfbc] text-[#484643]'}`}>
                    {s}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="border-t border-[#e0bfbc]/30 pt-3 text-center">
            <h2 className="font-heading font-black text-[19px] text-[#690008] tracking-tight">
              {step === 1 && "व्यक्तिगत जानकारी"}
              {step === 2 && "पहचान विवरण"}
              {step === 3 && "स्वास्थ्य विवरण"}
              {step === 4 && "सहमति और सबमिट"}
            </h2>
          </div>
        </motion.div>

        {/* Step Content with Animation */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc] p-5 flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-bold mb-1.5 text-[#251817]">पूरा नाम *</label>
                  <input 
                    type="text" 
                    className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors bg-white text-base text-[#251817] ${errors.name ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                    placeholder="अपना पूरा नाम दर्ज करें" 
                    value={formData.name} 
                    onChange={e => updateForm('name', e.target.value)} 
                  />
                  {errors.name && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.name}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">उम्र *</label>
                    <input 
                      type="number" 
                      className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors bg-white text-base text-[#251817] ${errors.age ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                      placeholder="आयु" 
                      value={formData.age} 
                      onChange={e => updateForm('age', e.target.value)} 
                    />
                    {errors.age && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.age}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#484643]">मोबाइल</label>
                    <input 
                      type="text" 
                      readOnly 
                      className="w-full bg-[#f5f0eb] border-2 border-[#e0bfbc]/50 rounded-xl px-4 py-3 text-[#484643] outline-none text-base" 
                      value="+91 9876543210" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1.5 text-[#251817]">पूरा पता *</label>
                  <textarea 
                    rows={2} 
                    className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors resize-none bg-white text-base text-[#251817] ${errors.address ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                    placeholder="घर का नंबर, गली, गाँव/शहर" 
                    value={formData.address} 
                    onChange={e => updateForm('address', e.target.value)}
                  />
                  {errors.address && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.address}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1.5 text-[#251817]">पिन कोड *</label>
                  <input 
                    type="text" 
                    maxLength={6} 
                    className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors bg-white text-base text-[#251817] ${errors.pincode ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                    placeholder="6 अंकों का पिन कोड" 
                    value={formData.pincode} 
                    onChange={e => updateForm('pincode', e.target.value.replace(/\D/g, ''))} 
                  />
                  {errors.pincode && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.pincode}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">ज़िला *</label>
                    <select 
                      className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none bg-white text-base text-[#251817] ${errors.district ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                      value={formData.district} 
                      onChange={e => updateForm('district', e.target.value)}
                    >
                      <option value="" disabled>ज़िला चुनें</option>
                      <option value="d1">जयपुर</option>
                      <option value="d2">गया</option>
                    </select>
                    {errors.district && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.district}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">प्रखंड (ब्लॉक) *</label>
                    <select 
                      className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none bg-white text-base text-[#251817] ${errors.block ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                      value={formData.block} 
                      onChange={e => updateForm('block', e.target.value)}
                    >
                      <option value="" disabled>प्रखंड चुनें</option>
                      <option value="b1">ब्लॉक ए</option>
                      <option value="b2">ब्लॉक बी</option>
                    </select>
                    {errors.block && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.block}</p>}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-5">
                <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc] p-5 flex flex-col gap-5">
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">आधार नंबर *</label>
                    <input 
                      type="text" 
                      className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors bg-white text-base tracking-widest text-[#251817] ${errors.aadhaar ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                      placeholder="XXXX - XXXX - XXXX" 
                      value={formData.aadhaar} 
                      onChange={e => updateForm('aadhaar', e.target.value)} 
                    />
                    {errors.aadhaar && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.aadhaar}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">आयुष्मान कार्ड <span className="text-[#484643] font-normal">(वैकल्पिक)</span></label>
                    <input 
                      type="text" 
                      className="w-full border-2 border-[#e0bfbc] rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors bg-white text-base tracking-widest text-[#251817]"
                      placeholder="ABHA ID दर्ज करें" 
                      value={formData.ayushman} 
                      onChange={e => updateForm('ayushman', e.target.value)} 
                    />
                  </div>
                </div>
                <div className="bg-white border border-[#e0bfbc] p-4 rounded-2xl flex gap-3 items-start">
                  <Info className="w-6 h-6 text-[#690008] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#251817] leading-snug font-medium">आपका आधार सरकारी योजनाओं और मातृत्व लाभों से जुड़ने के लिए आवश्यक है। आपका डेटा सुरक्षित है।</p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-5">
                <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc] p-5 flex flex-col gap-5">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-[#251817]">क्या यह आपकी पहली गर्भावस्था है? *</label>
                    <div className="flex gap-4">
                      <label className={`flex-1 flex border-2 rounded-xl p-3 items-center gap-2 cursor-pointer transition-colors ${formData.firstPregnancy==='yes' ? 'border-[#690008] bg-[#f5dddb]' : 'border-[#e0bfbc] hover:bg-[#f5f0eb]'}`}>
                        <input 
                          type="radio" 
                          className="text-[#690008] focus:ring-[#690008] w-4 h-4" 
                          name="firstpreg" 
                          checked={formData.firstPregnancy === 'yes'} 
                          onChange={() => updateForm('firstPregnancy', 'yes')} 
                        /> 
                        <span className="font-bold text-[#251817]">हाँ</span>
                      </label>
                      <label className={`flex-1 flex border-2 rounded-xl p-3 items-center gap-2 cursor-pointer transition-colors ${formData.firstPregnancy==='no' ? 'border-[#690008] bg-[#f5dddb]' : 'border-[#e0bfbc] hover:bg-[#f5f0eb]'}`}>
                        <input 
                          type="radio" 
                          className="text-[#690008] focus:ring-[#690008] w-4 h-4" 
                          name="firstpreg" 
                          checked={formData.firstPregnancy === 'no'} 
                          onChange={() => updateForm('firstPregnancy', 'no')} 
                        /> 
                        <span className="font-bold text-[#251817]">नहीं</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">अंतिम मासिक धर्म की तारीख (LMP) *</label>
                    <input 
                      type="date" 
                      className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors bg-white text-base text-[#251817] ${errors.lmp ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                      value={formData.lmp} 
                      onChange={e => updateForm('lmp', e.target.value)} 
                    />
                    {errors.lmp && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.lmp}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">वर्तमान वजन (किग्रा) *</label>
                    <input 
                      type="number" 
                      className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none transition-colors bg-white text-base text-[#251817] ${errors.weight ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                      placeholder="वजन दर्ज करें" 
                      value={formData.weight} 
                      onChange={e => updateForm('weight', e.target.value)} 
                    />
                    {errors.weight && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.weight}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">रक्त समूह (Blood Group) *</label>
                    <select 
                      className={`w-full border-2 rounded-xl px-4 py-3 focus:border-[#690008] outline-none bg-white text-base text-[#251817] ${errors.bloodGroup ? 'border-[#ba1a1a]' : 'border-[#e0bfbc]'}`}
                      value={formData.bloodGroup} 
                      onChange={e => updateForm('bloodGroup', e.target.value)}
                    >
                      <option value="" disabled>रक्त समूह चुनें</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                    {errors.bloodGroup && <p className="text-[#ba1a1a] text-xs mt-1 font-bold">{errors.bloodGroup}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5 text-[#251817]">पिछली जटिलताएं (यदि कोई हों)</label>
                    <select 
                      className="w-full border-2 border-[#e0bfbc] rounded-xl px-4 py-3 focus:border-[#690008] outline-none bg-white text-base text-[#251817]"
                      value={formData.complications[0] || ''} 
                      onChange={e => updateForm('complications', e.target.value ? [e.target.value] : [])}
                    >
                      <option value="">कोई नहीं</option>
                      <option value="एनीमिया (Anemia)">एनीमिया (Anemia)</option>
                      <option value="उच्च रक्तचाप (High BP)">उच्च रक्तचाप (High BP)</option>
                      <option value="मधुमेह (Diabetes)">मधुमेह (Diabetes)</option>
                      <option value="थायराइड (Thyroid)">थायराइड (Thyroid)</option>
                      <option value="अन्य">अन्य</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="flex flex-col gap-4">
                <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc] p-4 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#690008] rounded-l-2xl" />
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#e0bfbc]/30 pl-3">
                    <h3 className="font-bold flex items-center gap-2 text-[#251817]"><User className="w-5 h-5 text-[#484643]" /> व्यक्तिगत जानकारी</h3>
                    <button onClick={() => { setDirection(-1); setStep(1); }} className="text-sm font-bold text-[#690008] hover:underline">संपादित करें</button>
                  </div>
                  <div className="grid grid-cols-2 gap-y-3 pl-3">
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">पूरा नाम</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">उम्र</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.age} वर्ष</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-[#484643] mb-0.5">पता</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.address}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc] p-4 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#c9a227] rounded-l-2xl" />
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#e0bfbc]/30 pl-3">
                    <h3 className="font-bold flex items-center gap-2 text-[#251817]"><CreditCard className="w-5 h-5 text-[#484643]" /> पहचान विवरण</h3>
                    <button onClick={() => { setDirection(-1); setStep(2); }} className="text-sm font-bold text-[#690008] hover:underline">संपादित करें</button>
                  </div>
                  <div className="grid grid-cols-2 gap-y-3 pl-3">
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">आधार नंबर</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.aadhaar}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">मोबाइल नंबर</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.mobile}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-[#484643] mb-0.5">आयुष्मान कार्ड</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.ayushman}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-[#e0bfbc] p-4 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2e7d32] rounded-l-2xl" />
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#e0bfbc]/30 pl-3">
                    <h3 className="font-bold flex items-center gap-2 text-[#251817]"><Activity className="w-5 h-5 text-[#484643]" /> स्वास्थ्य विवरण</h3>
                    <button onClick={() => { setDirection(-1); setStep(3); }} className="text-sm font-bold text-[#690008] hover:underline">संपादित करें</button>
                  </div>
                  <div className="grid grid-cols-2 gap-y-3 pl-3">
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">पहली गर्भावस्था</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.firstPregnancy === 'yes' ? 'हाँ' : 'नहीं'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">वर्तमान वजन</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.weight} किग्रा</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">अंतिम माहवारी (LMP)</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.lmp ? formData.lmp.split('-').reverse().join('-') : ''}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#484643] mb-0.5">रक्त समूह</p>
                      <p className="text-sm text-[#251817] font-bold">{formData.bloodGroup}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-xs text-[#484643] mb-0.5">पिछली जटिलताएं</p>
                      {formData.complications.length > 0 ? (
                        <p className="text-sm text-[#ba1a1a] bg-[#ffdad6] inline-block px-2 py-0.5 rounded-lg font-bold mt-1 border border-[#e0bfbc]">{formData.complications.join(', ')}</p>
                      ) : (
                        <p className="text-sm text-[#484643] font-bold">कोई नहीं</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className={`bg-white rounded-2xl p-4 border border-[#e0bfbc] mt-2 flex items-start gap-3 ${errors.consent ? 'border-[#ba1a1a] bg-[#ffdad6]/30' : ''}`}>
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="mt-1 text-[#690008] focus:ring-[#690008] rounded w-5 h-5 border-[#e0bfbc] cursor-pointer"
                    checked={formData.consent}
                    onChange={(e) => updateForm('consent', e.target.checked)}
                  />
                  <label htmlFor="consent" className="text-sm text-[#251817] leading-snug cursor-pointer font-medium">
                    मैं पुष्टि करती हूँ कि ऊपर दी गई सभी जानकारी मेरी जानकारी के अनुसार सत्य और सटीक है। मैं स्वास्थ्य विभाग को मातृ एवं शिशु स्वास्थ्य सेवाओं के लिए इस डेटा का उपयोग करने की सहमति देती हूँ।
                  </label>
                </div>
                {errors.consent && <p className="text-[#ba1a1a] text-sm font-bold">{errors.consent}</p>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Action Area */}
      <div className="fixed bottom-0 w-full bg-white border-t border-[#e0bfbc] p-4 pb-6 flex gap-4 max-w-[448px] mx-auto left-0 right-0 z-40">
        {step > 1 && (
          <motion.button 
            onClick={prevStep}
            whileTap={{ scale: 0.97 }}
            className="flex-1 h-14 rounded-xl border-2 border-[#e0bfbc] text-[#251817] font-bold hover:bg-[#f5f0eb] transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" /> पीछे
          </motion.button>
        )}
        <motion.button 
          onClick={step === 4 ? handleComplete : nextStep}
          disabled={step === 4 && (!formData.consent || loading)}
          whileTap={{ scale: 0.97 }}
          className={`flex-[2] h-14 rounded-xl bg-[#690008] text-white font-bold flex items-center justify-center gap-2 shadow-md transition-all ${step === 4 && (!formData.consent || loading) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              {step === 4 ? 'सबमिट करें' : 'आगे बढ़ें'}
              {step < 4 && <ArrowRight className="w-5 h-5" />}
              {step === 4 && <Check className="w-5 h-5" />}
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
