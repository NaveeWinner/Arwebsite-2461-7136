import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Scan, Box, CreditCard, Wifi, Shield, Zap } from "lucide-react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  inView: boolean;
}

function TiltCard({ children, className = "", style = {}, delay = 0, inView }: TiltCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [shine, setShine] = useState({ x: 50, y: 50 });
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width;
    const cy = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (cy - 0.5) * -10, y: (cx - 0.5) * 10 });
    setShine({ x: cx * 100, y: cy * 100 });
  };

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setShine({ x: 50, y: 50 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative overflow-hidden cursor-default ${className}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.18s ease-out",
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {/* Shine layer */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[inherit] z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(300px circle at ${shine.x}% ${shine.y}%, rgba(30,64,175,0.06), transparent)`,
          opacity: tilt.x !== 0 || tilt.y !== 0 ? 1 : 0,
        }}
      />
      {children}
    </motion.div>
  );
}

const FEATURES = [
  {
    icon: Scan,
    title: "Scan & Experience",
    tamil: "ஸ்கேன் & அனுபவிக்கவும்",
    desc: "Point your phone at any AR Vista print. Instant 3D content loads in the browser — no app install.",
    color: "#1E40AF",
    bg: "rgba(30,64,175,0.06)",
  },
  {
    icon: Box,
    title: "3D Product Showcase",
    tamil: "3D பொருள் காட்சி",
    desc: "Spin, zoom, interact with photorealistic 3D models floating above your visiting card, brochure, or packaging.",
    color: "#D4AF37",
    bg: "rgba(212,175,55,0.06)",
  },
  {
    icon: CreditCard,
    title: "UPI Payment Ready",
    tamil: "UPI கட்டணம் தயார்",
    desc: "Embedded UPI payment flow inside the AR experience. Customers scan, view, and pay — all in one scan.",
    color: "#059669",
    bg: "rgba(5,150,105,0.06)",
  },
  {
    icon: Wifi,
    title: "No App Required",
    tamil: "ஆப் தேவையில்லை",
    desc: "WebAR technology runs directly in mobile browsers. Works on 3B+ devices worldwide. Zero friction.",
    color: "#1E40AF",
    bg: "rgba(30,64,175,0.06)",
  },
  {
    icon: Shield,
    title: "2-Year Hosting",
    tamil: "2 ஆண்டு ஹோஸ்டிங்",
    desc: "Your AR experience stays live for 2 full years. No monthly fees, no renewals, no surprises.",
    color: "#D4AF37",
    bg: "rgba(212,175,55,0.06)",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    tamil: "மின்னல் வேகம்",
    desc: "Under 2-second load times. Optimized 3D assets and edge-cached delivery for instant AR activation.",
    color: "#059669",
    bg: "rgba(5,150,105,0.06)",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="features" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(30,64,175,0.05)", border: "1px solid rgba(30,64,175,0.12)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E40AF] animate-pulse" />
            <span className="font-body text-xs font-medium text-[#1E40AF] tracking-[0.12em] uppercase">Features / அம்சங்கள்</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-[#0F172A] leading-tight mb-4"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", letterSpacing: "-0.03em" }}
          >
            Everything You Need for{" "}
            <span className="blue-text">AR Print</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-[#64748B] text-base max-w-md mx-auto"
          >
            Powerful features that make your print materials come alive.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <TiltCard
              key={f.title}
              delay={i * 0.08}
              inView={inView}
              className="rounded-2xl"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                boxShadow: "0 1px 3px rgba(15,23,42,0.04)",
              }}
            >
              <div className="p-7">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: f.bg }}
                >
                  <f.icon size={20} style={{ color: f.color }} />
                </div>
                <h3 className="font-display font-semibold text-[17px] text-[#0F172A] mb-1">{f.title}</h3>
                <p className="font-tamil text-xs text-[#94A3B8] mb-3">{f.tamil}</p>
                <p className="font-body text-sm text-[#64748B] leading-relaxed">{f.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
