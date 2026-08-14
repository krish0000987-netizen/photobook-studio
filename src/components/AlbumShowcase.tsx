import React, { useState } from 'react';
import { Layers, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Box, BookOpen, Eye } from 'lucide-react';
import { ALBUM_PARTS_SHOWCASE } from '../data';

interface AlbumShowcaseProps {
  onOpenQuote: () => void;
}

export const AlbumShowcase: React.FC<AlbumShowcaseProps> = ({ onOpenQuote }) => {
  const [activeTab, setActiveTab] = useState(0);
  const currentFeature = ALBUM_PARTS_SHOWCASE[activeTab];

  return (
    <section id="showcase" className="py-24 sm:py-32 bg-[#121212] text-[#FAF7F0] relative overflow-hidden bg-dark-grain border-y border-[#262626]">
      {/* Background Decorative Gold Accent */}
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-[#B89B5E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4BC88] mb-3">
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
            <span>Anatomy of Craftsmanship</span>
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F0] tracking-tight leading-tight">
            Beautiful Outside. <br />
            <span className="italic font-light text-[#E6D7B7]">Extraordinary Inside</span>.
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#BDB2A0] max-w-2xl mx-auto font-light leading-relaxed">
            Every layer of a Sunrise photobook is engineered for tactile luxury and decades of resilience. Explore the craft behind our production.
          </p>
        </div>

        {/* Interactive Feature Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
          {ALBUM_PARTS_SHOWCASE.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(idx)}
              className={`p-4 rounded-sm border transition-all text-left flex flex-col justify-between cursor-pointer ${
                activeTab === idx
                  ? 'bg-[#222222] border-[#B89B5E] shadow-lg text-[#FAF7F0]'
                  : 'bg-[#181818] border-[#2A2A2A] text-[#888888] hover:text-[#CCCCCC] hover:border-[#3A3A3A]'
              }`}
            >
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#D4BC88] mb-1">
                Phase 0{idx + 1}
              </span>
              <span className={`text-xs sm:text-sm font-serif font-semibold tracking-wide line-clamp-1 ${
                activeTab === idx ? 'text-[#FAF7F0]' : ''
              }`}>
                {item.title}
              </span>
            </button>
          ))}
        </div>

        {/* Feature Inspector Stage */}
        <div className="bg-[#181818] border border-[#2B2B2B] rounded-sm p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: High-Res Feature Image with Visual Callouts */}
            <div className="lg:col-span-7 relative">
              <div className="relative overflow-hidden rounded-sm border-2 border-[#2E2E2E] shadow-xl group">
                <img
                  src={currentFeature.image}
                  alt={currentFeature.title}
                  className="w-full h-[320px] sm:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
                  key={currentFeature.id}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <div className="px-3 py-1 bg-[#141414]/90 backdrop-blur-md rounded-xs border border-[#B89B5E]/30 text-[11px] text-[#D4BC88] font-mono uppercase">
                    {currentFeature.tag}
                  </div>
                  <span className="text-xs text-[#A89C86] font-light">Precision Tested</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Explanation & Specs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-block text-[11px] tracking-[0.2em] uppercase font-mono text-[#D4BC88] bg-[#222222] px-3 py-1 rounded-xs border border-[#333333]">
                {currentFeature.subtitle}
              </div>

              <h3 className="font-serif text-2xl sm:text-4xl text-[#FAF7F0] font-normal leading-snug">
                {currentFeature.title}
              </h3>

              <p className="text-sm text-[#BDB2A0] leading-relaxed font-light">
                {currentFeature.description}
              </p>

              {/* Spec points */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-semibold text-[#D4BC88] uppercase tracking-wider">
                  Material & Craft Details:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentFeature.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 p-2.5 rounded-xs bg-[#121212] border border-[#262626] text-xs text-[#E2D9C5]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4BC88] shrink-0" />
                      <span className="truncate">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={onOpenQuote}
                  className="px-6 py-3 text-xs font-semibold tracking-widest uppercase text-[#141414] bg-gradient-to-r from-[#D4BC88] to-[#B89B5E] hover:brightness-110 rounded-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Build Custom Album</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
