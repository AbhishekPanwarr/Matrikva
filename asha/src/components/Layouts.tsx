import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Users, Bell, User, ArrowLeft, BookOpen, Heart } from 'lucide-react';
import { cn } from '../lib/utils';

export function AuthLayout({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className="min-h-screen bg-[#f5f0eb] flex flex-col items-center relative font-sans">
      {/* Top red header background */}
      <div className="absolute top-0 w-full h-[280px] bg-[#8B1C1C] rounded-b-[40px] z-0"></div>
      
      <div className={cn("relative z-10 w-full max-w-md px-4 pt-12 pb-8 flex flex-col items-center", className)}>
        {children}
      </div>
    </div>
  );
}

export function MainLayout({ 
  children, 
  title, 
  showBack = false, 
  rightAction,
  hideBottomNav = false,
  className,
  headerClassName,
  transparentHeader = false
}: { 
  children: React.ReactNode;
  title?: React.ReactNode;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  hideBottomNav?: boolean;
  className?: string;
  headerClassName?: string;
  transparentHeader?: boolean;
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => navigate(-1);

  return (
    <div className="min-h-screen bg-[#FDFBF9] flex flex-col font-sans pb-20 md:max-w-md md:mx-auto md:shadow-xl overflow-hidden">
      {(title || showBack || rightAction) && (
        <header className={cn(
          "px-4 py-4 flex items-center justify-between sticky top-0 z-20 border-b",
          transparentHeader ? "bg-[#FDFBF9]/95 backdrop-blur-sm border-[#e0bfbc]/30" : "bg-[#FDFBF9] border-[#e0bfbc]/30"
        )}>
          <div className="flex items-center gap-3">
            {showBack && (
              <button onClick={handleBack} className="p-2 -ml-2 rounded-full hover:bg-[#8B1C1C]/10 transition-colors active:scale-95">
                <ArrowLeft className="w-5 h-5 text-[#251817]" />
              </button>
            )}
            <h1 className="text-xl font-bold text-[#251817]">{title}</h1>
          </div>
          {rightAction && <div>{rightAction}</div>}
        </header>
      )}
      
      <main className={cn("flex-1 overflow-y-auto", className)}>
        {children}
      </main>

      {!hideBottomNav && (
        <nav className="fixed bottom-0 md:max-w-md w-full bg-white border-t border-[#e0bfbc]/40 px-2 py-2 flex justify-between items-center z-30 pb-safe shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
          <NavItem icon={<Home size={22} />} label="होम" active={location.pathname === '/dashboard'} onClick={() => navigate('/dashboard')} />
          <NavItem icon={<Users size={22} />} label="मेरी महिलाएं" active={location.pathname === '/patients' || location.pathname.startsWith('/patient/')} onClick={() => navigate('/patients')} />
          <NavItem icon={<BookOpen size={22} />} label="सीखें" active={location.pathname === '/training'} onClick={() => navigate('/training')} />
          <NavItem icon={<Heart size={22} />} label="रेफ़रल" active={location.pathname === '/referrals'} onClick={() => navigate('/referrals')} />
          <NavItem icon={<User size={22} />} label="प्रोफ़ाइल" active={location.pathname === '/profile'} onClick={() => navigate('/profile')} />
        </nav>
      )}
    </div>
  );
}

function NavItem({ icon, label, active, onClick, hasBadge }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void, hasBadge?: boolean }) {
  return (
    <button onClick={onClick} className={cn("flex flex-col items-center justify-center w-16 gap-1 py-1 rounded-xl transition-all duration-200", active ? "text-[#8B1C1C]" : "text-[#605e5a]", active && "bg-[#FDF3F3]")}>
      <div className="relative">
        {icon}
        {hasBadge && <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#8B1C1C] rounded-full border-2 border-white"></div>}
      </div>
      <span className="text-[10px] font-bold leading-none">{label}</span>
    </button>
  );
}
