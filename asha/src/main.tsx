import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './screens/Login';
import RegisterPhone from './screens/RegisterPhone';
import OTP from './screens/OTP';
import SetPin from './screens/SetPin';
import Aadhar from './screens/Aadhar';
import Success from './screens/Success';
import Dashboard from './screens/Dashboard';
import PatientList from './screens/PatientList';
import PatientDetails from './screens/PatientDetails';
import LogANC from './screens/LogANC';
import RiskResult from './screens/RiskResult';
import ANCVisitDetails from './screens/ANCVisitDetails';
import Alerts from './screens/Alerts';
import Profile from './screens/Profile';
import SkeletonScreen from './screens/SkeletonScreen';
import Training from './screens/Training';
import Referrals from './screens/Referrals';
import KitDistribution from './screens/KitDistribution';
import MDSR from './screens/MDSR';
import ForgotPIN from './screens/ForgotPIN';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterPhone />} />
        <Route path="/otp" element={<OTP />} />
        <Route path="/set-pin" element={<SetPin />} />
        <Route path="/aadhar" element={<Aadhar />} />
        <Route path="/success" element={<Success />} />
        <Route path="/forgot-pin" element={<ForgotPIN />} />
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patients" element={<PatientList />} />
        <Route path="/patient/:id" element={<PatientDetails />} />
        <Route path="/patient/:id/log-anc" element={<LogANC />} />
        <Route path="/patient/:id/risk-result" element={<RiskResult />} />
        <Route path="/patient/:id/anc-visit" element={<ANCVisitDetails />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/training" element={<Training />} />
        <Route path="/referrals" element={<Referrals />} />
        <Route path="/kit-distribution" element={<KitDistribution />} />
        <Route path="/mdsr" element={<MDSR />} />
        
        <Route path="/skeleton" element={<SkeletonScreen />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
