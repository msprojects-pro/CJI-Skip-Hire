import React from "react";
import { Check, Info, Sparkles, Box, Compass } from "lucide-react";
import { SKIP_SIZES } from "../data";

interface SkipSizesProps {
  onSelectSize: (sizeId: string) => void;
}

export default function SkipSizes({ onSelectSize }: SkipSizesProps) {
  return (
    <section id="skips" className="py-20 md:py-28 bg-[#0b0f19] relative overflow-hidden">
      {/* Background visual elements */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold text-brand-gold uppercase tracking-widest block">
            Product Range
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
            Available Skip Sizes <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-yellow-300 to-brand-gold">
              To Suit Any Project
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            From tight residential driveways to active commercial building developments. Explore our sizes and specifications to choose the perfect container.
          </p>
        </div>

        {/* Skip Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 items-stretch">
          {SKIP_SIZES.map((skip) => (
            <div
              key={skip.id}
              className={`group relative rounded-2xl bg-[#0e1322] border transition-all duration-300 flex flex-col overflow-hidden shadow-xl hover:-translate-y-1 ${
                skip.bestValue
                  ? "border-brand-gold/50 shadow-[0_4px_30px_rgba(218,158,8,0.15)] bg-[#111728]"
                  : "border-gray-800/80 hover:border-gray-700 hover:shadow-2xl"
              }`}
              id={`skip-card-${skip.id}`}
            >
              {/* "Best Value" visual badge */}
              {skip.bestValue && (
                <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold text-gray-950 text-[10px] font-mono font-bold uppercase tracking-wider shadow-md animate-pulse">
                  <Sparkles className="h-3 w-3" />
                  Most Popular / Best Value
                </div>
              )}

              {/* Product Photo Container */}
              <div className="relative h-56 sm:h-64 overflow-hidden bg-gray-950">
                <img
                  src={skip.image}
                  alt={skip.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Yellow overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent" />
                
                {/* Specs quick pill */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  <span className="text-[10px] font-mono font-bold bg-[#0b0f19]/90 border border-gray-800 text-brand-yellow px-2.5 py-1 rounded">
                    📊 Capacity: {skip.equivalent}
                  </span>
                </div>
              </div>

              {/* Card Body content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight">
                      {skip.name}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-400 font-mono">
                      <Box className="h-3.5 w-3.5 text-brand-gold" />
                      <span>Dimensions: {skip.dimensions}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                    {skip.description}
                  </p>

                  <hr className="border-gray-900" />

                  {/* Technical Breakdown */}
                  <div className="space-y-3.5 text-xs">
                    {/* Suitable For */}
                    <div>
                      <h4 className="font-display font-black text-white uppercase tracking-wider mb-2 text-[11px] text-brand-yellow flex items-center gap-1">
                        <Compass className="h-3.5 w-3.5" /> Ideal For:
                      </h4>
                      <ul className="grid grid-cols-1 gap-1.5">
                        {skip.suitableFor.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-300 font-medium font-sans">
                            <span className="text-brand-gold mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="font-display font-black text-white uppercase tracking-wider mb-2 text-[11px] text-brand-yellow flex items-center gap-1">
                        <Info className="h-3.5 w-3.5" /> Key Features:
                      </h4>
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px] text-gray-400 font-mono font-semibold">
                        {skip.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card action button */}
                <div className="pt-4">
                  <button
                    onClick={() => onSelectSize(skip.id)}
                    className={`w-full py-3 rounded-xl font-display font-black uppercase text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      skip.bestValue
                        ? "bg-gradient-to-r from-brand-yellow to-brand-gold text-gray-950 hover:shadow-[0_0_20px_rgba(218,158,8,0.4)]"
                        : "bg-gray-900 border border-gray-800 text-gray-300 hover:text-white hover:border-brand-gold/50 hover:bg-gray-800/50"
                    }`}
                    id={`skip-select-btn-${skip.id}`}
                  >
                    Request {skip.name}
                  </button>
                  <p className="text-center text-[10px] text-gray-500 font-mono mt-2 uppercase tracking-widest">
                    Estimate volume: {skip.capacity}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Warning Alert */}
        <div className="mt-12 p-4 rounded-xl border border-blue-500/10 bg-blue-500/5 flex items-start gap-3 max-w-3xl mx-auto">
          <Info className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="text-xs text-gray-400 font-sans leading-relaxed">
            <strong className="text-blue-300">Permit Information:</strong> If your skip needs to be placed on a public road or street rather than a private driveway, a council permit is required. Let us know when requesting a quote, and we will handle all the permit paperwork for you!
          </div>
        </div>

      </div>
    </section>
  );
}
