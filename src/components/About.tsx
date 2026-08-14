import React from 'react';
import { MapPin, Award, CheckCircle2, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F8F5EE] text-[#171717] relative bg-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Workshop Image Grid */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              <div className="overflow-hidden rounded-sm border-4 border-white shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=85"
                  alt="Sunrise Photobook Production Workshop"
                  className="w-full h-[400px] sm:h-[480px] object-cover"
                />
              </div>

              {/* Floating Workshop Badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-[#141414] text-[#FAF7F0] p-5 rounded-sm shadow-xl border border-[#B89B5E]/30 max-w-xs">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#D4BC88] block mb-1">
                  Jaipur Production Lab
                </span>
                <p className="font-serif text-base text-[#FAF7F0] font-medium">
                  Plot No. 11-12 A, Nandpuri Main Rd, Sodala
                </p>
                <div className="flex items-center gap-2 mt-3 text-xs text-[#E6D7B7]">
                  <Clock className="w-3.5 h-3.5 text-[#D4BC88]" />
                  <span>Mon – Sat: 10:00 AM – 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#9C7E41]">
              <span className="w-8 h-[1px] bg-[#9C7E41]" />
              <span>About Sunrise Photobook</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#141414] tracking-tight leading-tight">
              Preserving Stories, <br />
              <span className="italic font-light text-[#9C7E41]">One Page At A Time</span>.
            </h2>

            <p className="text-base text-[#444444] leading-relaxed">
              Sunrise Photobook Production is a premier Jaipur-based photo lab specializing in handcrafted photobooks, royal wedding albums, and fine-art photographic printing. Founded with a deep passion for the tangible beauty of printed art, our Sodala workshop serves discerning families, luxury couples, and commercial photographers across Rajasthan and India.
            </p>

            <p className="text-sm text-[#555555] leading-relaxed">
              We combine centuries-old bookbinding techniques with modern digital color management. Each sheet is individually printed on wide-gamut photo engines, bonded to rigid archival cores, and bound seamlessly so your photographs open 180° flat with zero distortion.
            </p>

            {/* Value Checkpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E6DDCF]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#9C7E41] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#141414]">Jaipur, Rajasthan Lab</h4>
                  <p className="text-xs text-[#666666]">Physical studio for sample consultations.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#9C7E41] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#141414]">100+ Year Archival Life</h4>
                  <p className="text-xs text-[#666666]">Acid-free museum substrates & UV shields.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#9C7E41] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#141414]">Custom Album Solutions</h4>
                  <p className="text-xs text-[#666666]">Bespoke leather, velvet & acrylic casings.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#9C7E41] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#141414]">B2B Photographer Support</h4>
                  <p className="text-xs text-[#666666]">Priority turnaround & white-label dropship.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
