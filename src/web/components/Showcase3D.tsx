import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Showcase with real images + Tamil text — light theme ── */

const TABS = [
  { id: "card", label: "Visiting Card", tamil: "வணிக அட்டை" },
  { id: "brochure", label: "Brochure", tamil: "சிற்றேடு" },
  { id: "billboard", label: "Billboard", tamil: "விளம்பர பலகை" },
  { id: "banner", label: "Roll-up Banner", tamil: "ரோல்-அப் பேனர்" },
  { id: "qr", label: "QR Code", tamil: "QR குறியீடு" },
  { id: "flyer", label: "Flyer", tamil: "துண்டுப்பிரசுரம்" },
];

/* ─── Visiting Card ─────────────────────────────── */
function VisitingCardObject({ flipped, onFlip }: { flipped: boolean; onFlip: () => void }) {
  return (
    <div style={{ perspective: 800, cursor: "pointer" }} onClick={onFlip}>
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: "min(380px, 85vw)", aspectRatio: "1.6", position: "relative", transformStyle: "preserve-3d" }}
      >
        {/* Front — real card image */}
        <div style={{
          position: "absolute", inset: 0,
          backfaceVisibility: "hidden",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 16px 48px rgba(15,23,42,0.12), 0 0 0 1px rgba(226,232,240,0.5)",
        }}>
          <img src="/images/card-ref.png" alt="Visiting Card" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          {/* Scan line */}
          <motion.div
            animate={{ top: ["10%", "85%", "10%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: "absolute", left: 0, right: 0, height: 1.5, background: "linear-gradient(90deg, transparent, rgba(30,64,175,0.35), transparent)" }}
          />
          {/* AR badge */}
          <div style={{
            position: "absolute", top: 10, right: 10,
            padding: "3px 8px", borderRadius: 12,
            background: "rgba(255,255,255,0.9)", border: "1px solid rgba(30,64,175,0.15)",
            fontSize: 9, fontFamily: "'DM Sans',sans-serif", color: "#1E40AF", fontWeight: 600,
          }}>● AR</div>
        </div>

        {/* Back */}
        <div style={{
          position: "absolute", inset: 0,
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
          borderRadius: 16,
          background: "linear-gradient(135deg, #1E40AF 0%, #1E3A8A 100%)",
          boxShadow: "0 16px 48px rgba(15,23,42,0.12)",
          display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 10,
          padding: 20,
        }}>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 14, fontWeight: 700, color: "#fff", letterSpacing: "0.1em" }}>AR VISTA STUDIO</div>
          <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>AR அனுபவத்திற்கு ஸ்கேன் செய்யவும்</div>
          <div style={{
            width: 72, height: 72, background: "#fff", borderRadius: 10, padding: 7,
            display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 1.5,
          }}>
            {[1,1,1,0,1,1,0,1,0,1,0,1,0,1,1,1,1,0,0,1,0,0,0,0,1,1,0,0,1,0,1,1,0,0,1,0,0,0,1,0,1,0,1,1,1,0,1,1,0].map((v, i) => (
              <div key={i} style={{ background: v ? "#1E40AF" : "transparent", borderRadius: 1 }} />
            ))}
          </div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>arvista.studio/ar/card001</div>
        </div>
      </motion.div>
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <span className="font-body text-xs text-[#94A3B8]">{flipped ? "← முன்பக்கம் காண கிளிக் செய்க" : "பின்பக்கம் காண கிளிக் செய்க →"}</span>
      </div>
    </div>
  );
}

/* ─── Brochure ─────────────────────────────────── */
function BrochureObject() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ display: "flex", gap: 0, alignItems: "center", perspective: 900, cursor: "pointer" }} onClick={() => setOpen(o => !o)}>
      {/* Left panel — real image */}
      <div style={{
        width: "min(200px, 40vw)", aspectRatio: "0.7",
        borderRadius: "16px 0 0 16px",
        overflow: "hidden",
        boxShadow: "0 16px 48px rgba(15,23,42,0.12)",
        position: "relative",
      }}>
        <img src="/images/brochure-ref.png" alt="Brochure" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      {/* Right panel (folds open) */}
      <motion.div
        animate={{ rotateY: open ? 0 : -70 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: "left center",
          width: "min(200px, 40vw)", aspectRatio: "0.7",
          borderRadius: "0 16px 16px 0",
          overflow: "hidden",
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          borderLeft: "none",
          display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 10,
          padding: 16,
          boxShadow: "0 16px 48px rgba(15,23,42,0.08)",
        }}
      >
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, color: "#1E40AF", fontWeight: 700, letterSpacing: "0.1em" }}>AR BROCHURE</div>
        <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 11, color: "#94A3B8", textAlign: "center" }}>சிற்றேடு AR அனுபவம்</div>
        <div style={{
          width: 64, height: 64, background: "#fff", borderRadius: 8, padding: 5,
          border: "1.5px solid rgba(30,64,175,0.15)",
          display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 1,
        }}>
          {[1,1,1,0,1,1,1,0,1,0,1,0,1,1,1,0,0,1,0,0,0,1,0,0,1,0,0,1,1,0,1,1,0,0,1,1].map((v, i) => (
            <div key={i} style={{ background: v ? "#1E40AF" : "transparent", borderRadius: 1 }} />
          ))}
        </div>
        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 9, color: "#94A3B8", letterSpacing: "0.08em" }}>SCAN FOR AR</div>
      </motion.div>
    </div>
  );
}

/* ─── Billboard ─────────────────────────────────── */
function BillboardObject() {
  return (
    <motion.div
      animate={{ rotateY: ["-4deg", "4deg", "-4deg"] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      style={{ perspective: 600, transformStyle: "preserve-3d" }}
    >
      <div style={{
        width: "min(420px, 90vw)", aspectRatio: "1.8",
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(15,23,42,0.12), 0 0 0 1px rgba(226,232,240,0.5)",
        position: "relative",
      }}>
        <img src="/images/banner-ref.png" alt="Billboard" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {/* Overlay text */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: "20px 16px 12px",
          background: "linear-gradient(transparent, rgba(15,23,42,0.7))",
        }}>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: "#fff" }}>AR-Powered Billboard</div>
          <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.7)" }}>AR இயக்கப்படும் விளம்பர பலகை</div>
        </div>
        {/* Scan line */}
        <motion.div
          animate={{ top: ["8%", "85%", "8%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", left: 0, right: 0, height: 1.5, background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)" }}
        />
        {/* AR badge */}
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute", top: 12, right: 12,
            padding: "4px 10px", borderRadius: 16,
            background: "rgba(255,255,255,0.9)", border: "1px solid rgba(30,64,175,0.15)",
            fontSize: 10, fontFamily: "'DM Sans',sans-serif", color: "#1E40AF", fontWeight: 600,
          }}
        >● AR Active</motion.div>
      </div>
      {/* Billboard legs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 100 }}>
        {[0, 1].map(i => (
          <div key={i} style={{ width: 4, height: 28, background: "#CBD5E1", borderRadius: 2 }} />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Roll-up Banner ─────────────────────────────── */
function RollupBanner() {
  return (
    <motion.div
      animate={{ rotateY: ["-4deg", "4deg", "-4deg"] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <div style={{
        width: 180, height: 300,
        borderRadius: "8px 8px 2px 2px",
        overflow: "hidden",
        boxShadow: "0 16px 48px rgba(15,23,42,0.12), 0 0 0 1px rgba(226,232,240,0.5)",
        position: "relative",
      }}>
        <img src="/images/banner-ref.png" alt="Roll-up Banner" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {/* Overlay */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: "16px 12px 10px",
          background: "linear-gradient(transparent, rgba(15,23,42,0.8))",
        }}>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: "#fff" }}>AR Banner</div>
          <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.6)" }}>AR பேனர்</div>
        </div>
        {/* Scan line */}
        <motion.div
          animate={{ top: ["5%", "90%", "5%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", left: 0, right: 0, height: 1.5, background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.35), transparent)" }}
        />
      </div>
      {/* Base */}
      <div style={{
        width: 100, height: 10,
        borderRadius: "0 0 6px 6px",
        background: "#E2E8F0",
        border: "1px solid #CBD5E1",
      }} />
    </motion.div>
  );
}

/* ─── QR Code 3D ─────────────────────────────────── */
function QRCode3D() {
  const pattern = [
    [1,1,1,0,1,1,1],
    [1,0,1,0,1,0,1],
    [1,1,1,0,1,1,1],
    [0,0,0,0,0,0,0],
    [1,1,0,1,0,1,1],
    [0,1,1,0,1,0,1],
    [1,0,1,1,0,1,1],
  ];
  return (
    <motion.div
      animate={{ rotateY: ["-12deg", "12deg", "-12deg"], rotateX: ["4deg", "-4deg", "4deg"] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformStyle: "preserve-3d", perspective: 600 }}
    >
      <div style={{
        width: 220, height: 260,
        borderRadius: 20,
        background: "#FFFFFF",
        border: "1px solid #E2E8F0",
        boxShadow: "0 16px 48px rgba(15,23,42,0.1)",
        padding: 20,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
      }}>
        <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 12, fontWeight: 700, color: "#1E40AF", letterSpacing: "0.15em" }}>AR EXPERIENCE</div>
        <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 11, color: "#94A3B8" }}>AR அனுபவம்</div>
        {/* QR */}
        <div style={{
          width: 130, height: 130, background: "#FAFBFD",
          borderRadius: 12, padding: 10,
          border: "1.5px solid rgba(30,64,175,0.12)",
          display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2,
        }}>
          {pattern.flat().map((v, i) => (
            <motion.div
              key={i}
              animate={{ scaleY: v ? [1, 1.2, 1] : 1 }}
              transition={{ duration: 1.5, delay: i * 0.02, repeat: Infinity, ease: "easeInOut" }}
              style={{ background: v ? "#1E40AF" : "transparent", borderRadius: 2 }}
            />
          ))}
        </div>
        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 10, color: "#94A3B8", letterSpacing: "0.08em" }}>SCAN WITH CAMERA</div>
        <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 9, color: "#CBD5E1" }}>கேமராவால் ஸ்கேன் செய்யவும்</div>
        {/* Gold accent bottom */}
        <div style={{ position: "absolute", bottom: 0, left: 20, right: 20, height: 3, borderRadius: 2, background: "linear-gradient(90deg, #D4AF37, #F5D062, #D4AF37)" }} />
      </div>
    </motion.div>
  );
}

/* ─── Flyer ─────────────────────────────────────── */
function FlyerObject() {
  return (
    <motion.div
      animate={{ rotateY: ["-5deg", "5deg", "-5deg"], rotateX: ["2deg", "-2deg", "2deg"] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformStyle: "preserve-3d", perspective: 700 }}
    >
      <div style={{
        width: 240, height: 320,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 16px 48px rgba(15,23,42,0.12), 0 0 0 1px rgba(226,232,240,0.5)",
        position: "relative",
        background: "#FFFFFF",
      }}>
        {/* Top half — brochure image */}
        <div style={{ height: "55%", overflow: "hidden" }}>
          <img src="/images/brochure-ref.png" alt="Flyer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {/* Bottom half — content */}
        <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontFamily: "'Poppins',sans-serif", fontSize: 16, fontWeight: 700, color: "#0F172A", lineHeight: 1.2 }}>
            AR-Powered Flyer
          </div>
          <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 11, color: "#94A3B8" }}>
            AR இயக்கப்படும் துண்டுப்பிரசுரம்
          </div>
          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#64748B", lineHeight: 1.5 }}>
            Scan this flyer to see 3D products in augmented reality.
          </div>
          <div style={{ fontFamily: "'Noto Sans Tamil',sans-serif", fontSize: 10, color: "#94A3B8", lineHeight: 1.5 }}>
            3D பொருட்களைப் பார்க்க ஸ்கேன் செய்யவும்
          </div>
        </div>
        {/* Gold bottom bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, #D4AF37, #F5D062, #D4AF37)" }} />
        {/* Scan line */}
        <motion.div
          animate={{ top: ["5%", "90%", "5%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", left: 0, right: 0, height: 1.5, background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)" }}
        />
      </div>
    </motion.div>
  );
}

/* ─── Tab content ─────────────────────────────── */
function TabContent({ id }: { id: string }) {
  const [cardFlipped, setCardFlipped] = useState(false);
  switch (id) {
    case "card":      return <VisitingCardObject flipped={cardFlipped} onFlip={() => setCardFlipped(f => !f)} />;
    case "brochure":  return <BrochureObject />;
    case "billboard": return <BillboardObject />;
    case "banner":    return <RollupBanner />;
    case "qr":        return <QRCode3D />;
    case "flyer":     return <FlyerObject />;
    default:          return null;
  }
}

/* ─── Section ─────────────────────────────────── */
export default function Showcase3D() {
  const [active, setActive] = useState("card");

  return (
    <section id="showcase" className="relative py-24 overflow-hidden">
      {/* Subtle bg */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(30,64,175,0.02) 0%, transparent 70%)" }} />

      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(30,64,175,0.05)", border: "1px solid rgba(30,64,175,0.12)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E40AF] animate-pulse" />
            <span className="font-body text-xs font-medium text-[#1E40AF] tracking-[0.12em] uppercase">3D Showcase / 3D காட்சி</span>
          </div>
          <h2
            className="font-display font-bold text-[#0F172A] leading-tight mb-2"
            style={{ fontSize: "clamp(28px, 5vw, 52px)", letterSpacing: "-0.03em" }}
          >
            Every Print Format,{" "}
            <span className="blue-text italic">AR-Powered</span>
          </h2>
          <p className="font-tamil text-sm text-[#94A3B8] mb-3">
            ஒவ்வொரு அச்சு வடிவமும் AR இயக்கப்படுகிறது
          </p>
          <p className="font-body text-[#64748B] text-base max-w-lg mx-auto">
            Tap a format below to preview how AR transforms each one.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className="px-4 py-2 rounded-xl font-body text-sm font-medium transition-all duration-300"
              style={
                active === t.id
                  ? {
                      background: "rgba(30,64,175,0.08)",
                      border: "1px solid rgba(30,64,175,0.2)",
                      color: "#1E40AF",
                      boxShadow: "0 2px 12px rgba(30,64,175,0.08)",
                    }
                  : {
                      background: "rgba(241,245,249,0.8)",
                      border: "1px solid #E2E8F0",
                      color: "#64748B",
                    }
              }
            >
              <span>{t.label}</span>
              {active === t.id && (
                <span className="font-tamil text-xs text-[#94A3B8] ml-1.5">· {t.tamil}</span>
              )}
            </button>
          ))}
        </div>

        {/* Object Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
            style={{ minHeight: 360, perspective: "1000px" }}
          >
            <TabContent id={active} />
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <div className="text-center mt-14">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-body font-bold text-[15px] text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
              boxShadow: "0 2px 20px rgba(30,64,175,0.25)",
            }}
          >
            Get AR for Your Print — ₹5,999
          </a>
          <p className="font-tamil text-xs text-[#94A3B8] mt-3">உங்கள் அச்சுக்கு AR பெறுங்கள்</p>
        </div>
      </div>
    </section>
  );
}
