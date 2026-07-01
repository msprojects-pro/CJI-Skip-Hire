import React, { useState } from "react";
import { Eye, X, ChevronLeft, ChevronRight, Focus } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<"all" | "skips" | "vehicles" | "clearance">("all");
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);

  const filters = [
    { label: "📸 All Photos", value: "all" },
    { label: "🗑️ Skips", value: "skips" },
    { label: "🚛 Fleet & Lorries", value: "vehicles" },
    { label: "🏡 Clearances", value: "clearance" },
  ];

  const filteredItems = activeFilter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx === null) return;
    const currentItem = filteredItems[selectedImageIdx];
    const originalIdxInFullList = GALLERY_ITEMS.findIndex(item => item.id === currentItem.id);
    
    // Find previous item in filtered list
    const prevIdx = (selectedImageIdx - 1 + filteredItems.length) % filteredItems.length;
    setSelectedImageIdx(prevIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIdx === null) return;
    const nextIdx = (selectedImageIdx + 1) % filteredItems.length;
    setSelectedImageIdx(nextIdx);
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#0a0d16] relative overflow-hidden">
      {/* Dynamic top gradient spacer */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono font-bold text-brand-gold uppercase tracking-widest block">
            Work Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase">
            CJB Skip Hire <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-yellow-300 to-brand-gold">
              Gallery & Action Shots
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-400 font-sans max-w-2xl mx-auto leading-relaxed">
            Take a look at our heavy-duty skips, hydraulic lorries, and professional waste management operations on various residential and commercial sites.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setActiveFilter(filter.value as any);
                setSelectedImageIdx(null);
              }}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-display font-semibold transition-all duration-200 cursor-pointer ${
                activeFilter === filter.value
                  ? "bg-gradient-to-r from-brand-yellow to-brand-gold text-gray-950 font-bold shadow-md"
                  : "bg-[#0f1422] text-gray-400 hover:text-white border border-gray-800 hover:border-gray-700"
              }`}
              id={`filter-btn-${filter.value}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Photos Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setSelectedImageIdx(index)}
              className="group relative aspect-4/3 rounded-2xl overflow-hidden border border-gray-800/60 bg-gray-950 cursor-pointer shadow-lg hover:shadow-2xl hover:border-brand-yellow/30 transition-all duration-300"
              id={`gallery-item-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Cover overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5" />

              {/* Hover Badge (top right) */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-10px] group-hover:translate-y-0">
                <span className="px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-wider rounded bg-brand-gold text-gray-950">
                  {item.category}
                </span>
              </div>

              {/* Hover title info (bottom) */}
              <div className="absolute inset-x-0 bottom-0 p-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[10px] group-hover:translate-y-0 flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-white text-xs sm:text-sm font-display font-black leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[10px] font-mono text-brand-yellow uppercase tracking-widest">
                    CJB SKIP HIRE NI
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-brand-gold text-gray-950 flex items-center justify-center shrink-0 shadow-md">
                  <Eye className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic lightbox Modal */}
        {selectedImageIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-6">
            
            {/* Close trigger clicking background */}
            <div className="absolute inset-0 cursor-default" onClick={() => setSelectedImageIdx(null)} />

            {/* Lightbox Header Close */}
            <button
              onClick={() => setSelectedImageIdx(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-gray-900 border border-gray-800 text-white hover:bg-gray-800 transition-colors cursor-pointer"
              aria-label="Close Lightbox"
              id="lightbox-close-btn"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Navigation Left */}
            <button
              onClick={handlePrev}
              className="absolute left-4 z-10 p-3 rounded-full bg-gray-900 border border-gray-800 text-white hover:bg-gray-800 hover:text-brand-yellow transition-colors cursor-pointer"
              aria-label="Previous image"
              id="lightbox-prev-btn"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Photo Container */}
            <div className="relative max-w-4xl max-h-[80vh] z-10 flex flex-col items-center">
              <img
                src={filteredItems[selectedImageIdx].image}
                alt={filteredItems[selectedImageIdx].title}
                className="max-w-full max-h-[72vh] object-contain rounded-lg border border-gray-800 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="text-center mt-4 px-4 space-y-1">
                <p className="text-white text-sm sm:text-base font-display font-bold">
                  {filteredItems[selectedImageIdx].title}
                </p>
                <p className="text-[10px] font-mono text-brand-gold uppercase tracking-widest">
                  Category: {filteredItems[selectedImageIdx].category} • Photo {selectedImageIdx + 1} of {filteredItems.length}
                </p>
              </div>
            </div>

            {/* Navigation Right */}
            <button
              onClick={handleNext}
              className="absolute right-4 z-10 p-3 rounded-full bg-gray-900 border border-gray-800 text-white hover:bg-gray-800 hover:text-brand-yellow transition-colors cursor-pointer"
              aria-label="Next image"
              id="lightbox-next-btn"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
