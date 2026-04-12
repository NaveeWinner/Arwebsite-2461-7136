import { motion } from "framer-motion";

/* ── CSS-based 3D phone — light theme with blue/gold ── */

function QRGrid() {
  const pattern = [
    [1,1,1,0,1,1,0],
    [1,0,1,0,1,0,1],
    [1,1,1,0,0,1,1],
    [0,0,0,1,1,0,0],
    [1,0,1,1,0,1,0],
    [0,1,1,0,1,1,0],
    [1,1,0,1,0,0,1],
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 10px)", gap: 2 }}>
      {pattern.flat().map((v, i) => (
        <div
          key={i}
          style={{
            width: 10, height: 10,
            background: v ? "#1E40AF" : "transparent",
            borderRadius: 1,
          }}
        />
      ))}
    </div>
  );
}

function ScanLine() {
  return (
    <motion.div
      style={{
        position: "absolute",
        left: 12, right: 12,
        height: 2,
        background: "linear-gradient(90deg, transparent, #3B82F6, #3B82F6, transparent)",
        boxShadow: "0 0 8px rgba(59,130,246,0.5)",
        borderRadius: 1,
      }}
      animate={{ top: ["15%", "75%", "15%"] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function ARHologram() {
  return (
    <div
      style={{
        position: "absolute",
        top: -90,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Beam */}
      <div style={{
        width: 0, height: 0,
        borderLeft: "22px solid transparent",
        borderRight: "22px solid transparent",
        borderTop: "30px solid rgba(30,64,175,0.12)",
        marginBottom: -1,
      }} />
      {/* Cube */}
      <motion.div
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: "preserve-3d", perspective: 200 }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 44, height: 44,
            background: "linear-gradient(135deg, #D4AF37, #F5D062)",
            border: "1.5px solid rgba(212,175,55,0.6)",
            boxShadow: "0 0 24px rgba(212,175,55,0.4)",
            borderRadius: 6,
          }}
        />
      </motion.div>
      {/* Ring */}
      <motion.div
        animate={{ rotateZ: [0, 360] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute", top: 26,
          width: 60, height: 60,
          borderRadius: "50%",
          border: "2px solid rgba(30,64,175,0.45)",
          boxShadow: "0 0 10px rgba(30,64,175,0.3)",
        }}
      >
        <div style={{
          position: "absolute", top: -5, left: "50%", transform: "translateX(-50%)",
          width: 8, height: 8, borderRadius: "50%",
          background: "#1E40AF", boxShadow: "0 0 8px rgba(30,64,175,0.6)",
        }} />
      </motion.div>
    </div>
  );
}

function FloatingChip({ label, color, bg, style }: { label: string; color: string; bg: string; style?: React.CSSProperties }) {
  return (
    <motion.div
      animate={{ y: [0, -5, 0], x: [0, 2, 0] }}
      transition={{ duration: 2.5 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
      style={{
        position: "absolute",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 14px",
        borderRadius: 24,
        background: bg,
        border: `1px solid ${color}25`,
        boxShadow: `0 4px 20px ${color}12`,
        ...style,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, boxShadow: `0 0 6px ${color}` }} />
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color, fontWeight: 600, letterSpacing: "0.04em" }}>{label}</span>
    </motion.div>
  );
}

function PhoneCSS() {
  const W = 180, H = 360;
  return (
    <div style={{ position: "relative", width: W, height: H, margin: "0 auto" }}>
      <ARHologram />

      <motion.div
        animate={{ rotateY: ["-8deg", "8deg", "-8deg"], rotateX: ["3deg", "-3deg", "3deg"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: W, height: H,
          borderRadius: 32,
          background: "linear-gradient(160deg, #1E40AF 0%, #1E3A8A 50%, #172554 100%)",
          border: "1.5px solid rgba(59,130,246,0.3)",
          boxShadow: "0 30px 80px rgba(15,23,42,0.25), 0 0 40px rgba(30,64,175,0.08), inset 0 1px 0 rgba(255,255,255,0.2)",
          position: "relative",
          overflow: "hidden",
          transformStyle: "preserve-3d",
          perspective: 800,
        }}
      >
        {/* Screen */}
        <div style={{
          position: "absolute",
          top: 18, left: 10, right: 10, bottom: 16,
          borderRadius: 24,
          background: "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(241,245,249,0.9) 100%)",
          border: "1px solid rgba(226,232,240,0.5)",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <div style={{ fontSize: 11, color: "#1E40AF", letterSpacing: "0.2em", fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>AR VISTA</div>
            <div style={{
              padding: 8, background: "#FFFFFF", borderRadius: 8,
              border: "1.5px solid rgba(30,64,175,0.2)",
              boxShadow: "0 0 16px rgba(30,64,175,0.1)",
            }}>
              <QRGrid />
            </div>
            <div style={{ fontSize: 9, color: "#94A3B8", letterSpacing: "0.15em", fontFamily: "'DM Sans', sans-serif" }}>SCAN TO LAUNCH AR</div>
            <div style={{ fontSize: 8, color: "#94A3B8", fontFamily: "'Noto Sans Tamil', sans-serif" }}>ஸ்கேன் செய்யவும்</div>
          </div>
          <ScanLine />
        </div>

        {/* Notch */}
        <div style={{
          position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
          width: 60, height: 16, borderRadius: 8,
          background: "#172554", zIndex: 10,
        }} />

        {/* Home bar */}
        <div style={{
          position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)",
          width: 60, height: 4, borderRadius: 2,
          background: "rgba(255,255,255,0.4)",
        }} />

        {/* Side buttons */}
        <div style={{ position: "absolute", right: -5, top: "30%", width: 4, height: 40, borderRadius: 2, background: "linear-gradient(180deg, #2563EB, #1E40AF)" }} />
        <div style={{ position: "absolute", left: -5, top: "25%", width: 4, height: 30, borderRadius: 2, background: "linear-gradient(180deg, #2563EB, #1E40AF)" }} />
        <div style={{ position: "absolute", left: -5, top: "38%", width: 4, height: 50, borderRadius: 2, background: "linear-gradient(180deg, #2563EB, #1E40AF)" }} />

        {/* Blue rim glow */}
        <div style={{ position: "absolute", inset: 0, borderRadius: 32, border: "1px solid rgba(59,130,246,0.2)", pointerEvents: "none" }} />
      </motion.div>

      {/* Floating chips — light bg */}
      <FloatingChip label="AR Active" color="#1E40AF" bg="rgba(255,255,255,0.9)" style={{ top: 70, left: -110 }} />
      <FloatingChip label="Pay with UPI" color="#D4AF37" bg="rgba(255,255,255,0.9)" style={{ bottom: 90, right: -110 }} />
      <FloatingChip label="No App Needed" color="#059669" bg="rgba(255,255,255,0.9)" style={{ bottom: 30, left: -100 }} />
    </div>
  );
}

export default function Hero3DScene() {
  return (
    <div className="w-full flex items-center justify-center" style={{ minHeight: 440, perspective: "1000px" }}>
      <PhoneCSS />
    </div>
  );
}
