import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(226,232,240,0.7)" : "1px solid transparent",
        boxShadow: scrolled ? "0 1px 12px rgba(15,23,42,0.04)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-white text-sm"
            style={{ background: "linear-gradient(135deg, #1E40AF, #3B82F6)" }}
          >
            AR
          </div>
          <span className="font-display font-bold text-[17px] tracking-tight text-[#0F172A]">
            AR Vista
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative px-4 py-2 font-body text-sm text-[#475569] hover:text-[#1E40AF] transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute bottom-0.5 left-4 right-4 h-0.5 bg-[#1E40AF] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#pricing"
            className="font-body text-sm text-[#475569] hover:text-[#1E40AF] transition-colors duration-200"
          >
            Contact
          </a>
          <a
            href="#pricing"
            className="font-body text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 text-white"
            style={{
              background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
              boxShadow: "0 2px 12px rgba(30,64,175,0.25)",
            }}
          >
            Get Started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} className="text-[#0F172A]" /> : <Menu size={22} className="text-[#0F172A]" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(255,255,255,0.96)", backdropFilter: "blur(20px)" }}
          >
            <div className="px-5 pb-5 pt-2 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-sm text-[#475569] hover:text-[#1E40AF] transition-colors py-3 border-b border-[#E2E8F0]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="mt-3 font-body text-sm font-bold px-5 py-3.5 rounded-xl text-center text-white"
                style={{
                  background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
                  boxShadow: "0 2px 12px rgba(30,64,175,0.25)",
                }}
              >
                Get Started — ₹5,999
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
