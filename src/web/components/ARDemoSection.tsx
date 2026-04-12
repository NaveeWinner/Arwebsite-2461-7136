import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Smartphone, QrCode, CreditCard, CheckCircle } from "lucide-react";

/* ── Scan to Pay Section — replaces old AR Demo ── */

export default function ScanToPaySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ar-demo" ref={ref} className="relative py-24 overflow-hidden" style={{ background: "#F1F5F9" }}>
      {/* Subtle bg pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(30,64,175,0.03) 0%, transparent 70%)",
      }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{ background: "rgba(5,150,105,0.06)", border: "1px solid rgba(5,150,105,0.15)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
              <span className="font-body text-xs font-medium text-[#059669] tracking-[0.12em] uppercase">UPI Integrated</span>
            </div>

            {/* Heading */}
            <h2
              className="font-display font-bold text-[#0F172A] leading-tight mb-2"
              style={{ fontSize: "clamp(32px, 5vw, 52px)", letterSpacing: "-0.03em" }}
            >
              Scan. Pay.{" "}
              <span className="gold-text italic">Done.</span>
            </h2>

            {/* Tamil subtitle */}
            <p className="font-tamil text-base text-[#94A3B8] mb-6">
              ஸ்கேன் செய்யுங்கள். பணம் செலுத்துங்கள். முடிந்தது.
            </p>

            {/* Description */}
            <p className="font-body text-[#64748B] text-base leading-relaxed mb-8 max-w-md">
              Every AR experience comes with embedded UPI payment. Your customers scan the QR code, see the 3D product, and pay — all without leaving the browser.
            </p>

            {/* Tamil description */}
            <p className="font-tamil text-sm text-[#94A3B8] mb-8 max-w-md leading-relaxed">
              ஒவ்வொரு AR அனுபவமும் UPI கட்டணத்துடன் வருகிறது. உங்கள் வாடிக்கையாளர்கள் QR குறியீட்டை ஸ்கேன் செய்து, 3D பொருளைப் பார்த்து, பணம் செலுத்துவார்கள்.
            </p>

            {/* Steps */}
            <div className="space-y-4 mb-8">
              {[
                { icon: QrCode, label: "Scan QR on print", tamil: "அச்சில் QR ஸ்கேன் செய்யவும்" },
                { icon: Smartphone, label: "AR loads in browser", tamil: "AR பிரவுசரில் ஏற்றப்படும்" },
                { icon: CreditCard, label: "Pay via UPI instantly", tamil: "UPI மூலம் உடனடியாக செலுத்துங்கள்" },
              ].map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(30,64,175,0.06)" }}
                  >
                    <step.icon size={18} className="text-[#1E40AF]" />
                  </div>
                  <div>
                    <div className="font-body text-sm font-medium text-[#0F172A]">{step.label}</div>
                    <div className="font-tamil text-xs text-[#94A3B8]">{step.tamil}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {["No App Needed", "₹0 Monthly", "Instant Setup"].map(badge => (
                <div
                  key={badge}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                  style={{ background: "rgba(5,150,105,0.06)", border: "1px solid rgba(5,150,105,0.12)" }}
                >
                  <CheckCircle size={12} className="text-[#059669]" />
                  <span className="font-body text-xs text-[#059669] font-medium">{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Phone scanning image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Phone image container */}
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                boxShadow: "0 20px 60px rgba(15,23,42,0.12), 0 0 0 1px rgba(226,232,240,0.6)",
                maxWidth: 400,
                width: "100%",
              }}
            >
              <img
                src="/images/scan-ref.png"
                alt="Phone scanning QR code for UPI payment"
                className="w-full h-auto"
                style={{ display: "block" }}
              />

              {/* Scan line overlay */}
              <motion.div
                animate={{ top: ["10%", "85%", "10%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute",
                  left: 0, right: 0,
                  height: 2,
                  background: "linear-gradient(90deg, transparent, rgba(30,64,175,0.5), transparent)",
                  boxShadow: "0 0 10px rgba(30,64,175,0.3)",
                }}
              />

              {/* AR Active badge floating */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute", top: 16, right: 16,
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "5px 12px", borderRadius: 20,
                  background: "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(30,64,175,0.15)",
                  boxShadow: "0 4px 16px rgba(15,23,42,0.08)",
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#1E40AF", boxShadow: "0 0 6px rgba(30,64,175,0.4)" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#1E40AF", fontWeight: 600 }}>AR Active</span>
              </motion.div>

              {/* UPI badge */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                style={{
                  position: "absolute", bottom: 16, left: 16,
                  display: "inline-flex", alignItems: "center", gap: 5,
                  padding: "5px 12px", borderRadius: 20,
                  background: "rgba(255,255,255,0.9)",
                  border: "1px solid rgba(5,150,105,0.15)",
                  boxShadow: "0 4px 16px rgba(15,23,42,0.08)",
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#059669" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#059669", fontWeight: 600 }}>UPI Ready</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
