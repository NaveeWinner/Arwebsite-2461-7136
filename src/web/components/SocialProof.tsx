import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    name: "Priya Mehta",
    title: "Founder, Lush Botanicals",
    initials: "PM",
    color: "#1E40AF",
    stars: 5,
    quote: "Our product boxes now come alive when scanned. Customers are blown away — we saw a 40% lift in repeat purchases within the first month.",
  },
  {
    name: "Rahul Sharma",
    title: "Marketing Head, NexaTech",
    initials: "RS",
    color: "#D4AF37",
    stars: 5,
    quote: "Deployed 8 campaigns across our product catalogue. The UPI integration is seamless — conversions from physical print jumped overnight.",
  },
  {
    name: "Ananya Iyer",
    title: "Event Planner, Aura Events",
    initials: "AI",
    color: "#1E40AF",
    stars: 5,
    quote: "We put AR Vista QR codes on wedding invites. Guests scan and get a 3D video of the venue. The response was unreal. 10/10 product.",
  },
];

export default function SocialProof() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.15)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span className="font-body text-xs font-medium text-[#D4AF37] tracking-[0.12em] uppercase">Testimonials / சாட்சியங்கள்</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-[#0F172A] leading-tight"
            style={{ fontSize: "clamp(28px, 5vw, 48px)", letterSpacing: "-0.03em" }}
          >
            Loved by <span className="gold-text">500+</span> Businesses
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-7"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2E8F0",
                boxShadow: "0 1px 3px rgba(15,23,42,0.04)",
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 16 16" fill="#D4AF37">
                    <path d="M8 0l2.47 4.94L16 5.73l-4 3.86.94 5.41L8 12.47 3.06 15l.94-5.41-4-3.86 5.53-.79z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="font-body text-sm text-[#475569] leading-relaxed mb-6">"{t.quote}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white text-xs"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-[#0F172A]">{t.name}</div>
                  <div className="font-body text-xs text-[#94A3B8]">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
