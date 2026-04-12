import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, QrCode, Smartphone, CheckCircle } from "lucide-react";

interface Props {
  onClose: () => void;
}

const STEPS = [
  { label: "Detecting QR...", tamil: "QR கண்டறிகிறது..." },
  { label: "Loading AR...", tamil: "AR ஏற்றுகிறது..." },
  { label: "3D Rendering...", tamil: "3D ரெண்டரிங்..." },
  { label: "AR Active!", tamil: "AR செயலில்!" },
];

export default function ARDemoModal({ onClose }: Props) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length) return;
    const timer = setTimeout(() => setStep(s => s + 1), 1800);
    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(15,23,42,0.5)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-sm rounded-3xl overflow-hidden"
        style={{
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow: "0 24px 80px rgba(15,23,42,0.2)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">AR Live Demo</h3>
            <p className="font-tamil text-xs text-[#94A3B8] mt-0.5">AR நேரடி டெமோ</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-[#F1F5F9] transition-colors">
            <X size={18} className="text-[#94A3B8]" />
          </button>
        </div>

        {/* Viewfinder */}
        <div className="mx-5 mb-4 relative rounded-2xl overflow-hidden" style={{ aspectRatio: "1", background: "#F1F5F9" }}>
          {/* Camera grid */}
          {["top-3 left-3 border-l-2 border-t-2", "top-3 right-3 border-r-2 border-t-2", "bottom-3 left-3 border-l-2 border-b-2", "bottom-3 right-3 border-r-2 border-b-2"].map((pos) => (
            <div key={pos} className={`absolute ${pos} w-5 h-5 border-[#1E40AF] rounded-sm`} />
          ))}

          {/* Scan line */}
          {step < 2 && (
            <motion.div
              className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
              style={{ animation: "scanLine 2.4s ease-in-out infinite" }}
            />
          )}

          {/* Center QR + states */}
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {step < 2 && (
                <motion.div key="scan" className="relative" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center"
                    style={{ border: "1.5px solid rgba(30,64,175,0.15)", boxShadow: "0 4px 16px rgba(15,23,42,0.06)" }}
                  >
                    <QrCode size={28} className="text-[#1E40AF]" />
                  </motion.div>
                  <span className="font-body text-xs text-[#64748B] mt-3 block text-center">Point at QR Code</span>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 rounded-full border-2 border-[#1E40AF] border-t-transparent animate-spin" />
                  <span className="font-body text-xs text-[#1E40AF]">Rendering 3D model...</span>
                </motion.div>
              )}
              {step >= 3 && (
                <motion.div key="done" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-3">
                  <motion.div
                    animate={{ y: [0, -8, 0], rotateY: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 rounded-xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #D4AF37, #F5D062)", boxShadow: "0 0 24px rgba(212,175,55,0.3)" }}
                  >
                    <Smartphone size={24} className="text-white" />
                  </motion.div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                    <span className="font-body text-xs text-[#059669] font-semibold">AR Experience Active</span>
                  </div>
                  <span className="font-tamil text-xs text-[#94A3B8]">AR அனுபவம் செயலில்!</span>
                  <button
                    className="mt-2 px-5 py-2 rounded-full font-body text-xs font-bold text-white"
                    style={{ background: "linear-gradient(135deg, #1E40AF, #3B82F6)" }}
                    onClick={onClose}
                  >
                    Close Demo
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Step indicators */}
        <div className="px-5 pb-5">
          <div className="flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={i} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-500 ${
                    step > i ? "bg-[#1E40AF] text-white" :
                    step === i ? "border border-[#3B82F6] text-[#3B82F6] bg-[#3B82F6]/5" :
                    "border border-[#E2E8F0] text-[#94A3B8]"
                  }`}
                >
                  {step > i ? <CheckCircle size={12} /> : i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`h-px flex-1 transition-all duration-500 ${step > i ? "bg-[#1E40AF]" : "bg-[#E2E8F0]"}`} />
                )}
              </div>
            ))}
          </div>
          <p className="font-body text-xs text-[#64748B] text-center mt-3">{step < STEPS.length ? STEPS[step].label : STEPS[3].label}</p>
          <p className="font-tamil text-xs text-[#94A3B8] text-center mt-0.5">{step < STEPS.length ? STEPS[step].tamil : STEPS[3].tamil}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
