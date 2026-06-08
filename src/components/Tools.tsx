import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cpu, Image, Video, Flame, Tv, Maximize, Film, Layers, Sliders, Feather, Hammer } from 'lucide-react';
import { CREATIVE_TOOLS } from '../data';

export default function Tools() {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  // Map string icon references to real modern lucide equivalents
  const getToolIcon = (name: string) => {
    switch (name) {
      case 'Gemini': return <Sparkles className="w-5 h-5 shrink-0" />;
      case 'ChatGPT': return <Cpu className="w-5 h-5 shrink-0" />;
      case 'Midjourney': return <Image className="w-5 h-5 shrink-0" />;
      case 'Runway': return <Video className="w-5 h-5 shrink-0" />;
      case 'Kling AI': return <Flame className="w-5 h-5 shrink-0" />;
      case 'Veo': return <Tv className="w-5 h-5 shrink-0 animate-pulse" />;
      case 'Higgsfield': return <Maximize className="w-5 h-5 shrink-0" />;
      case 'DaVinci': return <Film className="w-5 h-5 shrink-0" />;
      case 'After Effects': return <Layers className="w-5 h-5 shrink-0" />;
      case 'Premiere Pro': return <Sliders className="w-5 h-5 shrink-0" />;
      case 'Photoshop': return <Feather className="w-5 h-5 shrink-0" />;
      default: return <Hammer className="w-5 h-5 shrink-0" />;
    }
  };

  return (
    <section
      id="tools"
      className="relative min-h-[85vh] w-full bg-matte-black/95 py-24 px-6 sm:px-10 overflow-hidden z-10 border-b border-white/5"
    >
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-blur-gold rounded-full opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section typography */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-electric-gold text-[10px] tracking-[0.4em] mb-2 uppercase">
            THE NEURO-SYNAPSES STACK
          </span>
          <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter text-soft-white uppercase leading-none">
            TOOLS I USE
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-500 mt-4 leading-relaxed max-w-lg">
            An advanced ecosystem of leading deep-learning creative engines synchronized with classic Hollywood finishing suites.
          </p>
        </div>

        {/* Dynamic floating logos container */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 w-full max-w-6xl mx-auto select-none">
          {CREATIVE_TOOLS.map((tool) => {
            const isHovered = hoveredTool === tool.id;

            return (
              <div
                key={tool.id}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                className="relative rounded-2xl border border-white/5 p-4 bg-charcoal-matte/60 backdrop-blur-md flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-electric-gold/30 hover:-translate-y-2 h-[120px] cursor-pointer group"
              >
                {/* Glowing tool radial shadow */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none ${tool.bgGradient}`}></div>

                {/* Micro tech code tag inside logo card */}
                <div className="absolute top-2 right-2 font-mono text-[6.5px] text-white/30 tracking-widest leading-none">
                  [SYS_{tool.id}]
                </div>

                {/* Animated Logo Circle */}
                <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-soft-white group-hover:scale-110 transition-all duration-500 ${
                  isHovered ? 'text-electric-gold border-electric-gold/40 bg-electric-gold/5 shadow-[0_0_15px_rgba(248,177,51,0.2)]' : ''
                }`}>
                  {getToolIcon(tool.name)}
                </div>

                <span className="font-mono text-[9.5px] font-bold tracking-wider text-soft-white mt-4 uppercase">
                  {tool.name}
                </span>

                <span className="font-mono text-[7.5px] text-zinc-500 tracking-wider uppercase mt-1">
                  {tool.category}
                </span>

              </div>
            );
          })}
        </div>

        {/* Small subtle micro guidelines text bottom */}
        <div className="text-center font-mono text-[9px] text-white/20 mt-12 select-none uppercase tracking-widest leading-relaxed">
          <span>orchestrated with meticulous pipeline sequencing // latency node validated</span>
        </div>

      </div>
    </section>
  );
}
