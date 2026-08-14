import React from 'react';
import { ShieldCheck, Sparkles, Layers, Camera, MapPin, CheckCircle2 } from 'lucide-react';
import { WHY_SUNRISE } from '../data';

export const WhySunrise: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#D4BC88]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#D4BC88]" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-[#D4BC88]" />;
      case 'Camera':
        return <Camera className="w-6 h-6 text-[#D4BC88]" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-[#D4BC88]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#D4BC88]" />;
    }
  };

  return (
    <section id="why-sunrise" className="py-24 sm:py-32 bg-[#141414] text-[#FAF7F0] relative overflow-hidden bg-dark-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#D4BC88] mb-3">
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
            <span>The Sunrise Standard</span>
            <span className="w-8 h-[1px] bg-[#D4BC88]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FAF7F0] tracking-tight leading-tight">
            Because The <br />
            <span className="italic font-light text-[#E6D7B7]">Details Matter</span>.
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#BDB2A0] max-w-2xl mx-auto font-light leading-relaxed">
            In an era of fleeting digital images, we engineer physical photobooks designed to survive temperature shifts, frequent handling, and decades of family history.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {WHY_SUNRISE.map((pillar, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-sm bg-[#1B1B1B] border border-[#2B2B2B] hover:border-[#B89B5E]/60 transition-all duration-300 flex flex-col justify-between group ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-sm bg-[#141414] border border-[#333333] flex items-center justify-center group-hover:border-[#B89B5E]/50 transition-colors">
                    {getIcon(pillar.icon)}
                  </div>
                  <span className="font-mono text-xs text-[#888888] tracking-widest uppercase">
                    0{idx + 1}
                  </span>
                </div>

                <span className="text-[11px] font-mono tracking-widest text-[#D4BC88] uppercase block mb-1">
                  {pillar.short}
                </span>

                <h3 className="font-serif text-2xl text-[#FAF7F0] font-medium group-hover:text-[#D4BC88] transition-colors mb-3">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#A89C86] leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#262626] flex items-center gap-2 text-xs text-[#D4BC88]/80 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4BC88]" />
                <span>Jaipur Lab Quality Guaranteed</span>
              </div>
            </div>
          ))}

          {/* Special 6th Card: Local Lab Invitation */}
          <div className="p-8 rounded-sm bg-gradient-to-br from-[#242424] to-[#1B1B1B] border border-[#B89B5E]/40 flex flex-col justify-between">
            <div>
              <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4BC88] bg-[#141414] px-2.5 py-1 rounded-xs inline-block mb-4">
                Walk In Any Day
              </span>
              <h3 className="font-serif text-2xl text-[#FAF7F0] font-medium mb-3">
                Touch & Feel The Paper
              </h3>
              <p className="text-sm text-[#A89C86] leading-relaxed font-light">
                Nothing compares to holding a 12×18 crystal acrylic album in your hands. Visit our Sodala studio in Jaipur for a free sample viewing session.
              </p>
            </div>

            <a
              href="#location"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#D4BC88] hover:text-white uppercase tracking-wider"
            >
              <span>Get Studio Directions</span>
              <span>→</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
