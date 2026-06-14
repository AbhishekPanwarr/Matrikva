import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/Layouts';
import { BookOpen, PlayCircle, Clock, Award, CheckCircle2, ArrowRight, Star, Lock, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BottomSheet from '../components/BottomSheet';

const modules = [
  { id: 1, title: 'गर्भावस्था की पहचान', progress: 100, status: 'completed' as const, duration: '15 मिनट', modules: 5, completed: 5, description: 'गर्भावस्था की शुरुआती पहचान, लक्षण, और प्रारंभिक देखभाल।' },
  { id: 2, title: 'ANC विज़िट प्रोटोकॉल', progress: 75, status: 'in_progress' as const, duration: '25 मिनट', modules: 8, completed: 6, description: 'ANC विज़िट के चरण, जाँच प्रक्रिया, और रिकॉर्ड रखना।' },
  { id: 3, title: 'जोखिम कारक पहचानें', progress: 0, status: 'locked' as const, duration: '20 मिनट', modules: 6, completed: 0, description: 'HRP मामलों की पहचान, रेफ़रल प्रोटोकॉल, और आपातकालीन प्रबंधन।' },
  { id: 4, title: 'प्रसव पूर्व तैयारी', progress: 0, status: 'locked' as const, duration: '30 मिनट', modules: 10, completed: 0, description: 'प्रसव से पहले की तैयारी, बर्थ प्लान, और आपातकालीन योजना।' },
];

const achievements = [
  { icon: '🏥', title: 'ANC Expert', desc: '50 ANC विज़िट पूर्ण', earned: true },
  { icon: '🩸', title: 'HRP Hero', desc: '10 हाई रिस्क मामले निगरानी', earned: true },
  { icon: '📚', title: 'Learner', desc: '5 मॉड्यूल पूर्ण', earned: false },
];

export default function Training() {
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState<typeof modules[0] | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<typeof achievements[0] | null>(null);
  const [showLockedInfo, setShowLockedInfo] = useState(false);

  return (
    <MainLayout title="सीखें और बढ़ें" className="bg-[#FDFBF9]">
      <div className="px-4 py-4 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#8B1C1C]">3</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">पूर्ण मॉड्यूल</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#8B1C1C]">42</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">अंक</div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/40 shadow-sm text-center">
            <div className="text-2xl font-black text-[#8B1C1C]">7</div>
            <div className="text-[11px] text-[#605e5a] font-bold mt-1">बैज</div>
          </div>
        </div>

        {/* Featured */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-[#8B1C1C] rounded-2xl p-5 text-white relative overflow-hidden shadow-lg"
        >
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <PlayCircle className="w-5 h-5" />
              <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded-full">नया</span>
            </div>
            <h3 className="font-bold text-lg mb-1">एनीमिया पहचान और प्रबंधन</h3>
            <p className="text-white/80 text-sm mb-3">गंभीर एनीमिया के लक्षण, Hb जाँच, और IFA सप्लीमेंटेशन</p>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4" />
              <span>20 मिनट</span>
              <span className="mx-1">•</span>
              <span>8 मॉड्यूल</span>
            </div>
          </div>
        </motion.div>

        {/* Modules List */}
        <div>
          <h3 className="font-bold text-lg text-[#251817] mb-3">ट्रेनिंग मॉड्यूल</h3>
          <div className="space-y-3">
            {modules.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                onClick={() => {
                  if (m.status === 'locked') {
                    setShowLockedInfo(true);
                  } else {
                    setSelectedModule(m);
                  }
                }}
                className={cn(
                  "bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 cursor-pointer active:scale-[0.98] transition-transform",
                  m.status === 'locked' ? "border-[#e0bfbc]/30 opacity-70" : "border-[#e0bfbc]/40 hover:shadow-md"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                  m.status === 'completed' ? "bg-[#216e39]/10 text-[#216e39]" :
                  m.status === 'in_progress' ? "bg-[#8B1C1C]/10 text-[#8B1C1C]" :
                  "bg-[#605e5a]/10 text-[#605e5a]"
                )}>
                  {m.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> :
                   m.status === 'locked' ? <Lock className="w-6 h-6" /> :
                   <BookOpen className="w-6 h-6" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-[#251817] text-sm">{m.title}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-[#605e5a]">
                    <Clock className="w-3 h-3" />
                    <span>{m.duration}</span>
                    <span>{m.completed}/{m.modules} मॉड्यूल</span>
                  </div>
                  {m.status !== 'locked' && (
                    <div className="mt-2">
                      <div className="h-1.5 bg-[#e0bfbc]/30 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            m.status === 'completed' ? "bg-[#216e39]" : "bg-[#8B1C1C]"
                          )}
                          style={{ width: `${m.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
                {m.status === 'in_progress' && (
                  <button className="p-2 rounded-full bg-[#8B1C1C]/10 text-[#8B1C1C]">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="font-bold text-lg text-[#251817] mb-3">उपलब्धियाँ</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {achievements.map((a, i) => (
              <button
                key={i}
                onClick={() => setSelectedAchievement(a)}
                className={cn(
                  "min-w-[140px] bg-white rounded-2xl p-4 border shadow-sm text-center transition-transform active:scale-95",
                  a.earned ? "border-[#e0bfbc]/40" : "border-[#e0bfbc]/30 opacity-60"
                )}
              >
                <div className="text-3xl mb-2">{a.icon}</div>
                <h4 className="font-bold text-sm text-[#251817]">{a.title}</h4>
                <p className="text-[10px] text-[#605e5a] mt-1">{a.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Module Detail Bottom Sheet */}
      <BottomSheet isOpen={!!selectedModule} onClose={() => setSelectedModule(null)} title={selectedModule?.title || ''}>
        {selectedModule && (
          <div className="px-5 py-4 pb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center",
                selectedModule.status === 'completed' ? "bg-[#216e39]/10 text-[#216e39]" : "bg-[#8B1C1C]/10 text-[#8B1C1C]"
              )}>
                {selectedModule.status === 'completed' ? <CheckCircle2 className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
              </div>
              <div>
                <p className="text-sm text-[#605e5a] font-medium">{selectedModule.duration} • {selectedModule.modules} मॉड्यूल</p>
                <p className="text-xs text-[#605e5a] font-medium">{selectedModule.completed}/{selectedModule.modules} पूर्ण</p>
              </div>
            </div>
            <p className="text-sm text-[#251817] font-medium mb-6">{selectedModule.description}</p>
            <div className="h-2 bg-[#e0bfbc]/30 rounded-full overflow-hidden mb-6">
              <div className={cn("h-full rounded-full transition-all", selectedModule.status === 'completed' ? "bg-[#216e39]" : "bg-[#8B1C1C]")} style={{ width: `${selectedModule.progress}%` }} />
            </div>
            <button className="w-full bg-[#8B1C1C] text-white py-3 rounded-2xl font-bold text-sm hover:bg-[#6B1414] transition-colors active:scale-95">
              {selectedModule.status === 'completed' ? 'फिर से देखें' : 'जारी रखें'}
            </button>
          </div>
        )}
      </BottomSheet>

      {/* Achievement Detail Bottom Sheet */}
      <BottomSheet isOpen={!!selectedAchievement} onClose={() => setSelectedAchievement(null)} title={selectedAchievement?.title || ''}>
        {selectedAchievement && (
          <div className="px-5 py-4 pb-8 text-center">
            <div className="text-6xl mb-4">{selectedAchievement.icon}</div>
            <h3 className="text-xl font-bold text-[#251817] mb-2">{selectedAchievement.title}</h3>
            <p className="text-sm text-[#605e5a] font-medium mb-4">{selectedAchievement.desc}</p>
            <div className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold",
              selectedAchievement.earned ? "bg-[#216e39]/10 text-[#216e39]" : "bg-[#e0bfbc]/20 text-[#605e5a]"
            )}>
              {selectedAchievement.earned ? <Award className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              {selectedAchievement.earned ? 'अर्जित' : 'लॉक्ड'}
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Locked Info Toast */}
      <AnimatePresence>
        {showLockedInfo && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 bg-[#251817] text-white px-4 py-3 rounded-2xl shadow-lg z-50 flex items-center gap-3 font-bold text-sm"
          >
            <Lock className="w-5 h-5 text-[#C9A227]" />
            <span>पिछला मॉड्यूल पूर्ण करें।</span>
            <button onClick={() => setShowLockedInfo(false)} className="ml-auto p-1">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  );
}

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}
