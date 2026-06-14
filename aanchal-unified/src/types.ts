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

// Hindi month names
const HINDI_MONTHS = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितम्बर', 'अक्टूबर', 'नवम्बर', 'दिसम्बर'];

// Format date to Hindi locale string
export function formatDateHindi(date: Date): string {
  const day = date.getDate();
  const month = HINDI_MONTHS[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

// Calculate pregnancy data from LMP date string (YYYY-MM-DD)
export function calculatePregnancyData(lmpString: string, userWeight: string): PregnancyData {
  const lmp = new Date(lmpString);
  const today = new Date();
  
  // Calculate weeks pregnant
  const diffTime = today.getTime() - lmp.getTime();
  const diffWeeks = Math.floor(diffTime / (7 * 24 * 60 * 60 * 1000));
  const weeks = Math.max(1, Math.min(42, diffWeeks));
  
  // Calculate EDD (LMP + 280 days)
  const eddDate = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
  const edd = formatDateHindi(eddDate);
  
  // Generate maternity ID based on current year and random number
  const year = today.getFullYear();
  const randomNum = Math.floor(Math.random() * 900) + 100;
  const maternityId = `MTR-${year}-${randomNum}`;
  
  // Determine trimester text
  let trimesterText = '';
  if (weeks <= 12) trimesterText = 'पहली तिमाही';
  else if (weeks <= 27) trimesterText = 'दूसरी तिमाही';
  else trimesterText = 'तीसरी तिमाही';
  
  // Calculate next ANC date (roughly every 4 weeks from LMP)
  const ancVisits = [12, 16, 20, 24, 28, 32, 36, 40];
  const nextAncWeek = ancVisits.find(w => w > weeks) || 40;
  const nextAncDate = new Date(lmp.getTime() + nextAncWeek * 7 * 24 * 60 * 60 * 1000);
  
  // Calculate completed ANC visits
  const ancCompleted = ancVisits.filter(w => w <= weeks).length;
  const ancTotal = 4; // Standard 4 ANC visits
  
  // Determine status based on weight and random variation for demo
  const weight = parseInt(userWeight) || 55;
  const status: 'normal' | 'warning' | 'critical' = weeks > 36 ? 'warning' : 'normal';
  
  return {
    weeks,
    edd,
    maternityId,
    hb: 10.2 + (Math.random() * 2 - 1), // Random around 10.2
    bp: '118/76',
    weight: weight + Math.floor(weeks * 0.3), // Slight weight gain
    status,
    nextAncDate: formatDateHindi(nextAncDate),
    ancCompleted: Math.min(ancCompleted, ancTotal),
    ancTotal,
    birthPlanCompleted: Math.min(4, Math.floor(weeks / 7)),
    birthPlanTotal: 7,
  };
}

// Get user data from localStorage
export function getStoredUserData(): UserData | null {
  try {
    const data = localStorage.getItem('aanchal_user_data');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

// Get pregnancy data from localStorage
export function getStoredPregnancyData(): PregnancyData | null {
  try {
    const data = localStorage.getItem('aanchal_pregnancy_data');
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

// Save pregnancy data to localStorage
export function savePregnancyData(data: PregnancyData): void {
  localStorage.setItem('aanchal_pregnancy_data', JSON.stringify(data));
}

// Get trimester text from weeks
export function getTrimesterText(weeks: number): string {
  if (weeks <= 12) return 'पहली तिमाही';
  if (weeks <= 27) return 'दूसरी तिमाही';
  return 'तीसरी तिमाही';
}

// Get baby size description based on weeks
export function getBabySizeText(weeks: number): { title: string; description: string } {
  const sizes = [
    { week: 4, title: 'मक्के के दाने के आकार का', desc: 'इस सप्ताह आपका शिशु बहुत छोटा है, लगभग 1 mm लंबा।' },
    { week: 8, title: 'माल्टा के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 1.6 cm लंबा और 1 ग्राम वजन का हो सकता है।' },
    { week: 12, title: 'अंजीर के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 5.4 cm लंबा और 14 ग्राम वजन का हो सकता है।' },
    { week: 16, title: 'अवोकाडो के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 11.6 cm लंबा और 100 ग्राम वजन का हो सकता है।' },
    { week: 20, title: 'केले के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 25.6 cm लंबा और 300 ग्राम वजन का हो सकता है।' },
    { week: 24, title: 'मकई के बुट्टे के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 30 cm लंबा और 600 ग्राम वजन का हो सकता है।' },
    { week: 28, title: 'बैंगनी के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 37.6 cm लंबा और 1 किलो वजन का हो सकता है।' },
    { week: 32, title: 'ककड़ी के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 42 cm लंबा और 1.7 किलो वजन का हो सकता है।' },
    { week: 36, title: 'शकरकंदी के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 47 cm लंबा और 2.6 किलो वजन का हो सकता है।' },
    { week: 40, title: 'तरबूज के आकार का', desc: 'इस सप्ताह आपका शिशु लगभग 50 cm लंबा और 3.4 किलो वजन का हो सकता है।' },
  ];
  
  const size = sizes.slice().reverse().find(s => weeks >= s.week) || sizes[0];
  return { title: size.title, description: size.desc };
}
