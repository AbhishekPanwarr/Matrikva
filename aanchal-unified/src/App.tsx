import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import type { TabState, ModalState } from './types';
import { getStoredUserData, getStoredPregnancyData, calculatePregnancyData, savePregnancyData } from './types';
import HomeScreen from './screens/HomeScreen';
import PregnancyScreen from './screens/PregnancyScreen';
import SuggestionsScreen from './screens/SuggestionsScreen';
import SchemesScreen from './screens/SchemesScreen';
import HelplineScreen from './screens/HelplineScreen';
import LoginScreen from './screens/LoginScreen';
import RegistrationScreen from './screens/RegistrationScreen';
import SuccessScreen from './screens/SuccessScreen';
import BottomNav from './components/BottomNav';
import AncDetailsModal from './modals/AncDetailsModal';
import AncTimelineModal from './modals/AncTimelineModal';
import EpdsScreeningModal from './modals/EpdsScreeningModal';
import AmbulanceModal from './modals/AmbulanceModal';
import BloodDonorModal from './modals/BloodDonorModal';
import DeliveryPlaceModal from './modals/DeliveryPlaceModal';
import KickCounterModal from './modals/KickCounterModal';
import NgoMessageModal from './modals/NgoMessageModal';
import BirthPlanModal from './modals/BirthPlanModal';
import ChatBotModal from './modals/ChatBotModal';

const tabs: TabState[] = ['home', 'pregnancy', 'suggestions', 'schemes', 'helpline'];

type AuthView = 'login' | 'register' | 'success';

export default function App() {
  const [authView, setAuthView] = useState<AuthView | null>(() => {
    const isLoggedIn = localStorage.getItem('aanchal_user');
    return isLoggedIn ? null : 'login';
  });
  const [activeTab, setActiveTab] = useState<TabState>('home');
  
  const [activeModal, setActiveModal] = useState<ModalState | null>(null);

  // Ensure pregnancy data is calculated when user data exists
  useEffect(() => {
    const userData = getStoredUserData();
    const pregnancyData = getStoredPregnancyData();
    if (userData && !pregnancyData) {
      const pregData = calculatePregnancyData(userData.lmp, userData.weight);
      savePregnancyData(pregData);
    }
  }, []);

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (tabs.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openModal = (modal: ModalState) => setActiveModal(modal);
  const closeModal = () => setActiveModal(null);

  const handleLogin = () => setAuthView('login');
  const handleRegister = () => setAuthView('register');
  const handleSuccess = () => setAuthView('success');
  const handleAuthComplete = () => {
    localStorage.setItem('aanchal_user', 'true');
    setAuthView(null);
  };
  const handleLogout = () => {
    localStorage.removeItem('aanchal_user');
    localStorage.removeItem('aanchal_user_data');
    setAuthView('login');
  };

  if (authView === 'login') {
    return <LoginScreen onLogin={handleAuthComplete} onRegister={handleRegister} />;
  }
  if (authView === 'register') {
    return <RegistrationScreen onComplete={handleSuccess} />;
  }
  if (authView === 'success') {
    return <SuccessScreen onHome={handleAuthComplete} />;
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen onOpenModal={openModal} onTabChange={setActiveTab} onLogout={handleLogout} />;
      case 'pregnancy': return <PregnancyScreen onOpenModal={openModal} />;
      case 'suggestions': return <SuggestionsScreen onOpenModal={openModal} />;
      case 'schemes': return <SchemesScreen />;
      case 'helpline': return <HelplineScreen onOpenModal={openModal} />;
      default: return <PregnancyScreen onOpenModal={openModal} />;
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-[#d5c0bb]">
      <div className="w-full max-w-[448px] bg-[#f5f0eb] min-h-screen flex flex-col relative shadow-2xl shadow-[#2e1b1b]/20">
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          {renderScreen()}
        </main>
        <BottomNav currentTab={activeTab} setCurrentTab={setActiveTab} />

        <AnimatePresence>
          {activeModal === 'ancDetails' && <AncDetailsModal closeModal={closeModal} />}
          {activeModal === 'ancTimeline' && <AncTimelineModal closeModal={closeModal} onOpenDetail={() => setActiveModal('ancDetails')} />}
          {activeModal === 'epds' && <EpdsScreeningModal closeModal={closeModal} />}
          {activeModal === 'ambulance' && <AmbulanceModal closeModal={closeModal} />}
          {activeModal === 'bloodDonor' && <BloodDonorModal closeModal={closeModal} />}
          {activeModal === 'deliveryPlace' && <DeliveryPlaceModal closeModal={closeModal} />}
          {activeModal === 'kickCounter' && <KickCounterModal closeModal={closeModal} />}
          {activeModal === 'ngoMessage' && <NgoMessageModal closeModal={closeModal} />}
          {activeModal === 'birthPlan' && <BirthPlanModal closeModal={closeModal} onOpenDeliveryPlace={() => setActiveModal('deliveryPlace')} />}
          {activeModal === 'chatBot' && <ChatBotModal closeModal={closeModal} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
