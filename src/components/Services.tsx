import React from "react";
import * as Icons from "lucide-react";
import { SERVICES } from "../data";

// Helper component to resolve Lucide icons dynamically
function ServiceIcon({ name, className }: { name: string; className: string }) {
  // Safe lookup for icon components
  const IconComp = (Icons as any)[name];
  if (!IconComp) {
    return <Icons.HelpCircle className={className} />;
  }
  return <IconComp className={className} />;
}

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-[#0a0d16] relative overflow-hidden">
      {/* Decorative top border line with accent gradient */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-brand-yellow/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold text-brand-gold uppercase tracking-widest block">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
            Complete Waste & Skip <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-yellow-300 to-brand-gold">
              Management Services
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            Professional solutions for both local residents clearing out garden hedges, and building companies clearing out active construction sites. Fast delivery, competitive rates, and responsive service.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="group relative p-6 md:p-8 rounded-2xl border border-gray-800/80 bg-[#0e1220] hover:bg-[#111627] hover:border-brand-gold/30 transition-all duration-300 shadow-md hover:shadow-xl flex flex-col justify-between"
              id={`service-card-${service.id}`}
            >
              {/* Corner accent glow on hover */}
              <div className="absolute -top-10 -right-10 h-24 w-24 bg-brand-gold/5 rounded-full blur-xl group-hover:bg-brand-gold/15 transition-all duration-300" />
              
              <div className="space-y-4 relative z-10">
                {/* Icon block */}
                <div className="h-12 w-12 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold group-hover:bg-gradient-to-br group-hover:from-brand-yellow group-hover:to-brand-gold group-hover:text-gray-950 transition-all duration-300">
                  <ServiceIcon name={service.iconName} className="h-6 w-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg md:text-xl font-display font-black text-white uppercase group-hover:text-brand-yellow transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Bullet style footer on each service card to increase richness */}
              <div className="mt-6 pt-4 border-t border-gray-900/50 flex items-center justify-between text-xs font-mono text-gray-500 relative z-10">
                <span>SERVICE: ACTIVE</span>
                <span className="text-brand-gold group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl border border-brand-gold/10 bg-[#0f1422]/60 backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-sm font-display font-black text-white uppercase tracking-wider">
              Need immediate rubbish removal or same-day delivery?
            </h4>
            <p className="text-xs text-gray-400">
              Speak directly to our booking office. No automatic response trees — real drivers answering calls.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="tel:+442890760760"
              className="px-5 py-2.5 rounded-lg font-mono font-bold text-xs bg-brand-gold text-gray-950 hover:bg-brand-yellow transition-all flex items-center gap-2"
            >
              <Icons.Phone className="h-3.5 w-3.5" />
              +44 28 9076 0760
            </a>
            <a
              href="https://wa.me/44774747471515"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg font-mono font-bold text-xs bg-emerald-500 text-white hover:bg-emerald-400 transition-all flex items-center gap-2"
            >
              <Icons.MessageSquare className="h-3.5 w-3.5 fill-white" />
              WhatsApp Office
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
