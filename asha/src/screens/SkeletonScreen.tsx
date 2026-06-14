import { Shield } from 'lucide-react';

export default function SkeletonScreen() {
  return (
    <div className="min-h-screen bg-white md:max-w-md mx-auto shadow-xl relative pt-4">
      <div className="px-4 flex justify-between items-center pb-4 border-b border-[#e0bfbc]/30">
        <div className="flex items-center gap-2">
           <div className="w-10 h-10 bg-[#8B1C1C]/10 rounded-full flex items-center justify-center">
             <Shield className="w-5 h-5 text-[#8B1C1C]" />
           </div>
           <div>
             <div className="h-4 w-32 bg-[#e0bfbc]/30 rounded animate-pulse mb-1"></div>
             <div className="h-3 w-20 bg-[#e0bfbc]/20 rounded animate-pulse"></div>
           </div>
        </div>
        <div className="w-8 h-8 bg-[#e0bfbc]/20 rounded-full animate-pulse"></div>
      </div>

      <div className="p-4 space-y-4">
        <div className="w-full h-14 bg-[#e0bfbc]/20 rounded-2xl animate-pulse"></div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-24 bg-[#e0bfbc]/20 rounded-2xl animate-pulse"></div>
          <div className="h-24 bg-[#e0bfbc]/20 rounded-2xl animate-pulse"></div>
          <div className="h-24 bg-[#e0bfbc]/20 rounded-2xl animate-pulse"></div>
          <div className="h-24 bg-[#e0bfbc]/20 rounded-2xl animate-pulse"></div>
        </div>
        <div className="w-full h-48 bg-[#e0bfbc]/20 rounded-2xl animate-pulse"></div>
        <div className="w-full h-32 bg-[#e0bfbc]/20 rounded-2xl animate-pulse"></div>
      </div>
    </div>
  );
}
