import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Play, ArrowDown } from "lucide-react";
import ARDemoModal from "./ARDemoModal";

const Hero3DScene = lazy(() => import("./Hero3DScene"));

const CYCLING_WORDS = ["Print", "Cards", "Packaging", "Menus", "Labels"];

function WordCycle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % CYCLING_WORDS.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="relative inline-block overflow-hidden"
      style={{ minWidth: "5ch", verticalAlign: "bottom" }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 28, opacity: 0, rotateX: -35 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: -28, opacity: 0, rotateX: 35 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="block"
          style={{
            transformOrigin: "bottom center",
            display: "inline-block",
            background: "linear-gradient(135deg, #1E40AF, #3B82F6, #D4AF37)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontStyle: "italic",
          }}
        >
          {CYCLING_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Scene3DFallback() {
  return (
    <div className="w-full flex items-center justify-center" style={{ minHeight: 440 }}>
      <div className="flex flex-col items-center gap-3 opacity-30">
        <div className="w-12 h-12 rounded-full border-2 border-[#1E40AF] border-t-transparent animate-spin" />
        <span className="font-body text-xs text-[#64748B]">Loading 3D scene…</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Soft radial glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div
          style={{
            width: 700,
            height: 500,
            background: "radial-gradient(ellipse at 50% 0%, rgba(30,64,175,0.06) 0%, rgba(59,130,246,0.03) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Light gradient bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 20%, rgba(30,64,175,0.04) 0%, rgba(212,175,55,0.02) 40%, transparent 70%)",
          zIndex: 1,
        }}
      />

      <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center" style={{ zIndex: 2 }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
          style={{
            background: "rgba(30,64,175,0.06)",
            border: "1px solid rgba(30,64,175,0.15)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1E40AF] animate-pulse" />
          <span className="font-body text-xs font-medium text-[#1E40AF] tracking-[0.12em] uppercase">
            Web AR Technology · No App Required
          </span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-[#0F172A] leading-[1.06] mb-3"
          style={{
            fontSize: "clamp(42px, 7.5vw, 88px)",
            letterSpacing: "-0.03em",
          }}
        >
          Transform Static{" "}
          <WordCycle />
          <br />
          into{" "}
          <span className="gold-text italic">3D Magic.</span>
        </motion.h1>

        {/* Tamil subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-tamil text-sm text-[#94A3B8] mb-5"
        >
          அச்சுப் பொருட்களை 3D மாயமாக மாற்றுங்கள்
        </motion.p>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          className="font-body text-lg md:text-xl text-[#64748B] max-w-lg leading-relaxed mb-10"
        >
          No apps. No downloads.{" "}
          <span className="text-[#0F172A] font-medium">Just scan &amp; experience.</span>
          <br />
          <span className="text-sm text-[#94A3B8]">UPI payments · 2-year hosting · One-time price</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-3 mb-16"
        >
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.04, boxShadow: "0 4px 32px rgba(30,64,175,0.35)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-body font-bold text-[15px] text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
              boxShadow: "0 2px 20px rgba(30,64,175,0.25)",
            }}
          >
            Get Started — ₹5,999
            <ChevronRight size={17} />
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowDemo(true)}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-body font-semibold text-[15px] text-[#475569] transition-all duration-300"
            style={{
              background: "rgba(241,245,249,0.8)",
              border: "1px solid #E2E8F0",
            }}
          >
            <div className="w-7 h-7 rounded-full bg-[#1E40AF]/10 flex items-center justify-center">
              <Play size={12} fill="#1E40AF" className="text-[#1E40AF]" />
            </div>
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.62 }}
          className="flex items-center gap-6 sm:gap-10 mb-12"
        >
          {[
            { val: "500+", label: "Campaigns" },
            { val: "₹0", label: "Monthly Fees" },
            { val: "2 Yrs", label: "Validity" },
            { val: "∞", label: "Scans" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-xl md:text-2xl font-bold blue-text">{s.val}</div>
              <div className="font-body text-[11px] text-[#94A3B8] tracking-wide mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* 3D Hero Scene */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg mx-auto"
          style={{ height: "clamp(380px, 55vw, 500px)" }}
        >
          <Suspense fallback={<Scene3DFallback />}>
            <Hero3DScene />
          </Suspense>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 mt-8 opacity-40"
        >
          <ArrowDown size={16} className="text-[#94A3B8]" />
          <span className="font-body text-[11px] text-[#94A3B8] tracking-[0.2em] uppercase">Scroll</span>
        </motion.div>
      </div>

      {showDemo && <ARDemoModal onClose={() => setShowDemo(false)} />}
    </section>
  );
}
