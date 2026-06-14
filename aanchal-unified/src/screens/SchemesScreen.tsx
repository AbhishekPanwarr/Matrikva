import { useState, useCallback } from 'react';
import { Info, RefreshCw, ChevronDown, ChevronUp, CheckCircle2, Clock, AlertCircle, MapPin, Phone, FileText, Users, Package, ArrowRight, X, ExternalLink, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SchemeDetail {
  id: number;
  title: string;
  amount: string;
  status: 'received' | 'pending' | 'active' | 'apply';
  tag: 'health' | 'family';
  description: string;
  eligibility: string[];
  howToApply: string[];
  documents: string[];
  benefits: string[];
  contact?: string;
  nextStep?: string;
  verifiedDate?: string;
  expectedDate?: string;
  details?: string[];
}

const schemes: SchemeDetail[] = [
  {
    id: 0,
    title: 'जननी सुरक्षा योजना (JSY)',
    amount: '₹6,000 (ग्रामीण)',
    status: 'received',
    tag: 'health',
    description: 'संस्थागत प्रसव को प्रोत्साहित करने के लिए वित्तीय सहायता।',
    eligibility: ['ग्रामीण क्षेत्र में रहने वाली गर्भवती महिला', '19 वर्ष से अधिक आयु', 'BPL/APL दोनों श्रेणी के लिए'],
    howToApply: ['ASHA दीदी से संपर्क करें', 'प्रसव से पहले ANM/PHC में पंजीकरण', 'संस्थागत प्रसव के बाद आवेदन'],
    documents: ['आधार कार्ड', 'बैंक पासबुक', 'प्रसव प्रमाण पत्र', 'BPL राशन कार्ड (यदि लागू)'],
    benefits: ['प्रसव के लिए ₹1,400', 'पोस्ट-नेटल केयर के लिए ₹500', 'शिशु केयर के लिए ₹600'],
    contact: 'ASHA: 9876543211',
    verifiedDate: '24/10/2023',
    details: ['संस्थागत प्रसव - सत्यापित', 'आधार लिंक - सत्यापित'],
  },
  {
    id: 1,
    title: 'PMMVY',
    amount: '₹5,000 (3 किस्तों में)',
    status: 'pending',
    tag: 'health',
    description: 'प्रधानमंत्री मातृ वंदना योजना - गर्भावस्था और प्रसव के लिए वित्तीय सहायता।',
    eligibility: ['19+ वर्ष की पहली गर्भावस्था', 'गर्भावस्था की पहली जाँच के बाद', 'आधार-बैंक लिंक आवश्यक'],
    howToApply: ['ICDS/ASHA के माध्यम से आवेदन', 'FMMBS पोर्टल पर ऑनलाइन आवेदन', 'AWC/ANM केंद्र पर जाएं'],
    documents: ['आधार कार्ड', 'बैंक पासबुक', 'MCP कार्ड', 'गर्भावस्था पंजीकरण प्रमाण'],
    benefits: ['पहली किस्त: ₹1,000 (गर्भावस्था पंजीकरण)', 'दूसरी किस्त: ₹2,000 (ANC जाँच)', 'तीसरी किस्त: ₹2,000 (प्रसव)'],
    contact: 'हैल्पलाइन: 011-23382393',
    nextStep: 'दूसरी किस्त का भुगतान लंबित',
    expectedDate: '15 अगस्त 2026',
  },
  {
    id: 2,
    title: 'शिशु सुरक्षा कार्यक्रम (JSSK)',
    amount: 'मुफ्त सेवाएं सक्रिय',
    status: 'active',
    tag: 'health',
    description: 'गर्भवती महिलाओं और शिशुओं के लिए मुफ्त सेवाएं और परिवहन।',
    eligibility: ['सभी गर्भवती महिलाएं', 'सभी 0-1 वर्ष के शिशु', 'सभी BPL/APL श्रेणी के लिए'],
    howToApply: ['स्वतः पंजीकृत - किसी आवेदन की आवश्यकता नहीं', 'निकटतम सरकारी अस्पताल में दिखाएं'],
    documents: ['MCP/ANC कार्ड', 'पहचान प्रमाण'],
    benefits: ['मुफ्त प्रसव सेवाएं', 'मुफ्त एम्बुलेंस परिवहन', 'मुफ्त दवाइयां और जाँच', 'मुफ्त रक्त'],
    contact: 'निकटतम PHC/CHC संपर्क करें',
    nextStep: 'अगली ANC जाँच में JSSK कार्ड दिखाएं',
  },
  {
    id: 3,
    title: 'आयुष्मान भारत',
    amount: '₹5 लाख तक मुफ़्त इलाज',
    status: 'apply',
    tag: 'health',
    description: 'गरीबी रेखा से नीचे के परिवारों के लिए स्वास्थ्य बीमा योजना।',
    eligibility: ['SECC 2011 के अनुसार BPL परिवार', 'सामाजिक-आर्थिक जनगणना में सूचीबद्ध', '1.5 लाख से कम वार्षिक आय (ग्रामीण)'],
    howToApply: ['आयुष्मान मित्र केंद्र पर जाएं', 'सरकारी अस्पताल में सहायता केंद्र', 'आधार-बेस्ड KYC'],
    documents: ['आधार कार्ड', 'परिवार का राशन कार्ड', 'आय प्रमाण', 'पासपोर्ट साइज फोटो'],
    benefits: ['₹5 लाख तक मुफ्त इलाज प्रति परिवार', '1,500 से अधिक सूचीबद्ध प्रक्रियाएं', 'सरकारी और निजी अस्पताल दोनों में मान्य'],
    contact: 'आयुष्मान मित्र: 14555',
    nextStep: 'आयुष्मान मित्र केंद्र पर जाएं और आवेदन करें',
  },
  {
    id: 4,
    title: 'एनीमिया मुक्त भारत',
    amount: 'मुफ़्त आयरन फोलिक एसिड',
    status: 'active',
    tag: 'health',
    description: 'गर्भवती महिलाओं को नियमित आयरन और फोलिक एसिड टैबलेट।',
    eligibility: ['सभी गर्भवती महिलाएं', 'पूरे गर्भावस्था काल के दौरान', 'सभी सरकारी स्वास्थ्य केंद्रों पर उपलब्ध'],
    howToApply: ['स्वतः उपलब्ध - ASHA/ANM से संपर्क करें', 'गांव के सब centers पर मुफ्त वितरण'],
    documents: ['MCP/ANC कार्ड', 'कोई आवेदन आवश्यक नहीं'],
    benefits: ['नियमित आयरन टैबलेट (100 दिन)', 'फोलिक एसिड टैबलेट', 'आयरन युक्त चावल/दाल (यदि उपलब्ध)'],
    contact: 'ASHA/ANM से संपर्क करें',
    nextStep: 'अगली ANC जाँच में आयरन टैबलेट प्राप्त करें',
  },
  {
    id: 5,
    title: 'जल जीवन मिशन (नल कनेक्शन)',
    amount: 'हर घर नल - सुरक्षित पेयजल',
    status: 'apply',
    tag: 'family',
    description: 'प्रत्येक ग्रामीण घर में नल के माध्यम से सुरक्षित पेयजल पहुंचाना।',
    eligibility: ['ग्रामीण क्षेत्र में निवासी', 'BPL/APL दोनों के लिए', 'जल संग्रहण संरचना आवश्यक'],
    howToApply: ['ग्राम पंचायत/पंचायत सचिव से संपर्क करें', 'जल समिति के माध्यम से आवेदन', 'आधार लिंक आवश्यक'],
    documents: ['आधार कार्ड', 'पंचायत से निवास प्रमाण', 'BPL राशन कार्ड (यदि लागू)'],
    benefits: ['घरेलू नल कनेक्शन मुफ्त', '55 LPCD पानी की आपूर्ति', 'जल गुणवत्ता जाँच नियमित'],
    contact: 'पंचायत सचिव / ग्राम विकास अधिकारी',
    nextStep: 'पंचायत कार्यालय में आवेदन जमा करें',
  },
  {
    id: 6,
    title: 'स्वच्छ भारत मिशन (शौचालय)',
    amount: 'व्यक्तिगत घरेलू शौचालय',
    status: 'received',
    tag: 'family',
    description: 'ग्रामीण क्षेत्रों में व्यक्तिगत शौचालय निर्माण के लिए वित्तीय सहायता।',
    eligibility: ['ग्रामीण क्षेत्र में निवासी', 'शौचालय से वंचित घर', 'BPL/APL दोनों के लिए मान्य'],
    howToApply: ['ग्राम पंचायत से संपर्क करें', 'स्वच्छ भारत मिशन के आवेदन फॉर्म भरें', 'Panchayat Secretary से मंजूरी'],
    documents: ['आधार कार्ड', 'पंचायत से निवास प्रमाण', 'पारिवारिक ID', 'भूमि स्वामित्व प्रमाण'],
    benefits: ['शौचालय निर्माण के लिए ₹12,000', 'विभिन्न डिजाइन के विकल्प', 'स्वच्छता और स्वास्थ्य में सुधार'],
    contact: 'पंचायत सचिव: 9876543212',
    verifiedDate: '10/01/2024',
    details: ['शौचालय निर्माण पूर्ण', 'IBT (Individual Beneficiary Toilet) ID सत्यापित'],
  },
  {
    id: 7,
    title: 'मनरेगा (रोजगार गारंटी)',
    amount: '100 दिन का गारंटीशुदा काम',
    status: 'received',
    tag: 'family',
    description: 'ग्रामीण क्षेत्रों में गारंटीशुदा रोजगार और संपत्ति निर्माण।',
    eligibility: ['18+ वर्ष का ग्रामीण निवासी', 'जॉब कार्ड होना आवश्यक', 'जॉब कार्ड में परिवार के सभी सदस्य'],
    howToApply: ['ग्राम पंचायत में जॉब कार्ड बनवाएं', 'पंचायत सचिव से आवेदन', '15 दिनों में काम का आवंटन'],
    documents: ['आधार कार्ड', 'पंचायत से निवास प्रमाण', 'पासपोर्ट साइज फोटो', 'बैंक खाता विवरण'],
    benefits: ['100 दिन प्रति वर्ष गारंटीशुदा रोजगार', 'मजदूरी: ₹220-280/दिन (राज्य-वार)', 'सामुदायिक संपत्ति निर्माण'],
    contact: 'पंचायत सचिव / BDO कार्यालय',
    verifiedDate: '05/03/2024',
    details: ['जॉब कार्ड सत्यापित', '75 दिन का काम पूर्ण'],
  },
  {
    id: 8,
    title: 'प्रधानमंत्री उज्ज्वला योजना',
    amount: 'मुफ़्त एलपीजी कनेक्शन',
    status: 'apply',
    tag: 'family',
    description: 'गरीबी रेखा से नीचे के परिवारों को मुफ्त एलपीजी गैस कनेक्शन।',
    eligibility: ['BPL राशन कार्ड धारक', 'SECC 2011 में सूचीबद्ध', 'महिला मुखिया के नाम पर आवेदन'],
    howToApply: ['निकटतम LPG वितरक से संपर्क करें', 'ऑनलाइन: mylpg.in', 'उज्ज्वला मित्र केंद्र पर जाएं'],
    documents: ['BPL राशन कार्ड', 'आधार कार्ड (महिला मुखिया)', 'बैंक खाता विवरण', 'पासपोर्ट साइज फोटो'],
    benefits: ['मुफ्त एलपीजी कनेक्शन', 'मुफ्त स्टोव और पहली रिफिल', 'सब्सिडी वाली रिफिल (Rs. 200-300/सिलेंडर)'],
    contact: 'LPG हेल्पलाइन: 1800-2333-555',
    nextStep: 'निकटतम LPG वितरक से संपर्क करें और आवेदन करें',
  },
  {
    id: 9,
    title: 'पीएम आवास योजना (ग्रामीण)',
    amount: 'पक्का घर सहायता',
    status: 'pending',
    tag: 'family',
    description: 'गरीबी रेखा से नीचे के ग्रामीण परिवारों को पक्का घर निर्माण के लिए वित्तीय सहायता।',
    eligibility: ['SECC 2011 में गृहहीन/कच्चा घर वाले', 'BPL राशन कार्ड धारक', 'महिला मुखिया/संयुक्त स्वामित्व आवश्यक'],
    howToApply: ['ग्राम पंचायत/सचिव से संपर्क करें', 'BDO/DRDA कार्यालय में आवेदन', 'आवास पोर्टल पर ऑनलाइन आवेदन'],
    documents: ['आधार कार्ड', 'BPL राशन कार्ड', 'पंचायत से निवास प्रमाण', 'भूमि स्वामित्व प्रमाण', 'बैंक खाता विवरण'],
    benefits: ['₹1.2 लाख तक सहायता (3 किस्तों में)', 'मजदूरी के लिए मनरेगा से जोड़ा जा सकता है', 'स्वच्छ शौचालय और बिजली कनेक्शन'],
    contact: 'BDO/DRDA कार्यालय: 9876543213',
    nextStep: 'BDO कार्यालय में आवेदन जमा करें',
    expectedDate: '30 सितम्बर 2026',
  },
];

export default function SchemesScreen() {
  const [openSt, setOpenSt] = useState<number | null>(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeApply, setActiveApply] = useState<SchemeDetail | null>(null);

  const toggle = useCallback((idx: number) => {
    setOpenSt(openSt === idx ? null : idx);
  }, [openSt]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const openApply = (scheme: SchemeDetail) => {
    setActiveApply(scheme);
  };

  const closeApply = () => {
    setActiveApply(null);
  };

  const totalAmount = 11000;
  const receivedCount = schemes.filter(s => s.status === 'received').length;
  const totalCount = schemes.length;

  const statusConfig = {
    received: { bg: 'bg-[#e8f5e9]', text: 'text-[#2e7d32]', label: 'प्राप्त', icon: CheckCircle2 },
    pending: { bg: 'bg-[#fffde7]', text: 'text-[#f9a825]', label: 'लंबित', icon: Clock },
    active: { bg: 'bg-[#ffdad6]', text: 'text-[#690008]', label: 'सक्रिय', icon: CheckCircle2 },
    apply: { bg: 'bg-[#f5dddb]', text: 'text-[#690008]', label: 'आवेदन करें', icon: AlertCircle },
  };

  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] pb-24">
      {/* Header */}
      <div className="bg-[#690008] text-white p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-white text-[#690008] rounded-full w-7 h-7 flex items-center justify-center">
            <Info size={18} className="stroke-[2.5px]" />
          </div>
          <h1 className="text-xl font-bold tracking-wide font-heading">योजनाएं और लाभ</h1>
        </div>
        <button onClick={handleRefresh}>
          <RefreshCw size={22} className={`stroke-[2.5px] ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="p-4 space-y-7 pt-6">
        {/* Total Benefits Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-[#690008] text-white rounded-3xl p-6 shadow-xl shadow-[#690008]/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <p className="text-[13px] opacity-90 mb-1 font-medium">कुल अनुमानित लाभ</p>
          <motion.h2
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="text-[40px] font-black tracking-tight mb-2 leading-none font-heading"
          >
            ₹{totalAmount.toLocaleString('hi-IN')}
          </motion.h2>
          <p className="text-xs opacity-80 mb-6 font-medium">स्वास्थ्य योजनाएं: 5 | परिवार योजनाएं: 5</p>

          <div className="bg-white/10 rounded-2xl p-3.5 flex gap-3.5 items-center backdrop-blur-md border border-white/20">
            <div className="w-10 h-10 rounded-full bg-[#2e7d32] flex items-center justify-center shrink-0">
              <CheckCircle2 className="text-white" size={24} />
            </div>
            <div>
              <p className="font-bold text-sm tracking-wide">{totalCount} में से {receivedCount} योजनाओं का लाभ प्राप्त</p>
              <p className="text-xs opacity-80 mt-0.5">अंतिम अपडेट: आज</p>
            </div>
          </div>
        </motion.div>

        {/* Schemes List */}
        <div>
          <h3 className="font-black text-xl text-[#251817] mb-4 ml-1 font-heading">आपकी योजनाएं</h3>
          <div className="space-y-3">
            {schemes.map((scheme, idx) => {
              const status = statusConfig[scheme.status];
              const StatusIcon = status.icon;
              const isOpen = openSt === scheme.id;

              return (
                <motion.div
                  key={scheme.id}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`bg-white rounded-2xl shadow-sm border border-[#e0bfbc]/50 overflow-hidden transition-all duration-200 ${
                    scheme.status === 'received' ? 'border-l-[6px] border-l-[#2e7d32]' :
                    scheme.status === 'active' ? 'border-l-[6px] border-l-[#690008]' :
                    'border-l-[6px] border-l-[#f9a825]'
                  }`}
                >
                  {/* Header - Always clickable */}
                  <div className="p-5 flex cursor-pointer" onClick={() => toggle(scheme.id)}>
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 mr-4 ${scheme.tag === 'family' ? 'bg-[#e8f5e9]' : 'bg-[#ffdad6]'}`}>
                      {scheme.tag === 'family' ? <Users className="text-[#2e7d32]" size={24} /> : <Package className="text-[#690008]" size={24} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-[#251817] text-[17px] leading-snug font-heading">{scheme.title}</h3>
                        {scheme.tag === 'family' && <span className="bg-[#e8f5e9] text-[#2e7d32] text-[10px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1.5 shrink-0 whitespace-nowrap"><div className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]"></div>परिवार</span>}
                        {isOpen ? <ChevronUp size={22} className="text-[#484643] shrink-0" /> : <ChevronDown size={22} className="text-[#484643] shrink-0" />}
                      </div>
                      <p className="text-[13px] font-medium text-[#484643] mt-1 mb-2.5">{scheme.amount}</p>

                      <div className="flex items-center gap-2">
                        <span className={`${status.bg} ${status.text} text-[11px] px-2.5 py-1 rounded-md inline-flex items-center gap-1 font-bold tracking-wide`}>
                          <StatusIcon size={12} /> {status.label}
                        </span>
                        {scheme.status === 'apply' && (
                          <button
                            onClick={(e) => { e.stopPropagation(); openApply(scheme); }}
                            className="text-[#690008] border border-[#690008] text-[11px] px-3.5 py-1.5 rounded-md hover:bg-[#ffdad6] font-bold tracking-wide transition-colors flex items-center gap-1"
                          >
                            <FileText size={11} /> लागू करें
                          </button>
                        )}
                        {scheme.status === 'pending' && scheme.expectedDate && (
                          <span className="text-[#484643] text-[11px] font-medium">अनुमानित: {scheme.expectedDate}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0 border-t border-[#e0bfbc]/30">
                          <div className="mt-4 text-sm space-y-4">
                            {/* Description */}
                            <p className="text-[#484643] font-medium leading-relaxed text-[13px]">{scheme.description}</p>

                            {/* Eligibility */}
                            <div>
                              <p className="font-bold text-[#251817] text-[13px] mb-2 flex items-center gap-1.5">
                                <CheckCircle2 size={14} className="text-[#690008]" /> पात्रता
                              </p>
                              <div className="space-y-1.5">
                                {scheme.eligibility.map((item, i) => (
                                  <p key={i} className="flex items-center gap-2 text-[#484643] text-[12px] font-medium">
                                    <span className="w-1.5 h-1.5 bg-[#e0bfbc] rounded-full shrink-0" /> {item}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {/* How to Apply */}
                            <div>
                              <p className="font-bold text-[#251817] text-[13px] mb-2 flex items-center gap-1.5">
                                <FileText size={14} className="text-[#690008]" /> आवेदन कैसे करें
                              </p>
                              <div className="space-y-1.5">
                                {scheme.howToApply.map((item, i) => (
                                  <p key={i} className="flex items-center gap-2 text-[#484643] text-[12px] font-medium">
                                    <span className="w-5 h-5 bg-[#f5dddb] rounded-full flex items-center justify-center text-[10px] font-bold text-[#690008] shrink-0">{i + 1}</span> {item}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {/* Documents */}
                            <div>
                              <p className="font-bold text-[#251817] text-[13px] mb-2 flex items-center gap-1.5">
                                <FileText size={14} className="text-[#690008]" /> आवश्यक दस्तावेज
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {scheme.documents.map((doc, i) => (
                                  <span key={i} className="bg-[#f5f0eb] text-[#484643] text-[11px] px-2.5 py-1 rounded-md font-medium border border-[#e0bfbc]/50">
                                    {doc}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Benefits */}
                            <div>
                              <p className="font-bold text-[#251817] text-[13px] mb-2 flex items-center gap-1.5">
                                <CheckCircle2 size={14} className="text-[#2e7d32]" /> लाभ
                              </p>
                              <div className="space-y-1.5">
                                {scheme.benefits.map((benefit, i) => (
                                  <p key={i} className="flex items-center gap-2 text-[#484643] text-[12px] font-medium">
                                    <CheckCircle2 size={12} className="text-[#2e7d32] shrink-0" /> {benefit}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {/* Contact */}
                            {scheme.contact && (
                              <div className="bg-[#f5dddb]/30 rounded-xl p-3 border border-[#e0bfbc]/30">
                                <p className="font-bold text-[#251817] text-[13px] mb-1 flex items-center gap-1.5">
                                  <Phone size={14} className="text-[#690008]" /> संपर्क
                                </p>
                                <p className="text-[#484643] text-[12px] font-medium">{scheme.contact}</p>
                              </div>
                            )}

                            {/* Next Step / Action */}
                            {scheme.nextStep && (
                              <div className="bg-[#690008] rounded-xl p-3 text-white">
                                <p className="font-bold text-[13px] mb-1 flex items-center gap-1.5">
                                  <ArrowRight size={14} /> अगला कदम
                                </p>
                                <p className="text-[12px] opacity-90 font-medium">{scheme.nextStep}</p>
                              </div>
                            )}

                            {/* Status specific info */}
                            {scheme.status === 'received' && scheme.verifiedDate && (
                              <div className="bg-[#e8f5e9] rounded-xl p-3 border border-[#2e7d32]/20">
                                <p className="text-[#2e7d32] font-bold text-[13px] flex items-center gap-1.5">
                                  <CheckCircle2 size={14} /> लाभ प्राप्त - {scheme.verifiedDate}
                                </p>
                              </div>
                            )}

                            {scheme.status === 'pending' && scheme.expectedDate && (
                              <div className="bg-[#fffde7] rounded-xl p-3 border border-[#f9a825]/20">
                                <p className="text-[#f9a825] font-bold text-[13px] flex items-center gap-1.5">
                                  <Clock size={14} /> अनुमानित भुगतान: {scheme.expectedDate}
                                </p>
                              </div>
                            )}

                            {scheme.status === 'apply' && (
                              <button
                                onClick={() => openApply(scheme)}
                                className="w-full bg-[#690008] text-white font-bold py-3 rounded-xl text-[13px] flex items-center justify-center gap-2 hover:bg-[#8b1a1a] transition-colors shadow-md"
                              >
                                <FileText size={14} /> अभी आवेदन करें
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <AnimatePresence>
        {activeApply && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={closeApply}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#f5f0eb] w-full max-w-[400px] rounded-2xl p-5 shadow-2xl mx-4 max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#ffdad6] rounded-xl flex items-center justify-center">
                    <FileText size={20} className="text-[#690008]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#251817] font-heading">{activeApply.title}</h3>
                    <p className="text-xs text-[#484643] font-medium">{activeApply.amount}</p>
                  </div>
                </div>
                <button
                  onClick={closeApply}
                  className="p-2 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors"
                >
                  <X size={18} className="text-[#690008]" />
                </button>
              </div>

              <p className="text-[#484643] text-[13px] font-medium mb-4">{activeApply.description}</p>

              <div className="space-y-3 mb-4">
                <div className="bg-white rounded-xl p-3 border border-[#e0bfbc]/50">
                  <p className="font-bold text-[#251817] text-[13px] mb-2">आवश्यक दस्तावेज</p>
                  <div className="flex flex-wrap gap-2">
                    {activeApply.documents.map((doc, i) => (
                      <span key={i} className="bg-[#f5f0eb] text-[#484643] text-[11px] px-2.5 py-1 rounded-md font-medium border border-[#e0bfbc]/50">
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 border border-[#e0bfbc]/50">
                  <p className="font-bold text-[#251817] text-[13px] mb-2">आवेदन की प्रक्रिया</p>
                  <div className="space-y-1.5">
                    {activeApply.howToApply.map((step, i) => (
                      <p key={i} className="flex items-center gap-2 text-[#484643] text-[12px] font-medium">
                        <span className="w-5 h-5 bg-[#f5dddb] rounded-full flex items-center justify-center text-[10px] font-bold text-[#690008] shrink-0">{i + 1}</span> {step}
                      </p>
                    ))}
                  </div>
                </div>

                {activeApply.contact && (
                  <div className="bg-[#f5dddb]/30 rounded-xl p-3 border border-[#e0bfbc]/30">
                    <p className="font-bold text-[#251817] text-[13px] mb-1">संपर्क</p>
                    <p className="text-[#484643] text-[12px] font-medium">{activeApply.contact}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <a
                  href={`tel:${activeApply.contact?.match(/\d+/)?.[0] || '108'}`}
                  className="flex-1 bg-[#690008] text-white font-bold py-3 rounded-xl text-[13px] flex items-center justify-center gap-2 hover:bg-[#8b1a1a] transition-colors"
                >
                  <Phone size={14} /> कॉल करें
                </a>
                <button
                  onClick={closeApply}
                  className="flex-1 bg-white border-2 border-[#e0bfbc] text-[#484643] font-bold py-3 rounded-xl text-[13px] hover:bg-[#f5f0eb] transition-colors"
                >
                  बाद में
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
