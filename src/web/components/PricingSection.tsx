import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Zap, Crown } from "lucide-react";

interface TiltPriceCardProps {
  children: React.ReactNode;
  highlight?: boolean;
  delay?: number;
  inView: boolean;
}

function TiltPriceCard({ children, highlight = false, delay = 0, inView }: TiltPriceCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [shine, setShine] = useState({ x: 50, y: 50 });
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current!.getBoundingClientRect();
    const cx = (e.clientX - r.left) / r.width;
    const cy = (e.clientY - r.top) / r.height;
    setTilt({ x: (cy - 0.5) * -8, y: (cx - 0.5) * 8 });
    setShine({ x: cx * 100, y: cy * 100 });
  };
  const onLeave = () => { setTilt({ x: 0, y: 0 }); setShine({ x: 50, y: 50 }); };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.18s ease-out",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Rotating conic border for Pro */}
      {highlight && (
        <div className="absolute inset-[-1px] rounded-3xl z-0 overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: "conic-gradient(from 0deg, transparent 0deg, #1E40AF 60deg, #3B82F6 90deg, #D4AF37 120deg, transparent 180deg, transparent 360deg)",
              animation: "spin-border 4s linear infinite",
            }}
          />
          <div className="absolute inset-[2px] rounded-3xl bg-white" />
        </div>
      )}

      {/* Shine */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl z-10"
        style={{
          background: `radial-gradient(300px circle at ${shine.x}% ${shine.y}%, rgba(30,64,175,0.04), transparent)`,
          opacity: tilt.x !== 0 || tilt.y !== 0 ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />

      <div
        className="relative z-[1] rounded-3xl p-8"
        style={{
          background: "#FFFFFF",
          border: highlight ? "none" : "1px solid #E2E8F0",
          boxShadow: highlight
            ? "0 8px 40px rgba(30,64,175,0.1)"
            : "0 1px 3px rgba(15,23,42,0.04)",
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}

const PLANS = [
  {
    name: "Starter",
    tamil: "தொடக்கம்",
    price: "₹2,999",
    period: "ஒரு முறை கட்டணம்",
    desc: "Perfect for single-product AR experiences",
    icon: Zap,
    highlight: false,
    features: [
      "1 AR Experience",
      "1 QR Code",
      "Basic 3D Model",
      "1-Year Hosting",
      "Email Support",
    ],
  },
  {
    name: "Professional",
    tamil: "தொழில்முறை",
    price: "₹5,999",
    period: "ஒரு முறை கட்டணம்",
    desc: "For businesses that need the full AR toolkit",
    icon: Crown,
    highlight: true,
    badge: "Most Popular / மிகவும் பிரபலம்",
    features: [
      "5 AR Experiences",
      "5 QR Codes",
      "Premium 3D Models",
      "UPI Payment Integration",
      "2-Year Hosting",
      "Priority Support",
      "Analytics Dashboard",
      "Unlimited Scans",
    ],
  },
  {
    name: "Enterprise",
    tamil: "நிறுவனம்",
    price: "₹14,999",
    period: "ஒரு முறை கட்டணம்",
    desc: "For agencies and large-scale campaigns",
    icon: Crown,
    highlight: false,
    features: [
      "Unlimited AR Experiences",
      "Unlimited QR Codes",
      "Custom 3D Models",
      "UPI + All Payments",
      "3-Year Hosting",
      "Dedicated Manager",
      "White-label Option",
      "API Access",
      "Advanced Analytics",
    ],
  },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="pricing" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: "#F1F5F9" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.15)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-body text-xs font-medium text-[#D4AF37] tracking-[0.12em] uppercase">Pricing / விலை நிர்ணயம்</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-[#0F172A] leading-tight mb-4"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", letterSpacing: "-0.03em" }}
          >
            Simple, <span className="gold-text italic">One-Time</span> Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-body text-[#64748B] text-base max-w-md mx-auto mb-1"
          >
            No monthly fees. No hidden charges. Pay once, use for years.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="font-tamil text-sm text-[#94A3B8]"
          >
            மாதாந்திர கட்டணம் இல்லை. மறைமுக கட்டணங்கள் இல்லை.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <TiltPriceCard key={plan.name} highlight={plan.highlight} delay={i * 0.1} inView={inView}>
              {/* Badge */}
              {plan.highlight && plan.badge && (
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-5"
                  style={{ background: "rgba(30,64,175,0.06)", border: "1px solid rgba(30,64,175,0.15)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E40AF]" />
                  <span className="font-body text-[10px] font-semibold text-[#1E40AF] tracking-wide uppercase">{plan.badge}</span>
                </div>
              )}

              {/* Icon + Name */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: plan.highlight ? "rgba(30,64,175,0.08)" : "rgba(241,245,249,1)" }}
                >
                  <plan.icon size={18} className={plan.highlight ? "text-[#1E40AF]" : "text-[#64748B]"} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0F172A]">{plan.name}</h3>
                  <p className="font-tamil text-xs text-[#94A3B8]">{plan.tamil}</p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-2">
                <span className="font-display font-bold text-4xl text-[#0F172A]">{plan.price}</span>
              </div>
              <p className="font-tamil text-xs text-[#94A3B8] mb-1">{plan.period}</p>
              <p className="font-body text-sm text-[#64748B] mb-6">{plan.desc}</p>

              {/* Features */}
              <ul className="space-y-2.5 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check size={14} className="text-[#059669] flex-shrink-0" />
                    <span className="font-body text-sm text-[#475569]">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className="w-full py-3.5 rounded-xl font-body font-bold text-sm transition-all duration-300"
                style={
                  plan.highlight
                    ? {
                        background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
                        color: "#FFFFFF",
                        boxShadow: "0 2px 16px rgba(30,64,175,0.25)",
                      }
                    : {
                        background: "rgba(241,245,249,1)",
                        color: "#475569",
                        border: "1px solid #E2E8F0",
                      }
                }
              >
                {plan.highlight ? "Get Started Now" : "Choose Plan"}
              </button>
            </TiltPriceCard>
          ))}
        </div>
      </div>
    </section>
  );
}
