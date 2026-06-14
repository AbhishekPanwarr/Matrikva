import React from 'react';
import { motion } from 'motion/react';
import type { TabState } from '../types';

// Custom SVG icons matching Figma design exactly
function HomeIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function PregnancyIcon({ className, isActive }: { className?: string; isActive?: boolean }) {
  return (
    <div
      className={`w-6 h-6 ${className}`}
      style={{
        maskImage: 'url(/tab2.svg)',
        WebkitMaskImage: 'url(/tab2.svg)',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
        backgroundColor: isActive ? '#690008' : '#484643',
      }}
    />
  );
}

function LightbulbIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6s2 3 2 3h4s1-1.5 2-3 3-3.5 3-6a7 7 0 0 0-7-7z" />
    </svg>
  );
}

function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function BottomNav({ currentTab, setCurrentTab }: { currentTab: TabState; setCurrentTab: (tab: TabState) => void }) {
  const tabs = [
    { id: 'home' as TabState, label: 'होम', icon: HomeIcon },
    { id: 'pregnancy' as TabState, label: 'गर्भावस्था', icon: PregnancyIcon },
    { id: 'suggestions' as TabState, label: 'सुझाव', icon: LightbulbIcon },
    { id: 'schemes' as TabState, label: 'योजनाएं', icon: DocumentIcon },
    { id: 'helpline' as TabState, label: 'हेल्पलाइन', icon: PhoneIcon },
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-[448px] bg-white border-t border-[#e0bfbc] flex justify-between px-2 py-2 z-50">
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        const Icon = tab.icon;
        return (
          <motion.button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center justify-center py-1 px-3 min-w-[60px] flex-1 relative"
          >
            {isActive && (
              <motion.div
                layoutId="activeTabBg"
                className="absolute inset-0 bg-[#ffdad6] rounded-2xl"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <div className="relative z-10 flex flex-col items-center">
              <Icon 
                className={`w-6 h-6 ${isActive ? 'text-[#690008]' : 'text-[#484643]'}`}
                isActive={isActive}
              />
              <span className={`text-[10px] font-semibold mt-1 font-heading ${isActive ? 'text-[#690008]' : 'text-[#484643]'}`}>
                {tab.label}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
