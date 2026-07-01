import React, { useState } from "react";
import { Phone, Mail, MessageSquare, Clock, MapPin, CheckCircle2, ShieldCheck, Send } from "lucide-react";
import { CONTACT_INFO, COVERED_AREAS } from "../data";
import { ContactMessage } from "../types";

export default function Contact() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate database write or form endpoint
    setTimeout(() => {
      console.log("=== CJB SKIP HIRE - NEW CONTACT INQUIRY ===");
      console.log(formData);
      console.log("==========================================");
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#0a0d16] relative overflow-hidden">
      {/* Decorative background visual elements */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold text-brand-gold uppercase tracking-widest block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
            Contact Our Booking Office <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-yellow-300 to-brand-gold">
              For Cheap Fast Quotes
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            Have questions about skip sizing, road permits, or contract hire? Fill out the form, send us a WhatsApp, or call our team directly. We are open 7 days a week.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Info & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-xl font-display font-black text-white uppercase tracking-wider">
                CJB Booking Office
              </h3>

              {/* Direct Info list */}
              <div className="space-y-4">
                {/* Phone Card */}
                <a
                  href={CONTACT_INFO.phoneLink}
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-800/80 bg-[#0e1322] hover:border-brand-gold/30 hover:bg-[#111728] transition-all group"
                >
                  <div className="h-10 w-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Phone Calls</h4>
                    <p className="text-base sm:text-lg font-display font-black text-white mt-1 group-hover:text-brand-yellow transition-colors">
                      {CONTACT_INFO.phoneDisplay}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">Click to call booking line direct</p>
                  </div>
                </a>

                {/* WhatsApp Card */}
                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-800/80 bg-[#0e1322] hover:border-emerald-500/30 hover:bg-[#111728] transition-all group"
                >
                  <div className="h-10 w-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                    <MessageSquare className="h-5 w-5 fill-emerald-400/10" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">WhatsApp Messenger</h4>
                    <p className="text-base sm:text-lg font-display font-black text-white mt-1 group-hover:text-emerald-400 transition-colors">
                      {CONTACT_INFO.whatsappDisplay}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">Send a message for instant chat response</p>
                  </div>
                </a>

                {/* Email Card */}
                <a
                  href={CONTACT_INFO.emailLink}
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-800/80 bg-[#0e1322] hover:border-brand-gold/30 hover:bg-[#111728] transition-all group"
                >
                  <div className="h-10 w-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Email Address</h4>
                    <p className="text-sm sm:text-base font-display font-black text-white mt-1 break-all group-hover:text-brand-yellow transition-colors">
                      {CONTACT_INFO.email}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">Contact regarding accounts or business queries</p>
                  </div>
                </a>

                {/* Opening Hours */}
                <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-900 bg-gray-950/40">
                  <div className="h-10 w-10 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Operating Times</h4>
                    <p className="text-sm font-display font-black text-white mt-1">
                      {CONTACT_INFO.hours}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">Open 7 days a week, always active</p>
                  </div>
                </div>
              </div>
            </div>

            {/* License registration block */}
            <div className="p-4 rounded-xl border border-gray-800 bg-[#0c101c] flex gap-3">
              <ShieldCheck className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
              <p className="text-[11px] font-mono text-gray-500 leading-relaxed">
                <strong className="text-gray-300">FULLY LICENSED WASTE CARRIER</strong>
                <br />
                We are registered waste carriers regulated by the Environment Agency. We strictly comply with environmental policies, recycling up to 90% of all gathered waste.
              </p>
            </div>
          </div>

          {/* Column 2: Inquiries Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-gray-800/80 bg-[#0e1322] shadow-xl h-full flex flex-col justify-center">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="mb-4">
                    <h3 className="text-lg md:text-xl font-display font-black text-white uppercase tracking-wider">
                      Send Us A Message
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      Got a question? Send a quick query below and our administrative team will reply shortly.
                    </p>
                  </div>

                  {/* Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="John Smith"
                        className="w-full bg-[#161c2c] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                        id="contact-name"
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
                        className="w-full bg-[#161c2c] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                        id="contact-phone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="john@example.com"
                      className="w-full bg-[#161c2c] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                      id="contact-email"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                      placeholder="e.g. Skip delivery to Antrim road / commercial rates"
                      className="w-full bg-[#161c2c] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors"
                      id="contact-subject"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium font-display text-gray-300 mb-1">
                      Inquiry Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Please write down details of what you need. Let us know if you need advice on skip sizing or placement."
                      className="w-full bg-[#161c2c] border border-gray-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-gold transition-colors resize-none"
                      id="contact-message"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl font-display font-black uppercase text-sm tracking-wider text-gray-950 transition-all bg-gradient-to-r from-brand-yellow to-brand-gold hover:shadow-[0_0_20px_rgba(218,158,8,0.4)] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                    id="contact-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-gray-950" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="py-12 text-center flex flex-col items-center justify-center">
                  <div className="h-16 w-16 bg-brand-gold/10 rounded-full flex items-center justify-center border border-brand-gold/30 mb-6 animate-bounce">
                    <CheckCircle2 className="h-10 w-10 text-brand-gold" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-black text-white mb-2">
                    Inquiry Received!
                  </h3>
                  <p className="text-brand-yellow font-semibold text-xs uppercase tracking-widest font-mono mb-4">
                    Same service, only cheaper
                  </p>
                  <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
                    Thanks for contacting CJB Skip Hire, <span className="text-white font-semibold">{formData.name}</span>. We have printed your query about <span className="text-white font-semibold">"{formData.subject}"</span> to our log. We will call or email you shortly.
                  </p>
                  <button
                    onClick={handleReset}
                    className="py-2.5 px-6 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 font-semibold hover:text-white transition-colors text-xs uppercase tracking-wider"
                    id="contact-reset-btn"
                  >
                    Send another message
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Maps Location Area Segment */}
        <div className="mt-16 rounded-2xl border border-gray-800 bg-[#0e1322] overflow-hidden p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="text-base font-display font-black text-white uppercase tracking-wider flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-gold" /> Service Area Region
              </h4>
              <p className="text-xs text-gray-400 font-sans">
                Operating local delivery routes out of Antrim, covering the following Northern Ireland districts daily:
              </p>
            </div>
            <div className="text-[11px] font-mono text-brand-yellow font-bold uppercase tracking-widest bg-brand-gold/10 px-3 py-1 rounded border border-brand-gold/20">
              📍 PROMPT CO. ANTRIM COVERAGE
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            {COVERED_AREAS.slice(0, 11).map((area) => (
              <div key={area} className="p-3 rounded-lg bg-gray-950/60 border border-gray-900 flex items-center gap-2 text-gray-300">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                <span className="font-semibold font-display tracking-wide">{area}</span>
              </div>
            ))}
            <div className="p-3 rounded-lg bg-brand-gold/5 border border-brand-gold/10 flex items-center justify-center text-center text-brand-yellow font-bold font-display">
              & Surrounding Areas!
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
