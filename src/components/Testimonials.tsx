import React from "react";
import { Star, MessageSquare, ShieldCheck, Heart } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#0b0f19] relative overflow-hidden">
      {/* Decorative top border line */}
      <div className="absolute top-0 left-1/3 right-1/3 h-[1px] bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent" />
      
      {/* Background flare */}
      <div className="absolute bottom-1/4 left-10 w-72 h-72 bg-brand-gold/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold text-brand-gold uppercase tracking-widest block">
            Customer Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
            What Our Clients Say <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-yellow-300 to-brand-gold">
              About CJB Skip Hire
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            We are proud to maintain a 5-star rating on Google and Facebook. Read feedback from households, landscaping designers, and local contractors across Northern Ireland.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="relative p-6 sm:p-8 rounded-2xl border border-gray-800/80 bg-[#0e1322] hover:bg-[#111627] hover:border-brand-gold/20 transition-all duration-300 shadow-lg flex flex-col justify-between"
              id={`review-card-${review.id}`}
            >
              {/* Star Rating & Quote Visual */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4.5 w-4.5 ${
                          i < review.rating ? "text-brand-gold fill-brand-gold" : "text-gray-700"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase font-semibold">
                    Verified Customer
                  </span>
                </div>

                {/* Testimonial Message */}
                <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>

              {/* Author & Context Block */}
              <div className="mt-6 pt-5 border-t border-gray-900/50 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-black text-white uppercase text-xs sm:text-sm tracking-wide">
                    {review.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5">
                    📍 {review.location}, Northern Ireland
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-brand-gold/10 text-brand-yellow border border-brand-gold/20">
                    {review.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badging Block */}
        <div className="mt-16 text-center max-w-xl mx-auto p-6 rounded-2xl bg-[#0f1422]/60 border border-gray-900/60 space-y-4">
          <div className="inline-flex h-10 w-10 bg-brand-gold/10 text-brand-gold rounded-full items-center justify-center border border-brand-gold/20 mb-2">
            <Heart className="h-5 w-5 fill-brand-gold/15" />
          </div>
          <h4 className="text-sm font-display font-black text-white uppercase tracking-wider">
            Ready to experience cheaper, stress-free skip hire?
          </h4>
          <p className="text-xs text-gray-400">
            See for yourself why our customers consistently leave us 5-star ratings. We guarantee the cheapest rates in Antrim & Belfast without sacrificing quality of service.
          </p>
        </div>

      </div>
    </section>
  );
}
