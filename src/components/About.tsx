import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, ShieldCheck, Truck, Clock } from "lucide-react";
import { HIGHLIGHTS, COVERED_AREAS } from "../data";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#0b0f19] relative overflow-hidden">
      {/* Decorative background flare */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-yellow/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-brand-gold uppercase tracking-widest block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
                Antrim's Cheapest <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-brand-gold">
                  Reliable Skip Hire Company
                </span>
              </h2>
            </div>

            <p className="text-gray-300 font-sans leading-relaxed text-sm sm:text-base">
              At <strong className="text-white">CJB Skip Hire</strong>, we believe waste management shouldn't break the bank. We operate with a simple, customer-first philosophy: offering the <strong className="text-brand-yellow">exact same robust, high-quality skips and prompt delivery</strong> as other companies, but keeping our operations lean so we can pass the savings directly to you.
            </p>
            
            <p className="text-gray-300 font-sans leading-relaxed text-sm sm:text-base">
              Whether you are a homeowner tackling a garden clear-out, a builder doing a property remodel, or a commercial developer managing waste on a large construction site, we have the ideal skip size and capacity for your project.
            </p>

            {/* List of Highlights */}
            <div className="space-y-3 pt-4">
              <h4 className="text-sm font-display font-black text-white uppercase tracking-wider">
                Why customers choose CJB:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HIGHLIGHTS.slice(0, 6).map((highlight, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-xs text-gray-300 font-medium font-sans leading-tight">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visual Stats Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl border border-gray-800 bg-[#0f1422] space-y-6 relative overflow-hidden shadow-xl">
              {/* Gold gradient strip on left */}
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-brand-yellow to-brand-gold" />

              <h3 className="text-lg font-display font-black text-white uppercase tracking-wider">
                Quick Facts & Service Info
              </h3>

              {/* Service Cards Grid */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-black text-white uppercase tracking-wide">
                      7 Days A Week
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Always open to deliver, collect, and answer phone inquiries. We work around your schedule.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-black text-white uppercase tracking-wide">
                      Same-Day Delivery
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Need a skip in a hurry? Order in the morning, and we will aim to have it on your driveway today.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-black text-white uppercase tracking-wide">
                      100% Eco-Compliant
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      Registered waste carrier. Your waste is sorted responsibly and recycled to maximize landfill diversion.
                    </p>
                  </div>
                </div>
              </div>

              {/* Service Area Quick Badge */}
              <div className="p-4 rounded-xl bg-gray-950/60 border border-gray-900">
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  Active Coverage Areas
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {COVERED_AREAS.slice(0, 3).map((area) => (
                    <span key={area} className="text-[11px] font-mono bg-gray-900 border border-gray-800 text-brand-yellow font-bold px-2 py-0.5 rounded">
                      {area}
                    </span>
                  ))}
                  <span className="text-[11px] font-mono text-gray-400 self-center">
                    & surrounding regions
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
