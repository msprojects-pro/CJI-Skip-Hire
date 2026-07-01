import React from "react";
import { Phone, Mail, MessageSquare, ShieldCheck, Clock, MapPin } from "lucide-react";
import { CONTACT_INFO, IMAGES } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Skip Sizes", href: "#skips" },
    { name: "Gallery", href: "#gallery" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <footer className="bg-[#080b13] text-white border-t border-gray-900 pt-16 pb-8 relative overflow-hidden">
      {/* Absolute background accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-yellow to-brand-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-gray-900">
          
          {/* Logo & Branding column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full border border-brand-yellow/50 bg-gradient-to-br from-gray-950 to-gray-900 flex items-center justify-center shrink-0">
                <span className="text-xs font-display font-black text-brand-yellow tracking-tighter">
                  CJB
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-display font-black text-white uppercase tracking-tight leading-none">
                  CJB <span className="text-brand-gold">SKIP HIRE</span>
                </span>
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                  Antrim & Belfast
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              Offering local households and building contractors the exact same robust skip containers and prompt delivery services as other agencies — only significantly cheaper.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-gray-950 border border-gray-900 text-[11px] font-mono text-gray-500">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-gold" />
                <span>ROC UT 9410 • WASTE LICENSED</span>
              </div>
            </div>
          </div>

          {/* Quick Sitemap Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-yellow transition-colors font-sans font-medium flex items-center gap-1"
                  >
                    <span className="text-brand-gold text-[10px]">&rsaquo;</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact coordinates column */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
              Direct Contact Details
            </h4>
            
            <div className="space-y-2.5 text-xs">
              {/* Phone */}
              <a
                href={CONTACT_INFO.phoneLink}
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <Phone className="h-4 w-4 text-brand-gold shrink-0" />
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase">Booking Phone calls</p>
                  <p className="font-display font-black text-white group-hover:text-brand-yellow transition-colors mt-0.5">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <MessageSquare className="h-4 w-4 text-emerald-400 shrink-0 fill-emerald-400/10" />
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase">WhatsApp Messenger</p>
                  <p className="font-display font-black text-white group-hover:text-emerald-400 transition-colors mt-0.5">
                    {CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href={CONTACT_INFO.emailLink}
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <Mail className="h-4 w-4 text-brand-gold shrink-0" />
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase">General Inquiries</p>
                  <p className="font-mono text-white group-hover:text-brand-yellow transition-colors mt-0.5 break-all">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              {/* Opening Hours */}
              <div className="flex items-center gap-3 text-gray-400">
                <Clock className="h-4 w-4 text-brand-gold shrink-0" />
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase">Office Hours</p>
                  <p className="font-sans font-semibold text-white mt-0.5">
                    {CONTACT_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-gray-500">
          <div className="text-center sm:text-left space-y-1">
            <p>&copy; {currentYear} CJB Skip Hire Ltd. All rights reserved.</p>
            <p className="text-gray-600">Registered Waste Carrier & Waste Management Services, Northern Ireland.</p>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600">
            <span>Antrim & Belfast's Cheapest Skip Specialist</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
