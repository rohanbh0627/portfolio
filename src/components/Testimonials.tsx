import React, { useState } from 'react';
import { Quote, Sparkles, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Split testimonials into two groups for double-lane marquee flow
  const firstLane = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

  return (
    <section
      id="testimonials"
      className="relative min-h-[75vh] w-full bg-matte-black py-24 overflow-hidden border-b border-white/5 z-10 select-none"
    >
      {/* Background glow spot */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] glow-blur-gold rounded-full opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-12">
        {/* Header Block alignment */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between text-left">
          <div>
            <span className="font-mono text-electric-gold text-[10px] tracking-[0.4em] mb-2 uppercase block">
              // COLLABORATORS & PATRONS
            </span>
            <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter text-soft-white uppercase leading-none">
              TESTIMONIALS
            </h2>
          </div>
          <p className="font-sans text-xs sm:text-sm text-zinc-500 max-w-sm mt-4 md:mt-0 leading-relaxed font-normal">
            Direct reviews from premium brand partners, musicians, creative directors, and industry executives who have harnessed the system.
          </p>
        </div>
      </div>

      {/* Double Lane Continuous Auto Marquee */}
      <div className="flex flex-col gap-6 w-full relative overflow-hidden py-4">
        
        {/* Left-to-Right Scrolling Row */}
        <div className="flex w-[200%] gap-6 whitespace-nowrap overflow-x-hidden no-scrollbar relative z-10">
          <div className="flex gap-6 animate-marquee whitespace-normal">
            
            {firstLane.map((review, index) => {
              const uniqueId = `t-lane-1-${index}`;
              const isHovered = hoveredCard === uniqueId;

              return (
                <div
                  key={uniqueId}
                  onMouseEnter={() => setHoveredCard(uniqueId)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`w-[320px] sm:w-[420px] shrink-0 rounded-[28px] border p-6 sm:p-8 bg-charcoal-matte/50 backdrop-blur-md transition-all duration-500 cursor-default flex flex-col text-left ${
                    isHovered
                      ? 'border-electric-gold/30 bg-charcoal-matte/80 shadow-[0_15px_30px_-10px_rgba(248,177,51,0.1)] -translate-y-1'
                      : 'border-white/5'
                  }`}
                >
                  {/* Card head inside quote */}
                  <div className="flex items-center justify-between mb-6">
                    <Quote className="w-8 h-8 text-electric-gold/25" />
                    <div className="flex items-center gap-1.5 font-mono text-[8px] text-white/30 tracking-widest uppercase">
                      <Sparkles className="w-3.5 h-3.5 text-electric-gold/40" />
                      <span>verified log</span>
                    </div>
                  </div>

                  {/* Comment */}
                  <p className="font-sans text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    "{review.content}"
                  </p>

                  {/* Profile block */}
                  <div className="flex items-center gap-3.5 mt-auto border-t border-white/5 pt-5 select-none h-12">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover grayscale brightness-90 border border-white/10 shrink-0"
                    />
                    <div className="flex flex-col text-left min-w-0">
                      <span className="font-display font-bold text-xs sm:text-sm text-soft-white tracking-wide truncate">
                        {review.name}
                      </span>
                      <span className="font-mono text-[8.5px] text-zinc-500 tracking-wider truncate">
                        {review.role}, <span className="text-electric-gold/80">{review.company}</span>
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}

          </div>
        </div>

      </div>

    </section>
  );
}
