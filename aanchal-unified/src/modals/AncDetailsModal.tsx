import { useState } from 'react';
import { X, MapPin, Share2, Download, CheckCircle2, FileText, Image as ImageIcon, Eye, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const reports = [
  { id: 1, type: 'ultrasound', title: 'अल्ट्रासाउंड रिपोर्ट', date: '15 जुलाई 2026', pages: 3, status: 'available' },
  { id: 2, type: 'blood', title: 'रक्त जाँच रिपोर्ट', date: '15 जुलाई 2026', pages: 2, status: 'available' },
  { id: 3, type: 'urine', title: 'पेशाब जाँच रिपोर्ट', date: '15 जुलाई 2026', pages: 1, status: 'available' },
  { id: 4, type: 'prescription', title: 'डॉक्टर प्रिस्क्रिप्शन', date: '15 जुलाई 2026', pages: 1, status: 'available' },
];

export default function AncDetailsModal({ closeModal }: { closeModal: () => void }) {
  const [showReportViewer, setShowReportViewer] = useState(false);
  const [selectedReport, setSelectedReport] = useState<typeof reports[0] | null>(null);

  const openReport = (report: typeof reports[0]) => {
    setSelectedReport(report);
    setShowReportViewer(true);
  };

  const closeReportViewer = () => {
    setShowReportViewer(false);
    setSelectedReport(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeModal}
      />
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-[#f5f0eb] w-full max-w-[448px] rounded-t-[32px] pt-3 pb-6 px-5 relative z-10 flex flex-col max-h-[90vh] shadow-2xl"
      >
        <div className="w-14 h-1.5 bg-[#e0bfbc] rounded-full mx-auto mb-5 shrink-0" />

        <div className="flex justify-between items-start mb-6">
          <div className="pr-4">
            <div className="w-10 h-1 bg-[#690008] rounded-full mb-3 opacity-20" />
            <h2 className="text-[26px] font-black text-[#251817] mb-1 leading-tight tracking-tight font-heading">ANC #2 – 15 जुलाई 2026</h2>
            <p className="text-[#484643] flex items-center gap-1.5 font-medium text-sm mt-2"><MapPin size={16} className="text-[#690008]" /> PHC फतेहपुर, डॉ. शर्मा</p>
          </div>
          <button onClick={closeModal} className="p-2.5 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors">
            <X size={20} className="text-[#690008]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-4 space-y-6 scrollbar-hide">

          <div>
            <h3 className="font-black text-[19px] text-[#251817] mb-4 ml-1 font-heading">महत्वपूर्ण आँकड़े</h3>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-white rounded-2xl p-4.5 border border-[#e0bfbc]/50 shadow-sm">
                <p className="text-[#484643] text-sm mb-1.5 font-semibold tracking-wide font-heading">BP</p>
                <p className="font-black text-3xl text-[#251817] font-mono">120/80 <span className="text-[13px] font-sans font-medium text-[#484643]">mmHg</span></p>
              </div>
              <div className="bg-[#ffdad6]/50 rounded-2xl p-4.5 border border-[#ba1a1a]/20 shadow-sm relative">
                <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full" />
                <p className="text-[#ba1a1a] text-sm mb-1.5 font-bold tracking-wide font-heading">Hb</p>
                <p className="font-black text-3xl text-[#ba1a1a] font-mono">10.2 <span className="text-[13px] font-sans font-medium text-[#ba1a1a]">g/dL</span></p>
              </div>
              <div className="bg-white rounded-2xl p-4.5 border border-[#e0bfbc]/50 shadow-sm">
                <p className="text-[#484643] text-sm mb-1.5 font-semibold tracking-wide font-heading">Weight</p>
                <p className="font-black text-3xl text-[#251817] font-mono">58 <span className="text-[13px] font-sans font-medium text-[#484643]">kg</span></p>
              </div>
              <div className="bg-white rounded-2xl p-4.5 border border-[#e0bfbc]/50 shadow-sm">
                <p className="text-[#484643] text-sm mb-1.5 font-semibold tracking-wide font-heading">FBS/PP</p>
                <p className="font-black text-3xl text-[#251817] font-mono">90/120</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="bg-white rounded-2xl p-5 border border-[#e0bfbc]/50 shadow-sm flex justify-between items-center">
              <span className="text-[#484643] font-semibold tracking-wide font-heading">FHR</span>
              <span className="font-black text-xl text-[#251817]">140 bpm</span>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#e0bfbc]/50 shadow-sm flex justify-between items-center">
              <span className="text-[#484643] font-semibold tracking-wide font-heading">Fundal Ht.</span>
              <span className="font-black text-xl text-[#251817]">24 cm</span>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#e0bfbc]/50 shadow-sm flex justify-between items-center">
              <span className="text-[#484643] font-semibold tracking-wide font-heading">Presentation</span>
              <span className="font-black text-xl text-[#251817]">Cephalic</span>
            </div>
          </div>

          <div className="pt-2">
            <h3 className="font-black text-[19px] text-[#251817] mb-4 ml-1 font-heading">टीकाकरण <span className="text-[#484643] text-[15px] font-semibold">(Vaccination)</span></h3>
            <div className="bg-white rounded-2xl border border-[#e0bfbc]/50 shadow-sm overflow-hidden">
              <div className="flex justify-between items-center p-5 border-b border-[#e0bfbc]/30">
                <span className="font-black text-[#251817] text-lg font-heading">TT1</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[#484643]">12-10-2023</span>
                  <span className="bg-[#e8f5e9] text-[#2e7d32] px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide">दिया गया</span>
                </div>
              </div>
              <div className="flex justify-between items-center p-5">
                <span className="font-black text-[#251817] text-lg font-heading">TT2</span>
                <span className="bg-[#ffdad6] text-[#ba1a1a] px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide">नही दिया गया</span>
              </div>
            </div>
          </div>

          {/* Reports Section */}
          <div className="pt-2">
            <h3 className="font-black text-[19px] text-[#251817] mb-4 ml-1 font-heading">जाँच रिपोर्ट</h3>
            <div className="grid grid-cols-2 gap-3">
              {reports.map((report) => (
                <motion.button
                  key={report.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openReport(report)}
                  className="bg-white rounded-2xl p-4 border border-[#e0bfbc]/50 shadow-sm flex flex-col items-center text-center hover:bg-[#f5dddb]/30 transition-colors"
                >
                  <div className="w-12 h-12 bg-[#f5dddb] rounded-xl flex items-center justify-center mb-2">
                    <FileText size={22} className="text-[#690008]" />
                  </div>
                  <p className="font-bold text-[#251817] text-sm font-heading leading-tight">{report.title}</p>
                  <p className="text-[#484643] text-xs mt-1 font-medium">{report.pages} पेज</p>
                  <div className="flex items-center gap-1 mt-2 text-[#690008] text-xs font-bold">
                    <Eye size={12} /> देखें <ChevronRight size={12} />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

        </div>

        <div className="space-y-3 pt-6 border-t border-[#e0bfbc] mt-2">
          <button className="w-full bg-white border-2 border-[#2e7d32] hover:bg-[#e8f5e9] transition-colors text-[#2e7d32] font-black text-lg py-3.5 rounded-full flex items-center justify-center gap-2.5 shadow-sm">
            <Share2 size={22} className="stroke-[2.5px]" /> WhatsApp पर शेयर करें
          </button>
          <button className="w-full bg-white border-2 border-[#690008] hover:bg-[#f5dddb] transition-colors text-[#690008] font-black text-lg py-3.5 rounded-full flex items-center justify-center gap-2.5 shadow-sm">
            <Download size={22} className="stroke-[2.5px]" /> रिपोर्ट डाउनलोड करें
          </button>
        </div>

      </motion.div>

      {/* Report Viewer Overlay */}
      <AnimatePresence>
        {showReportViewer && selectedReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={closeReportViewer}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-[400px] rounded-2xl p-5 shadow-2xl mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#f5dddb] rounded-xl flex items-center justify-center">
                    <FileText size={20} className="text-[#690008]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#251817] font-heading">{selectedReport.title}</h3>
                    <p className="text-xs text-[#484643] font-medium">{selectedReport.date}</p>
                  </div>
                </div>
                <button
                  onClick={closeReportViewer}
                  className="p-2 bg-[#f5dddb] hover:bg-[#e0bfbc] rounded-full transition-colors"
                >
                  <X size={18} className="text-[#690008]" />
                </button>
              </div>

              {/* Report Preview Placeholder */}
              <div className="bg-[#f5f0eb] rounded-xl border border-[#e0bfbc] p-6 mb-4 flex flex-col items-center justify-center min-h-[200px]">
                <div className="w-16 h-16 bg-[#e0bfbc]/30 rounded-full flex items-center justify-center mb-3">
                  <ImageIcon size={28} className="text-[#690008]" />
                </div>
                <p className="text-[#484643] text-sm font-bold text-center">रिपोर्ट पूर्वावलोकन</p>
                <p className="text-[#484643] text-xs mt-1 text-center">{selectedReport.pages} पेज</p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-[#690008] text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-[#8b1a1a] transition-colors">
                  <Download size={16} /> डाउनलोड करें
                </button>
                <button
                  onClick={closeReportViewer}
                  className="flex-1 bg-white border-2 border-[#e0bfbc] text-[#484643] font-bold py-3 rounded-xl text-sm hover:bg-[#f5f0eb] transition-colors"
                >
                  बंद करें
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

