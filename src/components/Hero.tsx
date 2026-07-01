import React from "react";
import { motion } from "motion/react";
import { Phone, MessageSquare, CalendarDays, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { CONTACT_INFO, IMAGES } from "../data";

interface HeroProps {
  onRequestQuote: () => void;
}

export default function Hero({ onRequestQuote }: HeroProps) {
  // Stagger variants for the text elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0d16] pt-24 pb-16">
      {/* Background Image Layer with Heavy Premium overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.hero}
          alt="CJB Skip Hire Yellow Lorry"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.3] contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic Dark Gradients for typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d16] via-[#0a0d16]/80 to-[#0a0d16]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0d16] via-[#0a0d16]/40 to-transparent" />
        
        {/* Subtle decorative yellow-gold ambient light glow in the bottom-right */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left space-y-6 md:space-y-8"
          >
            {/* Top Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-yellow text-xs font-mono font-semibold tracking-wider uppercase">
              <Sparkles className="h-3.5 w-3.5 text-brand-yellow animate-pulse" />
              NORTHERN IRELAND'S BEST RATES
            </motion.div>

            {/* Giant Bold Heading */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white tracking-tight leading-[1.05] uppercase">
              Same Great Skip Hire <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-yellow-300 to-brand-gold drop-shadow-md">
                Service — Only Cheaper.
              </span>
            </motion.h1>

            {/* Explanatory Subtitle */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-300 font-sans font-medium max-w-xl leading-relaxed">
              Why pay more for the exact same skip? At <strong className="text-white font-semibold">CJB Skip Hire</strong>, we deliver pristine mini, builder, and bulk skips across Antrim, Belfast, and Ballymena at unbeatable rates. Fully licensed & open 7 days a week.
            </motion.p>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onRequestQuote}
                className="px-8 py-4 rounded-xl font-display font-black uppercase text-sm tracking-widest text-gray-950 transition-all bg-gradient-to-r from-brand-yellow to-brand-gold hover:shadow-[0_0_25px_rgba(218,158,8,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 text-center cursor-pointer"
                id="hero-quote-btn"
              >
                Get Free Quote
              </button>

              <div className="flex flex-row items-center gap-2">
                <a
                  href={CONTACT_INFO.phoneLink}
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-gray-800 bg-gray-900/60 backdrop-blur-sm hover:bg-gray-800/80 hover:border-brand-yellow/50 text-gray-200 hover:text-white transition-all text-sm font-semibold font-display uppercase tracking-wider"
                >
                  <Phone className="h-4 w-4 text-brand-gold" />
                  Call Now
                </a>
                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all text-sm font-semibold font-display uppercase tracking-wider"
                >
                  <MessageSquare className="h-4 w-4 fill-emerald-400/10" />
                  WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3 pt-6 border-t border-gray-900 max-w-lg">
              <div className="space-y-1">
                <p className="text-xl md:text-2xl font-display font-black text-brand-yellow">100%</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-gray-500">Licensed Carrier</p>
              </div>
              <div className="space-y-1">
                <p className="text-xl md:text-2xl font-display font-black text-brand-yellow">7 Days</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-gray-500">Service Available</p>
              </div>
              <div className="space-y-1">
                <p className="text-xl md:text-2xl font-display font-black text-brand-yellow">Cheaper</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-gray-500">Rate Guaranteed</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Floating Promo Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.4 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative p-6 rounded-2xl border border-gray-800 bg-[#0f1422]/90 backdrop-blur-md shadow-2xl overflow-hidden group">
              {/* Corner ambient glow */}
              <div className="absolute -top-12 -right-12 h-32 w-32 bg-brand-yellow/10 rounded-full blur-2xl group-hover:bg-brand-yellow/20 transition-all duration-500" />
              
              <div className="relative space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-brand-gold/10 rounded-xl flex items-center justify-center border border-brand-gold/20">
                    <ShieldCheck className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-black text-white uppercase tracking-wider">CJB Promise</h4>
                    <p className="text-xs text-gray-400">Why choose us over others?</p>
                  </div>
                </div>

                <ul className="space-y-3 pt-2 text-xs text-gray-300 font-sans font-medium">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>Same standard skips & on-time delivery.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-white font-semibold">Significantly lower prices</span> than competitors.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>Serving homeowners, builders, & businesses.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>Flexible rental periods with prompt collection.</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-gray-900 mt-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-500">OPERATION HOURS</span>
                    <span className="text-brand-yellow font-bold">24/7 (ALWAYS OPEN)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono mt-1">
                    <span className="text-gray-500">COVERAGE AREA</span>
                    <span className="text-brand-yellow font-bold">Antrim, Belfast & Co.</span>
                  </div>
                </div>

                {/* Instant Dial-in promo */}
                <div className="p-3.5 rounded-xl bg-gray-950/60 border border-gray-900 mt-4 text-center">
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Talk Directly to a Driver</p>
                  <a href={CONTACT_INFO.phoneLink} className="text-lg font-display font-black text-white hover:text-brand-yellow transition-colors block mt-0.5">
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Curve Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0b0f19] to-transparent pointer-events-none" />
    </section>
  );
}
