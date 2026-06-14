export type ScreenState = 'login' | 'registration' | 'success' | 'main';

export type TabState = 'home' | 'pregnancy' | 'suggestions' | 'schemes' | 'helpline';

export type ModalState = 
  | 'ancDetails' 
  | 'ancTimeline'
  | 'deliveryPlace' 
  | 'bloodDonor' 
  | 'ambulance' 
  | 'epds' 
  | 'kickCounter' 
  | 'ngoMessage'
  | 'birthPlan'
  | 'chatBot'
  | null;

export interface UserData {
  name: string;
  age: string;
  mobile: string;
  address: string;
  pincode: string;
  district: string;
  block: string;
  aadhaar: string;
  ayushman: string;
  firstPregnancy: 'yes' | 'no';
  lmp: string;
  weight: string;
  bloodGroup: string;
  complications: string[];
  consent: boolean;
}

export interface PregnancyData {
  weeks: number;
  edd: string;
  maternityId: string;
  hb: number;
  bp: string;
  weight: number;
  status: 'normal' | 'warning' | 'critical';
  nextAncDate: string;
  ancCompleted: number;
  ancTotal: number;
  birthPlanCompleted: number;
  birthPlanTotal: number;
}

export interface SchemeData {
  id: string;
  title: string;
  amount: string;
  status: 'received' | 'pending' | 'active' | 'apply';
  tag?: 'family' | 'health';
  details?: string[];
  verifiedDate?: string;
}

export interface ContactData {
  id: string;
  name: string;
  role: string;
  phone: string;
  type: 'asha' | 'anm' | 'ambulance' | 'helpline' | 'family';
  iconOnly?: boolean;
}

export interface EpdsQuestion {
  id: number;
  question: string;
  options: { label: string; value: number }[];
}

export interface DailyTip {
  id: string;
  category: string;
  icon: string;
  title: string;
  description: string;
  trimester: number[];
}

export interface DangerSign {
  icon: string;
  label: string;
  severity: 'high' | 'medium';
}

export interface FacilityData {
  id: string;
  name: string;
  type: string;
  distance: string;
  level: 'FRU' | 'PHC' | 'Tertiary' | 'Private';
  selected: boolean;
  status: 'available' | 'limited' | 'full';
}

export const DEFAULT_USER_DATA: UserData = {
  name: 'राखी देवी',
  age: '26',
  mobile: '9876543210',
  address: 'ग्राम धर्मपुर, ब्लॉक फतेहपुर',
  pincode: '302001',
  district: 'd1',
  block: 'b1',
  aadhaar: '8910-2314-5647',
  ayushman: 'XXXX-XXXX-8829',
  firstPregnancy: 'yes',
  lmp: '2023-05-12',
  weight: '55',
  bloodGroup: 'O+',
  complications: ['एनीमिया (Anemia)'],
  consent: false,
};

export const DEFAULT_PREGNANCY_DATA: PregnancyData = {
  weeks: 28,
  edd: '15 सितम्बर 2026',
  maternityId: 'MTR-2026-042',
  hb: 10.2,
  bp: '118/76',
  weight: 54,
  status: 'normal',
  nextAncDate: '3 अगस्त 2026',
  ancCompleted: 2,
  ancTotal: 4,
  birthPlanCompleted: 4,
  birthPlanTotal: 7,
};
