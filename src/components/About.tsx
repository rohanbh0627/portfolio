import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Play, Target, Award, Camera, Film } from 'lucide-react';
import { BIOGRAPHY } from '../data';

export default function About() {
  const [hoveredCircle, setHoveredCircle] = useState(false);

  const expertises = [
    'AI Filmmaking',
    'Product Commercials',
    'Music Videos',
    'Podcast Productions',
    'Brand Campaigns',
    'Motion Graphics',
    'Theoretical CGI',
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-matte-black/95 py-24 px-6 sm:px-10 overflow-hidden z-10"
    >
      {/* Background Blur Spot */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] glow-blur-gold rounded-full opacity-10 pointer-events-none"></div>

      {/* Repeating Huge Scrolling Marquee "about . about . about ." */}
      <div className="absolute top-0 left-0 w-full overflow-hidden select-none whitespace-nowrap border-b border-white/5 opacity-5 pointer-events-none py-1.5 z-0">
        <div className="inline-block animate-marquee font-display text-[9vw] font-black tracking-tighter text-white uppercase pr-10">
          about . about . about . about . about . about . about . about . &nbsp;
        </div>
        <div className="inline-block animate-marquee font-display text-[9vw] font-black tracking-tighter text-white uppercase pr-10">
          about . about . about . about . about . about . about . about . &nbsp;
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full pt-16 relative z-10">
        
        {/* Large Aesthetic Page Heading */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-electric-gold text-[10px] tracking-[0.4em] mb-2 uppercase">
            WHO STEERS THE MACHINE?
          </span>
          <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter text-soft-white uppercase leading-none">
            BIOGRAPHY
          </h2>
        </div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Photo with modern radial bursts backdrop */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            {/* Focal Target Crosshair Icons around the frame for cinematic feel */}
            <div className="absolute -top-4 -left-4 w-8 h-8 pointer-events-none text-white/20 select-none hidden sm:block">
              <Target className="w-full h-full stroke-[0.5]" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 pointer-events-none text-white/20 select-none hidden sm:block">
              <Target className="w-full h-full stroke-[0.5]" />
            </div>

            {/* Radial Burst Pattern Behind Image */}
            <div className="absolute inset-0 flex items-center justify-center scale-150 z-0 opacity-20 pointer-events-none">
              <svg viewBox="0 0 200 200" className="w-[120%] h-[120%] text-electric-gold animate-pulse-slow">
                <circle cx="100" cy="100" r="2" fill="currentColor" />
                <circle cx="100" cy="100" r="25" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="3,3" />
                <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="0.2" />
                <circle cx="100" cy="100" r="75" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="6,4" />
                {/* Radial lines */}
                {Array.from({ length: 24 }).map((_, idx) => {
                  const angle = (idx * 360) / 24;
                  return (
                    <line
                      key={idx}
                      x1="100"
                      y1="100"
                      x2={100 + 95 * Math.cos((angle * Math.PI) / 180)}
                      y2={100 + 95 * Math.sin((angle * Math.PI) / 180)}
                      stroke="currentColor"
                      strokeWidth="0.1"
                      strokeDasharray={idx % 3 === 0 ? "5,5" : "none"}
                    />
                  );
                })}
              </svg>
            </div>

            {/* Photo Container Frame (Greyscale/High Contrast) */}
            <div
              className="relative w-full max-w-[360px] aspect-[4/5] rounded-[24px] overflow-hidden border border-white/10 p-2 bg-charcoal-matte/60 backdrop-blur-md z-10 hover:border-electric-gold/30 transition-colors duration-500"
              onMouseEnter={() => setHoveredCircle(true)}
              onMouseLeave={() => setHoveredCircle(false)}
            >
              <div className="w-full h-full rounded-[18px] overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800"
                  alt="Rohan Bhardwaj Behind The Lens"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 select-none"
                />
                
                {/* Inner glass rail overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4 text-left z-20 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] tracking-widest text-electric-gold">SYSTEM CAPTURE</span>
                    <span className="font-display font-bold text-xs text-soft-white tracking-widest uppercase">RH_SH_082</span>
                  </div>
                  <Camera className="w-5 h-5 text-white/50" />
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Narrative biography */}
          <div className="lg:col-span-7 flex flex-col items-start text-left select-none">
            
            <span className="font-mono text-zinc-500 text-xs tracking-widest uppercase">
              // ROHAN BHARDWAJ
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-soft-white mt-1.5 mb-6 leading-tight">
              Pioneering the Digital Film Frontier <br/>
              <span className="text-electric-gold">Through Creative Intelligence</span>
            </h3>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-sans">
              {BIOGRAPHY.intro}
            </p>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed pb-8 border-b border-white/5 font-sans">
              {BIOGRAPHY.detailed}
            </p>

            {/* List of custom specialized domains of expertise */}
            <div className="flex flex-col items-start w-full mt-6">
              <span className="font-mono text-[10px] tracking-wider text-white/40 uppercase mb-4">
                CORE CINEMATIC REPERTOIRE
              </span>

              <div className="flex flex-wrap gap-2.5">
                {expertises.map((domain, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-electric-gold/10 hover:border-electric-gold/30 border border-white/5 text-xs text-soft-white font-mono hover:text-electric-gold tracking-wide transition-all duration-300 cursor-default"
                  >
                    <div className="w-1 h-1 rounded-full bg-electric-gold"></div>
                    <span>{domain}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
