import React, { useState } from 'react';
import { Sparkles, Calculator, MessageSquare, ArrowRight, Check, BookOpen, Layers, Box, RefreshCw } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface AlbumEstimatorProps {
  onSelectConfig: (configSummary: string) => void;
}

export const AlbumEstimator: React.FC<AlbumEstimatorProps> = ({ onSelectConfig }) => {
  const [size, setSize] = useState('12x18');
  const [paper, setPaper] = useState('HD Silk Luster (300 GSM)');
  const [cover, setCover] = useState('Diamond Acrylic + Leather Spine');
  const [box, setBox] = useState('Custom Engraved Teakwood Chest');
  const [spreads, setSpreads] = useState(40);

  const sizeOptions = [
    { id: '12x18', name: '12 × 18 Inches (Royal Masterpiece)', openSpan: '12 × 36 Inches', popular: true },
    { id: '12x15', name: '12 × 15 Inches (Imperial Portrait)', openSpan: '12 × 30 Inches' },
    { id: '12x12', name: '12 × 12 Inches (Classic Square)', openSpan: '12 × 24 Inches' },
    { id: '10x14', name: '10 × 14 Inches (Editorial Horizontal)', openSpan: '10 × 28 Inches' },
    { id: '8x12', name: '8 × 12 Inches (Parent / Keepsake Book)', openSpan: '8 × 24 Inches' }
  ];

  const paperOptions = [
    { name: 'HD Silk Luster (300 GSM)', desc: 'Ultra-fine micro texture, anti-fingerprint, vibrant color depth.' },
    { name: 'Metallic Pearlescent (290 GSM)', desc: 'High-gloss golden shimmer ideal for jewelry and night fireworks.' },
    { name: 'Hahnemühle Archival Cotton Rag', desc: 'Museum fine-art matte with velvety tactile permanence.' },
    { name: 'Velvet-Touch Matte HD', desc: 'Deep rich blacks, non-reflective velvety luxury feel.' }
  ];

  const coverOptions = [
    { name: 'Diamond Acrylic + Leather Spine', desc: 'Beveled high-clarity crystal faceplate with genuine leather.' },
    { name: 'Top-Grain Italian Tuscan Leather', desc: 'Hand-buffed natural grain with blind or gold foil debossing.' },
    { name: 'Royal Jewel-Tone Velvet', desc: 'Emerald, Sapphire or Wine Velvet with metallic gold plate.' },
    { name: 'Natural Belgian Linen Hardbound', desc: 'Contemporary minimalist weave with hot-stamped typography.' }
  ];

  const boxOptions = [
    { name: 'Custom Engraved Teakwood Chest', desc: 'Handmade solid wood with laser engraved names & velvet lining.' },
    { name: 'Velvet-Lined Magnetic Presentation Box', desc: 'Rigid casework with satin ribbon lift and magnetic seal.' },
    { name: 'Minimalist Fabric Slipcase', desc: 'Sleek protective sleeve matching your album cover material.' },
    { name: 'No Presentation Box (Album Only)', desc: 'Album packaged in protective foam sleeve.' }
  ];

  const currentSizeObj = sizeOptions.find((s) => s.id === size);

  const getEstimatedWeight = () => {
    const base = size === '12x18' ? 4.5 : size === '12x15' ? 3.8 : size === '12x12' ? 3.2 : 2.5;
    const spreadWeight = spreads * 0.05;
    return (base + spreadWeight).toFixed(1);
  };

  const getProductionDays = () => {
    if (cover.includes('Acrylic') || box.includes('Teakwood')) return '5–7 Working Days';
    return '4–5 Working Days';
  };

  const configSummaryText = `Custom Photobook Spec: Size ${size} (${currentSizeObj?.openSpan} Open), ${spreads} Spreads (${spreads * 2} Pages), Paper: ${paper}, Cover: ${cover}, Box: ${box}`;

  const whatsappInquiryUrl = `https://wa.me/919982629655?text=${encodeURIComponent(
    `Hi Sunrise Photobook Production Jaipur, I configured my album on your website:\n\n• Size: ${size} (${currentSizeObj?.name})\n• Spreads: ${spreads} (${spreads * 2} Pages)\n• Paper: ${paper}\n• Cover: ${cover}\n• Box: ${box}\n• Est. Production: ${getProductionDays()}\n\nPlease share the official quote and turnaround timeline.`
  )}`;

  return (
    <section id="estimator" className="py-24 sm:py-32 bg-[#F8F5EE] text-[#171717] relative bg-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#9C7E41] mb-3">
            <span className="w-8 h-[1px] bg-[#9C7E41]" />
            <span>Instant Custom Configurator</span>
            <span className="w-8 h-[1px] bg-[#9C7E41]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#141414] tracking-tight leading-tight">
            Design Your <br />
            <span className="italic font-light text-[#9C7E41]">Heirloom Specification</span>.
          </h2>

          <p className="mt-4 font-sans text-sm sm:text-base text-[#5A5A5A] max-w-2xl mx-auto font-light leading-relaxed">
            Select your preferred dimensions, paper texture, and luxury cover finishing. Generate an instant specification summary for our Jaipur production lab.
          </p>
        </div>

        {/* 2-Column Configurator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Interactive Options */}
          <div className="lg:col-span-7 space-y-8 bg-[#FFFFFF] p-6 sm:p-8 rounded-sm border border-[#E6DECة] shadow-sm">
            
            {/* Step 1: Album Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold uppercase tracking-wider text-[#141414] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#141414] text-[#FAF7F0] text-[10px] flex items-center justify-center font-mono">1</span>
                  Select Album Dimensions
                </label>
                <span className="text-[11px] text-[#9C7E41] font-mono">Open Spread Span</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sizeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setSize(opt.id)}
                    className={`p-3 text-left rounded-xs border transition-all cursor-pointer ${
                      size === opt.id
                        ? 'bg-[#171717] text-[#FAF7F0] border-[#171717] shadow-sm'
                        : 'bg-[#FAF8F3] text-[#333333] border-[#E8E0D2] hover:border-[#B89B5E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{opt.name}</span>
                      {opt.popular && (
                        <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded-xs font-mono ${
                          size === opt.id ? 'bg-[#B89B5E] text-[#141414]' : 'bg-[#E8E0D2] text-[#666666]'
                        }`}>
                          Most Loved
                        </span>
                      )}
                    </div>
                    <span className={`text-[11px] block mt-1 ${size === opt.id ? 'text-[#D4BC88]' : 'text-[#777777]'}`}>
                      Opens to {opt.openSpan}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Spreads Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#141414] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#141414] text-[#FAF7F0] text-[10px] flex items-center justify-center font-mono">2</span>
                  Number of Spreads (180° Layflat Pages)
                </label>
                <span className="text-xs font-bold text-[#9C7E41] font-mono">
                  {spreads} Spreads ({spreads * 2} Pages)
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                step="5"
                value={spreads}
                onChange={(e) => setSpreads(Number(e.target.value))}
                className="w-full h-2 bg-[#E6D7B7] rounded-lg appearance-none cursor-pointer accent-[#9C7E41]"
              />
              <div className="flex justify-between text-[10px] text-[#888888] font-mono mt-1">
                <span>20 Spreads (40 Pages)</span>
                <span>40 Spreads (80 Pages)</span>
                <span>80 Spreads (160 Pages)</span>
              </div>
            </div>

            {/* Step 3: Paper Stock */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#141414] flex items-center gap-2 mb-3">
                <span className="w-5 h-5 rounded-full bg-[#141414] text-[#FAF7F0] text-[10px] flex items-center justify-center font-mono">3</span>
                Archival Paper Stock
              </label>
              <div className="space-y-2">
                {paperOptions.map((p) => (
                  <button
                    key={p.name}
                    onClick={() => setPaper(p.name)}
                    className={`w-full p-3 text-left rounded-xs border transition-all cursor-pointer ${
                      paper === p.name
                        ? 'bg-[#171717] text-[#FAF7F0] border-[#171717]'
                        : 'bg-[#FAF8F3] text-[#333333] border-[#E8E0D2] hover:border-[#B89B5E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{p.name}</span>
                      {paper === p.name && <Check className="w-4 h-4 text-[#D4BC88]" />}
                    </div>
                    <p className={`text-[11px] mt-0.5 ${paper === p.name ? 'text-[#C5BBAA]' : 'text-[#777777]'}`}>
                      {p.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Cover Material */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#141414] flex items-center gap-2 mb-3">
                <span className="w-5 h-5 rounded-full bg-[#141414] text-[#FAF7F0] text-[10px] flex items-center justify-center font-mono">4</span>
                Cover Material & Faceplate
              </label>
              <div className="space-y-2">
                {coverOptions.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setCover(c.name)}
                    className={`w-full p-3 text-left rounded-xs border transition-all cursor-pointer ${
                      cover === c.name
                        ? 'bg-[#171717] text-[#FAF7F0] border-[#171717]'
                        : 'bg-[#FAF8F3] text-[#333333] border-[#E8E0D2] hover:border-[#B89B5E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{c.name}</span>
                      {cover === c.name && <Check className="w-4 h-4 text-[#D4BC88]" />}
                    </div>
                    <p className={`text-[11px] mt-0.5 ${cover === c.name ? 'text-[#C5BBAA]' : 'text-[#777777]'}`}>
                      {c.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Presentation Box */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#141414] flex items-center gap-2 mb-3">
                <span className="w-5 h-5 rounded-full bg-[#141414] text-[#FAF7F0] text-[10px] flex items-center justify-center font-mono">5</span>
                Heirloom Casework & Presentation Box
              </label>
              <div className="space-y-2">
                {boxOptions.map((b) => (
                  <button
                    key={b.name}
                    onClick={() => setBox(b.name)}
                    className={`w-full p-3 text-left rounded-xs border transition-all cursor-pointer ${
                      box === b.name
                        ? 'bg-[#171717] text-[#FAF7F0] border-[#171717]'
                        : 'bg-[#FAF8F3] text-[#333333] border-[#E8E0D2] hover:border-[#B89B5E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{b.name}</span>
                      {box === b.name && <Check className="w-4 h-4 text-[#D4BC88]" />}
                    </div>
                    <p className={`text-[11px] mt-0.5 ${box === b.name ? 'text-[#C5BBAA]' : 'text-[#777777]'}`}>
                      {b.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Live Calculated Blueprint & Action Hub */}
          <div className="lg:col-span-5 sticky top-24 space-y-6">
            
            <div className="bg-[#141414] text-[#FAF7F0] p-6 sm:p-8 rounded-sm border border-[#B89B5E]/40 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2A]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4BC88]" />
                  <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#D4BC88]">
                    Production Blueprint
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-[#252525] rounded-xs text-[#E6D7B7] uppercase font-mono">
                  Jaipur Lab
                </span>
              </div>

              {/* Summary Specs */}
              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between py-1 border-b border-[#242424]">
                  <span className="text-[#888888]">Dimensions:</span>
                  <span className="text-[#FAF7F0] font-semibold">{currentSizeObj?.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#242424]">
                  <span className="text-[#888888]">Open Panoramic Width:</span>
                  <span className="text-[#D4BC88] font-mono font-medium">{currentSizeObj?.openSpan}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#242424]">
                  <span className="text-[#888888]">Volume:</span>
                  <span className="text-[#FAF7F0] font-medium">{spreads} Layflat Spreads ({spreads * 2} Pages)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#242424]">
                  <span className="text-[#888888]">Paper Media:</span>
                  <span className="text-[#FAF7F0] font-medium text-right max-w-[200px] truncate">{paper}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#242424]">
                  <span className="text-[#888888]">Cover Edition:</span>
                  <span className="text-[#FAF7F0] font-medium text-right max-w-[200px] truncate">{cover}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#242424]">
                  <span className="text-[#888888]">Presentation Box:</span>
                  <span className="text-[#FAF7F0] font-medium text-right max-w-[200px] truncate">{box}</span>
                </div>
              </div>

              {/* Lab Metrics */}
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-[#1C1C1C] rounded-xs border border-[#2D2D2D] text-center">
                <div>
                  <span className="text-[10px] text-[#888888] uppercase tracking-wider block">Estimated Weight</span>
                  <span className="text-sm font-serif font-bold text-[#FAF7F0]">~{getEstimatedWeight()} kg</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#888888] uppercase tracking-wider block">Production Run</span>
                  <span className="text-sm font-serif font-bold text-[#D4BC88]">{getProductionDays()}</span>
                </div>
              </div>

              {/* Inquire Buttons */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-4 text-xs font-semibold tracking-widest uppercase text-[#FAF7F0] bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 rounded-xs transition-all flex items-center justify-center gap-2 text-center"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>Send Spec To WhatsApp Lab</span>
                </a>

                <button
                  onClick={() => onSelectConfig(configSummaryText)}
                  className="w-full py-4 px-4 text-xs font-semibold tracking-widest uppercase text-[#141414] bg-gradient-to-r from-[#D4BC88] via-[#B89B5E] to-[#C4A562] hover:brightness-110 rounded-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Written Formal Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-[11px] text-[#888888] text-center italic">
                *Wholesale rates available for registered photographers and wedding studios.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
