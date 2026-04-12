import { motion } from "framer-motion";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Showcase", href: "#showcase" },
    { label: "Pricing", href: "#pricing" },
    { label: "AR Demo", href: "#ar-demo" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative" style={{ background: "#0F172A" }}>
      {/* Top divider */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.3), rgba(212,175,55,0.3), transparent)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-white text-sm"
                style={{ background: "linear-gradient(135deg, #1E40AF, #3B82F6)" }}
              >
                AR
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">AR Vista</span>
            </div>
            <p className="font-body text-sm text-white/45 leading-relaxed max-w-xs mb-4">
              Transform static print into immersive AR experiences. No app downloads. Just scan & experience.
            </p>
            <p className="font-tamil text-xs text-white/30 leading-relaxed max-w-xs">
              அச்சுப் பொருட்களை AR அனுபவமாக மாற்றுங்கள்
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-sm text-white/70 tracking-wide mb-4 uppercase">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-white/40 hover:text-white/80 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            © {new Date().getFullYear()} AR Vista Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Twitter", "LinkedIn", "Instagram"].map((s) => (
              <a key={s} href="#" className="font-body text-xs text-white/30 hover:text-white/60 transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
