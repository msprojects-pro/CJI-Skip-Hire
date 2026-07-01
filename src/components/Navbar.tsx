import React, { useState, useEffect } from "react";
import { Menu, X, Phone, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CONTACT_INFO, IMAGES } from "../data";

interface NavbarProps {
  onRequestQuote: () => void;
}

export default function Navbar({ onRequestQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Skip Sizes", href: "#skips" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0b0f19]/90 border-b border-gray-800/80 backdrop-blur-md py-2.5 shadow-lg"
            : "bg-transparent py-4 md:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative h-12 w-12 md:h-14 md:w-14 rounded-full border-2 border-brand-yellow bg-gradient-to-br from-gray-950 to-gray-900 transition-transform duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(248,229,124,0.2)] flex items-center justify-center shrink-0">
                <span className="text-sm md:text-base font-display font-black text-brand-yellow tracking-tighter">
                  CJB
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-display font-extrabold text-white leading-none tracking-tight">
                  CJB <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-gold">SKIP HIRE</span>
                </span>
                <span className="text-[10px] font-mono text-gray-400 font-medium tracking-widest mt-0.5 uppercase">
                  Antrim & Belfast
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-brand-yellow text-sm font-semibold font-display tracking-wide transition-all hover:-translate-y-0.5"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Phone CTA */}
              <a
                href={CONTACT_INFO.phoneLink}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono font-bold text-gray-300 hover:text-brand-yellow transition-colors"
                title="Call CJB Skip Hire"
              >
                <div className="p-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-gold">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>

              {/* Quote CTA */}
              <button
                onClick={onRequestQuote}
                className="px-5 py-2.5 rounded-xl font-display font-extrabold text-xs uppercase tracking-widest text-gray-950 transition-all bg-gradient-to-r from-brand-yellow to-brand-gold hover:shadow-[0_0_15px_rgba(218,158,8,0.35)] cursor-pointer"
                id="nav-quote-btn"
              >
                Free Quote
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-3 lg:hidden">
              {/* Quick Call */}
              <a
                href={CONTACT_INFO.phoneLink}
                className="p-2 rounded-xl bg-brand-gold/10 border border-brand-gold/20 text-brand-gold hover:bg-brand-gold/20 transition-colors"
                aria-label="Call CJB Skip Hire"
              >
                <Phone className="h-4 w-4" />
              </a>

              {/* Quick WhatsApp */}
              <a
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                aria-label="WhatsApp CJB Skip Hire"
              >
                <MessageSquare className="h-4 w-4 fill-emerald-400/20" />
              </a>

              {/* Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all border border-gray-800"
                aria-label="Toggle navigation menu"
                id="menu-toggle-btn"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-30 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-[#0e1320] border-l border-gray-800 p-6 pt-24 shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-gold border-b border-gray-800 pb-2">
                  Navigation Menu
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={handleLinkClick}
                      className="text-gray-100 hover:text-brand-yellow font-display font-black text-lg py-1 transition-all"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 border-t border-gray-800 pt-6">
                {/* Info summary */}
                <div className="text-center">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    CJB SKIP HIRE NI
                  </p>
                  <p className="text-xs text-brand-yellow font-semibold mt-1 font-display">
                    Same service as others — only cheaper.
                  </p>
                </div>

                {/* Instant Action Button */}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onRequestQuote();
                  }}
                  className="w-full py-3 rounded-xl font-display font-black uppercase text-xs tracking-wider text-gray-950 transition-all bg-gradient-to-r from-brand-yellow to-brand-gold text-center cursor-pointer"
                  id="mobile-drawer-quote-btn"
                >
                  Request Cheap Quote
                </button>

                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <a
                    href={CONTACT_INFO.phoneLink}
                    className="py-2.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 font-semibold hover:text-white transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Phone className="h-3 w-3" />
                    Call
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="h-3 w-3" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
