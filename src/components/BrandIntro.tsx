import React from 'react';
import { ArrowRight, CheckCircle2, BookOpen, Layers, Sparkles, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface BrandIntroProps {
  onOpenQuote: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onOpenQuote }) => {
  return (
    <section className="py-24 sm:py-32 bg-[#F8F5EE] text-[#171717] relative overflow-hidden bg-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#9C7E41]">
              <span className="w-8 h-[1px] bg-[#9C7E41]" />
              <span>The Sunrise Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414] leading-[1.15] tracking-tight">
              We Turn Moments Into <br />
              <span className="italic font-light text-[#9C7E41]">Heirlooms</span>.
            </h2>

            <p className="font-serif text-xl sm:text-2xl text-[#242424] leading-relaxed italic border-l-2 border-[#B89B5E] pl-5 my-6">
              “At Sunrise Photobook Production, we believe photographs should not simply live on a phone or disappear into a digital folder. They deserve to become something tangible, beautiful and timeless.”
            </p>

            <p className="text-base text-[#4A4A4A] leading-relaxed font-normal">
              Based in the historic cultural capital of Jaipur, our production lab brings together traditional bookbinding craft and state-of-the-art European fine-art print engines. From high-energy royal Indian weddings to intimate pre-wedding journeys, we craft archival photobooks designed to be opened, felt, and passed down across generations.
            </p>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#FFFFFF] border border-[#E8E0D2] shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#B89B5E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#141414] uppercase tracking-wider">Premium Photobook Production</h4>
                  <p className="text-xs text-[#666666] mt-0.5">Flushmount 180° seamless layflat construction.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#FFFFFF] border border-[#E8E0D2] shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#B89B5E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#141414] uppercase tracking-wider">Professional Photo Printing</h4>
                  <p className="text-xs text-[#666666] mt-0.5">12-color ultra HD wide gamut pigment system.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#FFFFFF] border border-[#E8E0D2] shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#B89B5E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#141414] uppercase tracking-wider">High-Quality Finishing</h4>
                  <p className="text-xs text-[#666666] mt-0.5">Italian leather, velvet & diamond acrylic covers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-sm bg-[#FFFFFF] border border-[#E8E0D2] shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#B89B5E] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#141414] uppercase tracking-wider">Attention To Detail</h4>
                  <p className="text-xs text-[#666666] mt-0.5">Hand-gilded edges and precision debossing.</p>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FAF7F0] uppercase bg-[#141414] hover:bg-[#252525] rounded-sm transition-all shadow-md group cursor-pointer"
              >
                <span>Consult Our Bookmakers</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2 text-[#D4BC88] group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#location"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#141414] hover:text-[#9C7E41] tracking-wider uppercase underline underline-offset-4 decoration-[#B89B5E]/50"
              >
                <MapPin className="w-3.5 h-3.5 text-[#9C7E41]" />
                <span>Visit Our Sodala Lab</span>
              </a>
            </div>
          </div>

          {/* Right Column: Asymmetric Luxury Image Layout (1 Large + 2 Overlapping) */}
          <div className="lg:col-span-6 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Large Image */}
              <div className="relative z-10 overflow-hidden rounded-sm shadow-2xl border-4 border-[#FFFFFF]">
                <img
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=85"
                  alt="Sunrise Photobook Handcrafted Luxury Album"
                  className="w-full h-[380px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#141414]/90 via-[#141414]/40 to-transparent text-white">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#D4BC88] font-mono">Master Edition</span>
                  <p className="font-serif text-lg text-[#FAF7F0]">Seamless Layflat Wedding Spread</p>
                </div>
              </div>

              {/* Overlapping Detail 1: Top Right */}
              <div className="absolute -top-6 -right-4 sm:-right-8 z-20 w-44 sm:w-56 overflow-hidden rounded-sm shadow-xl border-4 border-[#FFFFFF] hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80"
                  alt="Detailed Leather and Paper Crafting"
                  className="w-full h-36 object-cover"
                  loading="lazy"
                />
                <div className="bg-[#1C1C1C] p-2 text-center text-[10px] tracking-wider text-[#D4BC88] uppercase font-serif">
                  Tuscan Leather Spine
                </div>
              </div>

              {/* Overlapping Detail 2: Bottom Left Badge Card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 z-20 w-52 sm:w-64 bg-[#141414] text-[#FAF7F0] p-4 rounded-sm shadow-2xl border border-[#B89B5E]/30">
                <div className="flex items-center gap-2 mb-1.5 text-[#D4BC88]">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold">Jaipur Production Lab</span>
                </div>
                <p className="text-xs text-[#E2D9C5] font-light">
                  Serving top wedding photographers & couples with bespoke album finishing.
                </p>
                <div className="mt-2 pt-2 border-t border-[#2C2C2C] flex items-center justify-between text-[11px]">
                  <span className="text-[#999999]">Average Turnaround</span>
                  <span className="text-[#D4BC88] font-semibold">4–7 Days</span>
                </div>
              </div>

              {/* Subtle Decorative Background Frame Accent */}
              <div className="absolute -inset-4 border border-[#B89B5E]/20 rounded-sm -z-10 transform translate-x-3 translate-y-3 pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
