import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Check, Video, PenTool, Cpu, Sliders, Film, Volume2 } from 'lucide-react';
import { CREATIVE_PROCESS } from '../data';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  // Fallback map icons
  const getStepIcon = (id: number) => {
    switch (id) {
      case 1: return <PenTool className="w-5 h-5" />;
      case 2: return <Sliders className="w-5 h-5" />;
      case 3: return <Cpu className="w-5 h-5" />;
      case 4: return <Video className="w-5 h-5" />;
      case 5: return <Film className="w-5 h-5" />;
      case 6: return <Volume2 className="w-5 h-5" />;
      default: return <Check className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="process"
      className="relative min-h-screen w-full bg-matte-black py-24 px-6 sm:px-10 overflow-hidden z-10 border-b border-white/5"
    >
      {/* Background radial highlight */}
      <div className="absolute bottom-1/4 right-10 w-[500px] h-[500px] glow-blur-gold rounded-full opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Core Title Block */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-electric-gold text-[10px] tracking-[0.4em] mb-2 uppercase block">
            THE DIGITAL FABRICATION TIMELINE
          </span>
          <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter text-soft-white uppercase leading-none">
            HOW I CREATE
          </h2>
        </div>

        {/* Timeline Line & Grid Blocks */}
        <div className="relative max-w-4xl mx-auto flex flex-col md:gap-4 select-none">
          
          {/* Vertical Center Spine Line on desktop */}
          <div className="absolute left-[31px] md:left-1/2 top-8 bottom-8 w-[1.5px] bg-gradient-to-b from-electric-gold/80 via-white/10 to-electric-gold/20 -translate-x-1/2 hidden sm:block z-0"></div>

          {/* Map Steps */}
          {CREATIVE_PROCESS.map((step, idx) => {
            const isEven = idx % 2 === 0;
            const stepNum = String(step.id).padStart(2, '0');

            return (
              <div
                key={step.id}
                onMouseEnter={() => setActiveStep(step.id)}
                onMouseLeave={() => setActiveStep(null)}
                className={`flex flex-col md:flex-row items-start md:items-center w-full relative mb-12 last:mb-0 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                
                {/* Visual Circle Node anchor */}
                <div className="absolute left-0 md:left-1/2 top-1.5 md:top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 hidden sm:block">
                  <div className={`w-16 h-16 rounded-full border flex items-center justify-center transition-all duration-500 bg-charcoal-matte overflow-hidden ${
                    activeStep === step.id
                      ? 'border-electric-gold text-electric-gold scale-110 shadow-[0_0_20px_rgba(248,177,51,0.3)]'
                      : 'border-white/10 text-white/50'
                  }`}>
                    {getStepIcon(step.id)}
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-electric-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content Panel */}
                <div className={`w-full md:w-[45%] flex flex-col items-start text-left pl-10 sm:pl-12 md:pl-0 ${
                  isEven ? 'md:pr-12 md:text-right md:items-end' : 'md:pl-12 md:text-left md:items-start'
                }`}>
                  
                  {/* Glassmorphic box */}
                  <div className={`w-full p-6 sm:p-8 rounded-[24px] border transition-all duration-300 ${
                    activeStep === step.id
                      ? 'bg-charcoal-matte border-electric-gold/30 shadow-[0_15px_40px_-10px_rgba(248,177,51,0.1)]'
                      : 'bg-white/5 border-white/5'
                  }`}>
                    
                    {/* Header: Number and Subtitle */}
                    <div className={`flex items-center gap-3 mb-2 ${
                      isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                    }`}>
                      <span className="font-display font-black text-3xl sm:text-4xl text-electric-gold text-glow leading-none">
                        {stepNum}
                      </span>
                      <span className="font-mono text-[9px] text-white/30 tracking-[0.2em] uppercase">
                        {step.subtitle}
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3 className="font-display font-extrabold text-lg sm:text-xl text-soft-white mb-2 uppercase leading-none">
                      {step.title}
                    </h3>

                    {/* Description narrative */}
                    <p className={`font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal ${
                      isEven ? 'md:text-right' : 'md:text-left'
                    }`}>
                      {step.description}
                    </p>

                    {/* Check indicator */}
                    <div className={`flex items-center gap-1.5 mt-4 pt-4 border-t border-white/5 font-mono text-[8.5px] text-white/30 lowercase ${
                      isEven ? 'md:justify-end' : 'md:justify-start'
                    }`}>
                      <Check className="w-3 h-3 text-electric-gold" />
                      <span>step configuration complete</span>
                    </div>

                  </div>

                </div>

                {/* Filler block to balance rows on wide screens */}
                <div className="hidden md:block w-[45%]"></div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
