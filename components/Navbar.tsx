"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Bot, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { label: "Services", href: "#agents" },
  { label: "Pricing", href: "#pricing" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-100 dark:border-slate-800"
            : "bg-transparent"
        }`}
      >
        <div className="container-max">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-black text-xl leading-none" style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}>
                  Agent<span style={{ color: "var(--secondary)" }}>Wala</span>
                </div>
                <div className="text-[10px] hidden sm:block" style={{ color: "var(--muted)" }}>
                  AI Agents for Indian Businesses
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-sm font-semibold transition-colors cursor-pointer"
                  style={{ color: "var(--muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+916361664210"
                className="flex items-center gap-1.5 text-sm font-semibold transition-colors"
                style={{ color: "var(--text)" }}
              >
                <Phone className="w-4 h-4" />
                +91 63616 64210
              </a>

              {/* Dark mode toggle */}
              <button
                onClick={toggle}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer border"
                style={{ background: "var(--primary-light)", borderColor: "var(--border)", color: "var(--primary)" }}
                aria-label="Toggle dark mode"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => handleNav("#contact")}
                className="btn-primary px-5 py-2.5 text-sm cursor-pointer"
              >
                Book Free Call 🚀
              </button>
            </div>

            {/* Mobile: toggle + hamburger */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggle}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                aria-label="Toggle dark mode"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                className="p-2"
                style={{ color: "var(--text)" }}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="fixed inset-y-0 right-0 w-full max-w-xs z-40 shadow-2xl flex flex-col pt-20 px-6 pb-8 md:hidden"
            style={{ background: "var(--surface)" }}
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-left py-3 px-4 text-lg font-bold rounded-xl transition-colors cursor-pointer"
                  style={{ fontFamily: "var(--font-nunito)", color: "var(--text)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--primary-light)"; e.currentTarget.style.color = "var(--primary)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text)"; }}
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3">
              <a
                href="tel:+916361664210"
                className="flex items-center gap-2 text-base font-semibold"
                style={{ color: "var(--text)" }}
              >
                <Phone className="w-5 h-5" style={{ color: "var(--primary)" }} />
                +91 63616 64210
              </a>
              <button
                onClick={() => handleNav("#contact")}
                className="btn-primary py-3 text-center w-full cursor-pointer"
              >
                Book Free Call 🚀
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-30 md:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
