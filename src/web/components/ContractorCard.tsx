import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ── Premium AR Business Card Section ── */

export default function ContractorCard() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current!.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width;
    const cy = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (cy - 0.5) * -12, y: (cx - 0.5) * 12 });
  };

  const onMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: "#F1F5F9" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Card visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
          >
            <div
              ref={cardRef}
              onClick={() => setFlipped(f => !f)}
              onMouseMove={onMouseMove}
              onMouseLeave={onMouseLeave}
              style={{
                perspective: 1000,
                cursor: "pointer",
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: "transform 0.18s ease-out",
              }}
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  width: "min(400px, 85vw)",
                  aspectRatio: "1.6",
                  position: "relative",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Front — reference card image */}
                <div
                  style={{
                    position: "absolute", inset: 0,
                    backfaceVisibility: "hidden",
                    borderRadius: 20,
                    overflow: "hidden",
                    boxShadow: "0 20px 60px rgba(15,23,42,0.15), 0 0 0 1px rgba(226,232,240,0.5)",
                  }}
                >
                  <img
                    src="/images/card-ref.png"
                    alt="AR Vista Premium Business Card"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  {/* AR overlay badge */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      position: "absolute", top: 12, right: 12,
                      display: "inline-flex", alignItems: "center", gap: 5,
                      padding: "4px 10px", borderRadius: 20,
                      background: "rgba(255,255,255,0.92)",
                      border: "1px solid rgba(30,64,175,0.15)",
                      boxShadow: "0 2px 12px rgba(15,23,42,0.08)",
                    }}
                  >
                    <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#1E40AF" }} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "#1E40AF", fontWeight: 600 }}>AR ENABLED</span>
                  </motion.div>
                  {/* Scan line */}
                  <motion.div
                    animate={{ top: ["10%", "85%", "10%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      position: "absolute", left: 0, right: 0, height: 1.5,
                      background: "linear-gradient(90deg, transparent, rgba(30,64,175,0.4), transparent)",
                    }}
                  />
                </div>

                {/* Back */}
                <div
                  style={{
                    position: "absolute", inset: 0,
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    borderRadius: 20,
                    background: "linear-gradient(135deg, #1E40AF 0%, #1E3A8A 60%, #172554 100%)",
                    boxShadow: "0 20px 60px rgba(15,23,42,0.15), 0 0 0 1px rgba(59,130,246,0.3)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                    padding: 24,
                  }}
                >
                  <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.02em" }}>AR Vista Studio</div>
                  <div style={{ fontFamily: "'Noto Sans Tamil', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>AR அனுபவம் பெறுங்கள்</div>
                  {/* QR */}
                  <div style={{
                    width: 80, height: 80, background: "#FFFFFF",
                    borderRadius: 12, padding: 8,
                    display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 1.5,
                  }}>
                    {[1,1,1,0,1,1,0,1,0,1,0,1,0,1,1,1,1,0,0,1,0,0,0,0,1,1,0,0,1,0,1,1,0,0,1,0,0,0,1,0,1,0,1,1,1,0,1,1,0].map((v, i) => (
                      <div key={i} style={{ background: v ? "#1E40AF" : "transparent", borderRadius: 1 }} />
                    ))}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>SCAN FOR AR EXPERIENCE</div>
                  <div style={{ fontFamily: "'Noto Sans Tamil', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.3)" }}>ஸ்கேன் செய்யவும்</div>
                  {/* Gold accent line */}
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, borderRadius: "0 0 20px 20px", background: "linear-gradient(90deg, #D4AF37, #F5D062, #D4AF37)" }} />
                </div>
              </motion.div>

              {/* Click hint */}
              <div style={{ textAlign: "center", marginTop: 14 }}>
                <span className="font-body text-xs text-[#94A3B8]">{flipped ? "← Click to see front" : "Click to flip →"}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.2)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              <span className="font-body text-xs font-medium text-[#D4AF37] tracking-[0.12em] uppercase">Premium Card</span>
            </div>

            <h2
              className="font-display font-bold text-[#0F172A] leading-tight mb-2"
              style={{ fontSize: "clamp(28px, 4.5vw, 44px)", letterSpacing: "-0.03em" }}
            >
              Premium AR{" "}
              <span className="gold-text italic">Business Card</span>
            </h2>

            <p className="font-tamil text-base text-[#94A3B8] mb-6">
              பிரீமியம் AR வணிக அட்டை
            </p>

            <p className="font-body text-[#64748B] text-base leading-relaxed mb-6 max-w-md">
              Your business card becomes a portal. Clients scan it and see your portfolio, 3D showcase, and payment link — all floating in augmented reality.
            </p>

            <p className="font-tamil text-sm text-[#94A3B8] mb-8 max-w-md leading-relaxed">
              உங்கள் வணிக அட்டை ஒரு AR போர்ட்டலாக மாறுகிறது. வாடிக்கையாளர்கள் ஸ்கேன் செய்து உங்கள் போர்ட்ஃபோலியோ, 3D காட்சி மற்றும் கட்டண இணைப்பைப் பார்ப்பார்கள்.
            </p>

            {/* Features list */}
            <div className="space-y-3 mb-8">
              {[
                { text: "Interactive 3D profile", tamil: "ஊடாடும் 3D சுயவிவரம்" },
                { text: "Embedded UPI payment", tamil: "உள்ளமைக்கப்பட்ட UPI கட்டணம்" },
                { text: "Social links & portfolio", tamil: "சமூக இணைப்புகள் & போர்ட்ஃபோலியோ" },
                { text: "Custom 3D animations", tamil: "தனிப்பயன் 3D அனிமேஷன்கள்" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#1E40AF]/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4.2 7.5L8 2.5" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-body text-sm text-[#0F172A]">{item.text}</span>
                    <span className="font-tamil text-xs text-[#94A3B8] ml-2">{item.tamil}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-body font-bold text-[14px] text-white transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
                boxShadow: "0 2px 16px rgba(30,64,175,0.25)",
              }}
            >
              Get Your AR Card — ₹5,999
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
