import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

export default function InactivityBanner() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const resetTimer = useCallback(() => {
    setShow(false);
  }, []);

  useEffect(() => {
    if (dismissed) return;

    let timeout: NodeJS.Timeout;
    const start = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => setShow(true), 25000);
    };

    start();
    window.addEventListener("scroll", start, { passive: true });
    window.addEventListener("mousemove", start, { passive: true });
    window.addEventListener("touchstart", start, { passive: true });

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scroll", start);
      window.removeEventListener("mousemove", start);
      window.removeEventListener("touchstart", start);
    };
  }, [dismissed]);

  const dismiss = () => {
    setShow(false);
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {show && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-[calc(100%-2rem)]"
        >
          <div
            className="relative rounded-2xl px-5 py-4 flex items-center gap-4"
            style={{
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid #E2E8F0",
              boxShadow: "0 12px 48px rgba(15,23,42,0.12), 0 0 0 1px rgba(226,232,240,0.5)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(30,64,175,0.06)" }}
            >
              <Sparkles size={18} className="text-[#1E40AF]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-sm text-[#0F172A]">Still exploring?</p>
              <p className="font-body text-xs text-[#64748B] mt-0.5">Get a free AR demo for your business.</p>
              <p className="font-tamil text-xs text-[#94A3B8] mt-0.5">உங்கள் வணிகத்திற்கு இலவச AR டெமோ!</p>
            </div>
            <a
              href="#pricing"
              onClick={dismiss}
              className="px-4 py-2 rounded-lg font-body text-xs font-bold text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #1E40AF, #3B82F6)" }}
            >
              Try Free
            </a>
            <button onClick={dismiss} className="absolute top-2 right-2 p-1 rounded-full hover:bg-[#F1F5F9] transition-colors">
              <X size={14} className="text-[#94A3B8]" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
