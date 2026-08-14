import React, { useState } from 'react';
import { ArrowRight, Maximize2, X, ChevronLeft, ChevronRight, Sparkles, MapPin, Layers, MessageSquare } from 'lucide-react';
import { PORTFOLIO_ITEMS, BUSINESS_INFO } from '../data';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  onOpenQuote: (albumStyle?: string) => void;
}

type CategoryType = 'All' | 'Wedding' | 'Pre-Wedding' | 'Family' | 'Fashion' | 'Travel' | 'Custom Albums';

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenQuote }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories: CategoryType[] = [
    'All',
    'Wedding',
    'Pre-Wedding',
    'Family',
    'Fashion',
    'Travel',
    'Custom Albums'
  ];

  const filteredItems = activeCategory === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const currentLightboxItem: PortfolioItem | null =
    activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  const handleNext = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#F8F5EE] text-[#171717] relative bg-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#9C7E41] mb-2">
              <span className="w-8 h-[1px] bg-[#9C7E41]" />
              <span>Selected Portfolio</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414] tracking-tight">
              Made To Be <br />
              <span className="italic font-light text-[#9C7E41]">Remembered</span>.
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-[#5A5A5A] max-w-md font-light leading-relaxed">
            Every album we manufacture in our Jaipur lab is customized down to the millimeter—from cover debossing to micro-calibrated layflat page spreads.
          </p>
        </div>

        {/* Category Tabs Filter */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-4 mb-10 border-b border-[#E6DDCF]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveLightboxIndex(null);
              }}
              className={`px-4 sm:px-5 py-2 text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap rounded-xs transition-all duration-300 font-medium cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#141414] text-[#FAF7F0] shadow-md'
                  : 'bg-transparent text-[#666666] hover:text-[#141414] hover:bg-[#EFE7D8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Luxury Masonry Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxIndex(index)}
              className="group relative cursor-pointer overflow-hidden rounded-sm bg-[#141414] shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-end"
              id={`portfolio-item-${item.id}`}
            >
              {/* Image Frame */}
              <div className={`relative w-full overflow-hidden ${
                item.aspect === 'portrait' ? 'h-[440px]' : item.aspect === 'square' ? 'h-[360px]' : 'h-[320px]'
              }`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 group-hover:brightness-105"
                  loading="lazy"
                />
                
                {/* Subtle dark vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Top Category Tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-2.5 py-1 text-[10px] tracking-widest uppercase font-semibold text-[#D4BC88] bg-[#141414]/90 backdrop-blur-md rounded-xs border border-[#B89B5E]/30">
                    {item.category}
                  </span>
                </div>

                {/* Quick Enlarge Icon */}
                <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#141414]/80 text-[#FAF7F0] group-hover:text-[#D4BC88] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md border border-[#333333]">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Content Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 text-[11px] text-[#D4BC88] mb-1 font-mono uppercase tracking-wider">
                    <span>{item.details.size}</span>
                    <span>•</span>
                    <span>{item.details.pageCount}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-[#FAF7F0] group-hover:text-[#D4BC88] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#C5BBAA] line-clamp-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.details.coverFinish}
                  </p>

                  <div className="mt-3 flex items-center text-xs font-semibold text-[#D4BC88] tracking-wider uppercase">
                    <span>View Album Details</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Gallery Footer Note */}
        <div className="mt-16 text-center">
          <p className="text-xs sm:text-sm text-[#777777] mb-4">
            Looking for a custom sizing, custom leather shade, or bespoke wooden box?
          </p>
          <button
            onClick={() => onOpenQuote("Custom Bespoke Album Production")}
            className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-semibold tracking-widest text-[#FAF7F0] uppercase bg-[#141414] hover:bg-[#2A2A2A] rounded-sm transition-all shadow-md cursor-pointer"
          >
            <span>Request Custom Album Catalog</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4BC88]" />
          </button>
        </div>

      </div>

      {/* Fullscreen Luxury Lightbox */}
      {currentLightboxItem && (
        <div className="fixed inset-0 z-50 bg-[#0E0E0E]/95 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 md:p-8 animate-fadeIn">
          
          {/* Close Lightbox */}
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-5 right-5 z-50 w-10 h-10 rounded-full bg-[#1F1F1F] text-[#FAF7F0] hover:text-[#D4BC88] flex items-center justify-center border border-[#333333] transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous Image Button */}
          <button
            onClick={handlePrev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-[#1A1A1A]/80 text-[#FAF7F0] hover:text-[#D4BC88] flex items-center justify-center border border-[#333333] transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Image Button */}
          <button
            onClick={handleNext}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-[#1A1A1A]/80 text-[#FAF7F0] hover:text-[#D4BC88] flex items-center justify-center border border-[#333333] transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Modal */}
          <div className="max-w-5xl w-full bg-[#171717] border border-[#B89B5E]/30 rounded-sm overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh]">
            
            {/* Left: High-Res Image View */}
            <div className="lg:w-3/5 bg-[#0A0A0A] flex items-center justify-center p-4 relative overflow-hidden">
              <img
                src={currentLightboxItem.image}
                alt={currentLightboxItem.title}
                className="max-h-[60vh] lg:max-h-[80vh] w-auto object-contain rounded-xs shadow-xl"
              />
              <div className="absolute bottom-3 left-4 text-[10px] text-[#888888] font-mono">
                {activeLightboxIndex! + 1} of {filteredItems.length}
              </div>
            </div>

            {/* Right: Detailed Specifications & Inquire */}
            <div className="lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#171717] text-[#FAF7F0] border-t lg:border-t-0 lg:border-l border-[#2E2E2E]">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 text-[10px] tracking-widest uppercase font-semibold text-[#D4BC88] bg-[#242424] rounded-xs border border-[#3A3A3A]">
                    {currentLightboxItem.category}
                  </span>
                  <span className="text-xs text-[#888888] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#B89B5E]" />
                    {currentLightboxItem.details.location}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF7F0] font-normal leading-snug">
                  {currentLightboxItem.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-[#BDB2A0] leading-relaxed">
                  {currentLightboxItem.description}
                </p>

                {/* Tech Specs */}
                <div className="mt-6 space-y-3 bg-[#111111] p-4 rounded-xs border border-[#262626] text-xs">
                  <div>
                    <span className="text-[#888888] block text-[10px] uppercase tracking-wider">Album Edition / Type</span>
                    <span className="text-[#FAF7F0] font-medium">{currentLightboxItem.details.albumType}</span>
                  </div>
                  <div>
                    <span className="text-[#888888] block text-[10px] uppercase tracking-wider">Dimensions & Spread Count</span>
                    <span className="text-[#D4BC88] font-medium">{currentLightboxItem.details.size} • {currentLightboxItem.details.pageCount}</span>
                  </div>
                  <div>
                    <span className="text-[#888888] block text-[10px] uppercase tracking-wider">Paper Stock</span>
                    <span className="text-[#FAF7F0] font-medium">{currentLightboxItem.details.paperType}</span>
                  </div>
                  <div>
                    <span className="text-[#888888] block text-[10px] uppercase tracking-wider">Cover Finish & Embellishment</span>
                    <span className="text-[#FAF7F0] font-medium">{currentLightboxItem.details.coverFinish}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-4 border-t border-[#262626] space-y-3">
                <button
                  onClick={() => {
                    const title = currentLightboxItem.title;
                    setActiveLightboxIndex(null);
                    onOpenQuote(`Inquiry regarding: ${title}`);
                  }}
                  className="w-full py-3.5 px-4 text-xs font-semibold tracking-widest uppercase text-[#141414] bg-gradient-to-r from-[#D4BC88] to-[#B89B5E] hover:brightness-110 rounded-xs transition-all shadow-md text-center cursor-pointer"
                >
                  Inquire For This Style
                </button>

                <a
                  href={`https://wa.me/919982629655?text=Hi%20Sunrise%20Photobook%2C%20I%20saw%20the%20album%20style%20"${encodeURIComponent(currentLightboxItem.title)}"%20on%20your%20website%20and%20would%20like%20to%20know%20the%20pricing.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 text-xs font-semibold tracking-wider text-[#FAF7F0] bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 rounded-xs transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Ask Pricing on WhatsApp</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
