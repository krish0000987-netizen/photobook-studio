import React from 'react';
import { Star, ShieldCheck, ExternalLink, MapPin, CheckCircle2 } from 'lucide-react';
import { GOOGLE_REVIEWS_DATA, BUSINESS_INFO } from '../data';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#171717] text-[#FAF7F0] relative overflow-hidden bg-dark-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4BC88] mb-2">
              <span className="w-8 h-[1px] bg-[#D4BC88]" />
              <span>Client & Photographer Trust</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F0] tracking-tight">
              Rated 4.5 ★ <br />
              <span className="italic font-light text-[#E6D7B7]">On Google Reviews</span>.
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-[#222222] p-4 rounded-sm border border-[#333333]">
            <div className="text-center pr-4 border-r border-[#333333]">
              <span className="font-serif text-3xl font-bold text-[#FAF7F0]">{BUSINESS_INFO.rating}</span>
              <div className="flex text-[#D4BC88] justify-center mt-0.5">
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                <Star className="w-3.5 h-3.5 fill-[#D4BC88]/60" />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#FAF7F0]">32 Google Reviews</p>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-[#D4BC88] hover:text-white flex items-center gap-1 mt-0.5"
              >
                <span>Read on Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GOOGLE_REVIEWS_DATA.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-sm bg-[#1E1E1E] border border-[#2F2F2F] hover:border-[#B89B5E]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-[#D4BC88]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4BC88]" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#B89B5E] bg-[#141414] px-2 py-0.5 rounded-xs border border-[#2B2B2B]">
                    {rev.date}
                  </span>
                </div>

                <p className="text-sm text-[#C9BFB0] leading-relaxed italic mb-6">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#292929]">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-semibold text-[#FAF7F0] font-serif">
                      {rev.author}
                    </h4>
                    <p className="text-[11px] text-[#888888]">
                      {rev.role} • {rev.city}
                    </p>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#D4BC88] shrink-0" />
                </div>
                <div className="mt-2 text-[10px] text-[#A89C86] font-mono">
                  Project: {rev.projectType}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Maps link CTA */}
        <div className="mt-12 text-center">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#D4BC88] hover:text-white uppercase"
          >
            <span>View All 32 Reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
