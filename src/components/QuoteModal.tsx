import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Phone, MessageSquare, ShieldCheck } from "lucide-react";
import { QuoteRequest } from "../types";
import { CONTACT_INFO, SKIP_SIZES } from "../data";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSkipSize?: string;
}

export default function QuoteModal({ isOpen, onClose, initialSkipSize = "" }: QuoteModalProps) {
  const [formData, setFormData] = useState<QuoteRequest>({
    name: "",
    phone: "",
    email: "",
    area: "",
    skipSize: initialSkipSize,
    deliveryDate: "",
    duration: "1 week",
    notes: "",
    type: "domestic",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync initialSkipSize if modal opens with a pre-selected size
  React.useEffect(() => {
    if (initialSkipSize) {
      setFormData((prev) => ({ ...prev, skipSize: initialSkipSize }));
    }
  }, [initialSkipSize, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      console.log("=== CJB SKIP HIRE - NEW QUOTE REQUEST ===");
      console.log(formData);
      console.log("========================================");
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      area: "",
      skipSize: "",
      deliveryDate: "",
      duration: "1 week",
      notes: "",
      type: "domestic",
    });
    setIsSuccess(false);
  };

  const handleClose = () => {
    onClose();
    // Reset after transition finishes
    setTimeout(() => {
      resetForm();
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-gray-800 bg-[#111622] text-white shadow-2xl"
          >
            {/* Header Yellow Accent Bar */}
            <div className="h-2 bg-gradient-to-r from-brand-yellow to-brand-gold" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800/50"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Content */}
            <div className="p-6 md:p-8 max-h-[85vh] overflow-y-auto">
              {!isSuccess ? (
                <>
                  <div className="mb-6">
                    <span className="text-xs font-mono font-semibold text-brand-gold uppercase tracking-wider">
                      Antrim & Belfast's Cheapest Skip Hire
                    </span>
                    <h2 className="text-2xl md:text-3xl font-display font-black text-white mt-1">
                      Request A Free Quote
                    </h2>
                    <p className="text-sm text-gray-400 mt-2">
                      Fill out the details below, and our team will get back to you in minutes with Northern Ireland's best rate.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Customer Type Selector */}
                    <div className="grid grid-cols-2 gap-3 p-1 bg-gray-900/50 rounded-lg border border-gray-800">
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, type: "domestic" }))}
                        className={`py-2 text-xs font-semibold font-display uppercase tracking-wider rounded-md transition-all ${
                          formData.type === "domestic"
                            ? "bg-gradient-to-r from-brand-yellow to-brand-gold text-gray-950 font-bold"
                            : "text-gray-400 hover:text-white"
                        }`}
                        id="type-domestic-btn"
                      >
                        🏡 Household / Domestic
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, type: "commercial" }))}
                        className={`py-2 text-xs font-semibold font-display uppercase tracking-wider rounded-md transition-all ${
                          formData.type === "commercial"
                            ? "bg-gradient-to-r from-brand-yellow to-brand-gold text-gray-950 font-bold"
                            : "text-gray-400 hover:text-white"
                        }`}
                        id="type-commercial-btn"
                      >
                        🏗️ Trade / Commercial
                      </button>
                    </div>

                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="Thomas McCrea"
                          className="w-full bg-[#182030] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                          id="quote-name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                          placeholder="e.g. 07747 47471515"
                          className="w-full bg-[#182030] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                          id="quote-phone"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="yourname@example.com"
                          className="w-full bg-[#182030] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                          id="quote-email"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                          Delivery Area *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.area}
                          onChange={(e) => setFormData((prev) => ({ ...prev, area: e.target.value }))}
                          placeholder="e.g. Antrim Town, Belfast North, Ballymena"
                          className="w-full bg-[#182030] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                          id="quote-area"
                        />
                      </div>
                    </div>

                    {/* Skip Configuration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                          Select Skip Size *
                        </label>
                        <select
                          required
                          value={formData.skipSize}
                          onChange={(e) => setFormData((prev) => ({ ...prev, skipSize: e.target.value }))}
                          className="w-full bg-[#182030] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors appearance-none"
                          style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
                          id="quote-skip-size"
                        >
                          <option value="">-- Choose a size --</option>
                          {SKIP_SIZES.map((size) => (
                            <option key={size.id} value={size.id}>
                              {size.name} ({size.equivalent})
                            </option>
                          ))}
                          <option value="not-sure">Not Sure (Need Advice)</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                            Delivery Date
                          </label>
                          <input
                            type="date"
                            value={formData.deliveryDate}
                            onChange={(e) => setFormData((prev) => ({ ...prev, deliveryDate: e.target.value }))}
                            className="w-full bg-[#182030] border border-gray-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold transition-colors"
                            id="quote-date"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                            Hire Duration
                          </label>
                          <select
                            value={formData.duration}
                            onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                            className="w-full bg-[#182030] border border-gray-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold transition-colors"
                            id="quote-duration"
                          >
                            <option value="1-3 days">1 to 3 days</option>
                            <option value="1 week">Up to 1 week</option>
                            <option value="2 weeks">Up to 2 weeks</option>
                            <option value="long-term">Long-Term Contract</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div>
                      <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                        Any specific delivery details? (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                        placeholder="e.g. Place on left side of driveway, near the main gate. Need drop-door if possible."
                        className="w-full bg-[#182030] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors resize-none"
                        id="quote-notes"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl font-display font-black uppercase text-sm tracking-wider text-gray-950 transition-all bg-gradient-to-r from-brand-yellow to-brand-gold hover:shadow-[0_0_20px_rgba(218,158,8,0.4)] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                      id="quote-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-gray-950" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Processing Best Price...
                        </>
                      ) : (
                        "Submit Quote Request"
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center flex flex-col items-center justify-center"
                >
                  <div className="h-16 w-16 bg-brand-gold/10 rounded-full flex items-center justify-center border border-brand-gold/30 mb-6">
                    <CheckCircle2 className="h-10 w-10 text-brand-gold animate-bounce" />
                  </div>
                  <h3 className="text-3xl font-display font-black text-white mb-2">
                    Quote Request Sent!
                  </h3>
                  <p className="text-brand-yellow font-semibold text-sm uppercase tracking-widest font-mono mb-4">
                    Same service, only cheaper
                  </p>
                  <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
                    Thanks <span className="text-white font-semibold">{formData.name}</span>! We have received your request for a <span className="text-white font-semibold">{SKIP_SIZES.find(s => s.id === formData.skipSize)?.name || "Skip"}</span> in <span className="text-white font-semibold">{formData.area}</span>. We will call or text you shortly with your ultra-cheap quote!
                  </p>

                  {/* Immediate Action Buttons */}
                  <div className="w-full max-w-sm space-y-3">
                    <a
                      href={CONTACT_INFO.phoneLink}
                      className="w-full flex items-center justify-center gap-3 py-3 px-5 rounded-xl border border-gray-800 bg-[#161d2d] hover:bg-gray-800 hover:text-brand-yellow transition-all text-sm font-semibold font-display"
                    >
                      <Phone className="h-4 w-4 text-brand-gold" />
                      Need it instantly? Call {CONTACT_INFO.phoneDisplay}
                    </a>
                    <a
                      href={CONTACT_INFO.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-3 py-3 px-5 rounded-xl bg-[#25D366] text-white hover:opacity-90 transition-all text-sm font-semibold font-display"
                    >
                      <MessageSquare className="h-4 w-4 fill-white" />
                      WhatsApp Chat Direct
                    </a>
                  </div>

                  <button
                    onClick={handleClose}
                    className="mt-8 text-gray-500 hover:text-white transition-colors text-xs uppercase tracking-widest font-mono font-semibold"
                    id="quote-back-btn"
                  >
                    Back to website
                  </button>
                </motion.div>
              )}
            </div>

            {/* Shield Footer */}
            <div className="bg-[#0b0f19] px-6 py-4 border-t border-gray-900 flex items-center justify-center gap-2 text-[11px] font-mono text-gray-500">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-gold" />
              LICENSED WASTE CARRIER REGISTRATION NO: ROC UT 9410 — ENVIRONMENT AGENCY COMPLIANT
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
