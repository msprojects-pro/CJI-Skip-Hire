import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import SkipSizes from "./components/SkipSizes";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import QuoteModal from "./components/QuoteModal";
import { CONTACT_INFO } from "./data";
import { Phone, MessageSquare, ArrowUp, Zap } from "lucide-react";

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedSkipSize, setSelectedSkipSize] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show Back To Top button
  React.useEffect(() => {
    const checkScrollHeight = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScrollHeight);
    return () => window.removeEventListener("scroll", checkScrollHeight);
  }, []);

  const handleOpenQuoteModal = (skipSizeId: string = "") => {
    setSelectedSkipSize(skipSizeId);
    setIsQuoteModalOpen(true);
  };

  const handleCloseQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setSelectedSkipSize("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0d16] text-white font-sans selection:bg-brand-gold selection:text-gray-950">
      
      {/* 1. Sticky Navigation Header */}
      <Navbar onRequestQuote={() => handleOpenQuoteModal("")} />

      {/* 2. Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero onRequestQuote={() => handleOpenQuoteModal("")} />

        {/* About Us Section */}
        <About />

        {/* Services Grid Section */}
        <Services />

        {/* Skip Size Products Catalog */}
        <SkipSizes onSelectSize={(sizeId) => handleOpenQuoteModal(sizeId)} />

        {/* Photo Gallery with Filter and Lightbox */}
        <Gallery />

        {/* Customer Testimonials Review Grid */}
        <Testimonials />

        {/* Interactive Contact Form + Map Placeholder */}
        <Contact />
      </main>

      {/* 3. Footer Bar */}
      <Footer />

      {/* 4. Booking and Quotes Modal popup */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={handleCloseQuoteModal}
        initialSkipSize={selectedSkipSize}
      />

      {/* 5. Mobile Floating "Call / WhatsApp" Sticky Bar */}
      {/* Hidden on desktop, displays neatly anchored at the bottom of mobile screen */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 md:hidden w-[90%] max-w-sm">
        <div className="bg-gray-950/90 backdrop-blur-md border border-gray-800 rounded-full p-2 flex items-center justify-between gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          {/* WhatsApp Button */}
          <a
            href={CONTACT_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-display font-black uppercase tracking-wider transition-all"
            aria-label="WhatsApp CJB Skip Hire"
          >
            <MessageSquare className="h-4 w-4 fill-white" />
            WhatsApp
          </a>

          {/* Call Button with brand Yellow-to-Gold Gradient */}
          <a
            href={CONTACT_INFO.phoneLink}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-gradient-to-r from-brand-yellow to-brand-gold hover:shadow-[0_0_15px_rgba(218,158,8,0.4)] text-gray-950 text-xs font-display font-black uppercase tracking-wider transition-all"
            aria-label="Call CJB Skip Hire"
          >
            <Phone className="h-4 w-4 text-gray-950 fill-gray-950" />
            Call Us
          </a>
        </div>
      </div>

      {/* 6. Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-30 p-3 rounded-xl border border-gray-800 bg-[#0e1322]/80 backdrop-blur-sm text-gray-400 hover:text-brand-yellow hover:border-brand-gold/50 transition-all shadow-lg cursor-pointer hidden md:flex items-center justify-center hover:-translate-y-1"
          aria-label="Scroll back to top"
          id="scroll-to-top-btn"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Quick floating booking badge on desktops */}
      <button
        onClick={() => handleOpenQuoteModal("")}
        className="fixed bottom-8 left-8 z-30 hidden xl:flex items-center gap-2.5 px-4 py-3 rounded-xl border border-brand-gold/30 bg-[#0f1422]/90 backdrop-blur-md text-brand-yellow hover:text-white hover:border-brand-gold transition-all shadow-xl hover:-translate-y-1 cursor-pointer group"
        id="desktop-floating-quote-btn"
      >
        <div className="h-2 w-2 rounded-full bg-brand-gold animate-ping" />
        <span className="text-xs font-display font-bold uppercase tracking-wider">Request Cheapest Price</span>
        <Zap className="h-4 w-4 text-brand-gold group-hover:rotate-12 transition-transform" />
      </button>

    </div>
  );
}
