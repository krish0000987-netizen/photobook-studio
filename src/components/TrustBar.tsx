import React from 'react';
import { Star, ShieldCheck, Sparkles, MapPin, Award } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const TrustBar: React.FC = () => {
  return (
    <section id="trust-strip" className="relative z-20 bg-[#171717] border-y border-[#2E2E2E] py-8 text-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-[#2E2E2E]">
          
          {/* Item 1: Google Reviews */}
          <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:px-4 first:pt-0 first:px-0">
            <div className="w-11 h-11 rounded-sm bg-[#B89B5E]/10 border border-[#B89B5E]/30 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 text-[#D4BC88] fill-[#D4BC88]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-xl font-bold text-[#FAF7F0]">{BUSINESS_INFO.rating}</span>
                <div className="flex text-[#D4BC88]">
                  <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4BC88]" />
                  <Star className="w-3.5 h-3.5 fill-[#D4BC88]/60" />
                </div>
              </div>
              <p className="text-xs text-[#A89C86] font-medium tracking-wide">
                {BUSINESS_INFO.reviewCount} Verified Google Reviews
              </p>
            </div>
          </div>

          {/* Item 2: Craftsmanship & History */}
          <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:px-4">
            <div className="w-11 h-11 rounded-sm bg-[#B89B5E]/10 border border-[#B89B5E]/30 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#D4BC88]" />
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#FAF7F0]">{BUSINESS_INFO.albumsDelivered}</p>
              <p className="text-xs text-[#A89C86] font-medium tracking-wide">
                Luxury Albums Handcrafted
              </p>
            </div>
          </div>

          {/* Item 3: B2B Photographers & Labs */}
          <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:px-4">
            <div className="w-11 h-11 rounded-sm bg-[#B89B5E]/10 border border-[#B89B5E]/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#D4BC88]" />
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#FAF7F0]">{BUSINESS_INFO.photographerPartners}</p>
              <p className="text-xs text-[#A89C86] font-medium tracking-wide">
                Photographers & Studio Partners
              </p>
            </div>
          </div>

          {/* Item 4: Jaipur Lab */}
          <div className="flex items-center gap-3.5 pt-4 md:pt-0 md:px-4">
            <div className="w-11 h-11 rounded-sm bg-[#B89B5E]/10 border border-[#B89B5E]/30 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#D4BC88]" />
            </div>
            <div>
              <p className="font-serif text-xl font-bold text-[#FAF7F0]">Sodala, Jaipur</p>
              <p className="text-xs text-[#A89C86] font-medium tracking-wide">
                Dedicated Photo Lab & Studio
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
