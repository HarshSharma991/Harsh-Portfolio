"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const sections = links.map((l) => l.href.replace("#", ""));
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-[#F6F1E9]/90 backdrop-blur-md border-b border-[#DDD1C2]"
            : "bg-[#F6F1E9]/70 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Minimal Wordmark */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <span className="w-7 h-7 rounded-md bg-[#21150F] text-[#FBF8F3] font-display font-bold text-xs flex items-center justify-center tracking-tight">
                HS
              </span>
              <span className="font-display font-bold text-[#21150F] text-lg tracking-tight">
                Harsh<span className="text-[#7A4626]">.</span>
              </span>
            </button>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className={`relative px-3.5 py-1.5 text-sm font-semibold rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#21150F]"
                        : "text-[#574235] hover:text-[#21150F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navIndicator"
                        className="absolute inset-0 bg-[#E5D8C7] rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=sharmaharsh9810@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#21150F] hover:bg-[#3F291D] text-[#FBF8F3] text-sm font-semibold transition-colors shadow-sm"
              >
                <Mail className="w-3.5 h-3.5" />
                Hire Me
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              className="md:hidden p-2 rounded-lg text-[#2C1E16] hover:bg-[#E7DCCD] transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[90] md:hidden"
          >
            <div
              className="absolute inset-0 bg-[#2C1E16]/25 backdrop-blur-xs"
              onClick={() => setMenuOpen(false)}
            />
            <div className="absolute top-18 left-4 right-4 bg-[#FAF7F2] border border-[#DDD1C2] rounded-2xl p-4 shadow-xl">
              <div className="space-y-1">
                {links.map((link) => (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className="w-full text-left px-4 py-2.5 text-[#2C1E16] hover:bg-[#EFE8DC] rounded-xl transition-colors font-medium text-sm"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-[#DDD1C2]">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=sharmaharsh9810@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#2C1E16] text-[#F6F1E9] font-medium text-sm"
                >
                  <Mail className="w-4 h-4" /> Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
