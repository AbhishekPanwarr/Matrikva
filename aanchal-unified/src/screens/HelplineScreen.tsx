import { Menu, Info, PhoneCall, MessageSquare, Heart, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { ModalState } from '../types';

const contacts = [
  { id: '1', name: 'आशा दीदी - सुनीता', role: 'आपकी स्वास्थ्य कार्यकर्ता', phone: '9876543211', type: 'asha' as const, borderLeft: true },
  { id: '2', name: 'एएनएम - रीना शर्मा', role: 'उप-स्वास्थ्य केंद्र प्रभारी', phone: '9876543212', type: 'anm' as const },
  { id: '3', name: '102 एम्बुलेंस (जांच के लिए)', role: 'सुरक्षित परिवहन, निःशुल्क', phone: '102', type: 'ambulance' as const, iconOnly: true },
  { id: '4', name: '104 स्वास्थ्य सलाह', role: 'सामान्य स्वास्थ्य प्रश्न', phone: '104', type: 'helpline' as const },
  { id: '5', name: 'पति / परिवार', role: 'आपका आपातकालीन संपर्क', phone: '9876543210', type: 'family' as const },
];

export default function HelplineScreen({ onOpenModal }: { onOpenModal: (modal: ModalState) => void }) {
  return (
    <div className="min-h-[100dvh] bg-[#f5f0eb] pb-24">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-[#f5f0eb] border-b border-[#e0bfbc] sticky top-0 z-10">
        <Menu className="text-[#690008] w-6 h-6" />
        <h1 className="text-[22px] font-black text-[#690008] tracking-tight font-heading">सहायता और आपातकाल</h1>
        <Info className="text-[#690008] w-6 h-6" />
      </div>

      <div className="p-4 space-y-6 pt-6 pb-8">
        
        {/* Emergency Call */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center space-y-4"
        >
          <div className="bg-[#ffdad6] text-[#ba1a1a] p-4 rounded-2xl font-bold shadow-sm border border-[#ba1a1a]/20">
            आपातकालीन स्थिति में तुरंत 108 पर कॉल करें। नीचे बटन दबाएं।
          </div>
          <button 
            onClick={() => onOpenModal('ambulance')}
            className="w-full bg-[#ba1a1a] active:bg-[#93000a] transition-colors text-white text-xl font-black py-4 rounded-full shadow-lg shadow-[#ba1a1a]/20 flex justify-center items-center gap-3 hover:brightness-110"
          >
            <PhoneCall fill="white" size={24} /> 108 एम्बुलेंस बुलाएं
          </button>
        </motion.div>

        {/* Important Contacts */}
        <div>
          <h3 className="font-black text-xl text-[#251817] mb-4 ml-1 font-heading">महत्वपूर्ण संपर्क</h3>
          <div className="space-y-3">
            {contacts.map((contact, i) => (
              <motion.div 
                key={contact.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className={`bg-white rounded-2xl p-4 shadow-sm border border-[#e0bfbc]/50 flex items-center justify-between ${contact.borderLeft ? 'border-l-[6px] border-l-[#690008]' : ''}`}
              >
                <div className="flex-1 pr-4">
                  <h4 className="font-bold text-lg text-[#251817] mb-1 leading-snug font-heading">{contact.name}</h4>
                  <p className="text-[13px] text-[#484643] font-medium">{contact.role}</p>
                </div>
                <div className="flex gap-2.5 shrink-0">
                  {!contact.iconOnly && (
                    <a 
                      href={`sms:${contact.phone}`}
                      className="w-11 h-11 rounded-full bg-[#ffdad6]/50 hover:bg-[#ffdad6] transition-colors flex items-center justify-center text-[#690008] border border-[#e0bfbc]/50"
                    >
                      <MessageSquare size={20} />
                    </a>
                  )}
                  <a 
                    href={`tel:${contact.phone}`}
                    className="w-11 h-11 rounded-full bg-[#690008] hover:bg-[#8b1a1a] transition-colors flex items-center justify-center text-white shadow-md"
                  >
                    <PhoneCall size={20} fill="white" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mental Health Support */}
        <div>
          <h3 className="font-black text-xl text-[#251817] mb-4 ml-1 font-heading">मानसिक स्वास्थ्य सहायता</h3>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-[#f5dddb] rounded-3xl p-5 mb-5 shadow-sm border border-[#e0bfbc]"
          >
            <div className="flex gap-4 items-start mb-5">
              <div className="bg-[#690008] p-2.5 rounded-full shrink-0">
                <Heart className="text-white fill-current" size={20} />
              </div>
              <p className="text-[#251817] text-[15px] leading-[1.6] font-medium pt-1">
                अगर आप उदास, चिंतित या थकी हुई महसूस कर रही हैं, तो आप अकेली नहीं हैं। हमारी काउंसलर से बात करें।
              </p>
            </div>
            <a 
              href="tel:104"
              className="w-full bg-[#690008] active:bg-[#8b1a1a] transition-colors text-white font-black py-3.5 rounded-xl text-lg shadow-md block text-center"
            >
              काउंसलर से बात करें
            </a>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-3xl border border-[#e0bfbc]/50 p-5 flex flex-col items-center shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4 bg-[#ffdad6]/50 px-4 py-2.5 rounded-xl text-[#690008] w-full justify-center border border-[#e0bfbc]/50">
              <span className="font-black text-lg tracking-tight font-heading">क्या आपका मन उदास रहता है?</span>
            </div>
            <button 
              onClick={() => onOpenModal('epds')}
              className="w-full bg-[#ffdad6]/50 active:bg-[#ffdad6] transition-colors text-[#690008] font-bold py-3.5 rounded-xl border-2 border-[#e0bfbc]/50 text-[15px] hover:bg-[#ffdad6]"
            >
              स्क्रीनिंग शुरू करें
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
