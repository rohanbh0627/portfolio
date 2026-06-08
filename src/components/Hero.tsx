import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Play, Eye, Sparkles, Film, ArrowDown } from 'lucide-react';
import { HERO_STATS, BIOGRAPHY } from '../data';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  mouseX: number;
  mouseY: number;
}

export default function Hero({ onNavigate, mouseX, mouseY }: HeroProps) {
  const [activeCounter, setActiveCounter] = useState<number | null>(null);
  
  // Custom 3D Tilt Hook for the Portrait Box using framer motion Springs
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 180, mass: 1 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), springConfig);
  const glossX = useSpring(useTransform(x, [-0.5, 0.5], [100, 0]), springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = event.clientX - rect.left - width / 2;
    const mouseYPos = event.clientY - rect.top - height / 2;
    x.set(mouseXPos / width);
    y.set(mouseYPos / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-[#0D0D0D] flex flex-col justify-center pt-24 pb-16 px-6 sm:px-10 overflow-hidden z-10"
    >
      {/* Background flare & ambient lighting matching Sophisticated Dark */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#F8B133]/15 rounded-full blur-[120px] pointer-events-none select-none z-0"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none select-none z-0"></div>

      {/* Decorative Grid Lines from Theme */}
      <div className="absolute top-[40%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none z-0"></div>
      <div className="absolute left-[60%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Huge Stacked Typography & Controls */}
        <div className="lg:col-span-7 flex flex-col items-start text-left select-none order-2 lg:order-1">
          
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-electric-gold/20 bg-electric-gold/5 font-mono text-[10px] text-electric-gold tracking-[0.3em] uppercase mb-4 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PORTFOLIO CONTEXT: ACTIVATE</span>
          </div>

          {/* Huge Stacked Word headings */}
          <div className="font-display font-black leading-[0.85] text-white tracking-tighter flex flex-col gap-0 select-none pb-4">
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[100px] sm:text-[120px] lg:text-[130px] xl:text-[140px] uppercase leading-[0.85] font-black"
            >
              ROHAN
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-[100px] sm:text-[120px] lg:text-[130px] xl:text-[140px] uppercase leading-[0.85] font-black text-stroke tracking-[-0.03em] font-outline hover:text-electric-gold hover:text-glow transition-all duration-500 cursor-default"
              style={{
                WebkitTextStroke: '2px rgba(245,245,245,0.85)',
                color: 'transparent',
              }}
            >
              BHARDWAJ
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[40px] sm:text-[60px] lg:text-[70px] xl:text-[40px] uppercase leading-[0.85] font-black text-electric-gold text-glow mt-10"
            >
              AI VIDEO EDITOR 
            </motion.h1>
          </div>

          {/* Subtitle biography introduction block */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 text-lg font-light text-zinc-400 max-w-md leading-relaxed font-sans text-left"
          >
            Transforming ideas into cinematic experiences using <span className="text-white font-normal">AI-driven motion design</span>, neural storytelling.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-6 mt-10"
          >
            <button
              onClick={() => onNavigate('projects')}
              className="group px-8 py-4 bg-electric-gold hover:bg-electric-gold-bright text-black font-bold uppercase tracking-widest text-xs flex items-center gap-3 transition-all duration-300 transform active:scale-[0.98] cursor-pointer shadow-[0_10px_30px_rgba(248,177,51,0.15)]"
            >
              <span>View My Work</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1.5 transition-transform"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="group px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/5 transition-all duration-300 transform active:scale-[0.98] cursor-pointer"
            >
              <span>Let's Work Together</span>
            </button>
          </motion.div>

          {/* Statistics Block */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full border-t border-white/5 mt-12 pt-8">
            {HERO_STATS.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                onMouseEnter={() => setActiveCounter(i)}
                onMouseLeave={() => setActiveCounter(null)}
                className={`flex flex-col text-left transition-all duration-300 cursor-default p-2 rounded-lg ${
                  activeCounter === i ? 'bg-white/5 scale-105' : 'bg-transparent'
                }`}
              >
                <span className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors duration-300 ${
                  activeCounter === i ? 'text-electric-gold text-glow' : 'text-soft-white'
                }`}>
                  {stat.value}
                </span>
                <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase mt-1">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Right Column: 3D Floating Glass & Sheen Portrait */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 h-[450px] sm:h-[550px] lg:h-auto select-none relative">
          
          {/* Decorative Ring Elements from Theme */}
          <div className="absolute -top-6 -right-6 w-24 h-24 border border-electric-gold/30 rounded-full flex items-center justify-center pointer-events-none z-20">
            <div className="w-12 h-12 border border-electric-gold rounded-full animate-pulse"></div>
          </div>

          <div
            className="perspective-1000 w-full max-w-[340px] sm:max-w-[400px] aspect-[3/4] relative p-1"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Real 3D Rotator card */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="w-full h-full rounded-[24px] border border-white/10 bg-charcoal-matte relative overflow-hidden flex flex-col p-4 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] cursor-pointer group"
            >
              {/* Reflective shine gloss effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-electric-gold/10 via-transparent to-transparent pointer-events-none z-10 duration-200"
                style={{
                  translateX: useTransform(x, [-0.5, 0.5], [-150, 150]),
                  translateY: useTransform(y, [-0.5, 0.5], [-150, 150]),
                }}
              />

              {/* Glowing vector layout lines inside frame */}
              <div className="absolute top-4 left-4 font-mono text-[9px] text-white/40 tracking-widest z-20 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-electric-gold animate-pulse"></div>
                <span>LIVE FEED RDR</span>
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-[9px] text-white/30 tracking-wider z-20">
                <span>[RH_BHD_DIR]</span>
              </div>

              {/* Portrait Frame Image */}
              <div
                style={{ transform: 'translateZ(30px)' }}
                className="w-full h-full rounded-[18px] overflow-hidden relative border border-white/5 bg-[#1C1C1C] flex items-center justify-center transition-all duration-500 group-hover:scale-[0.98]"
              >
                
                {/* Fallback portrait image styled premium using safe unsplash ids which do not fail */}
                <img
                  src={BIOGRAPHY.photo}
                  alt={BIOGRAPHY.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 pointer-events-none leading-none"
                />

                {/* Bottom Label (Glassmorphism as specified in design HTML schema) */}
                <div className="absolute bottom-6 left-6 right-6 p-4 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl z-20 text-left">
                  <p className="text-[10px] uppercase tracking-widest text-[#F8B133] mb-1 font-mono font-medium">Lead Director</p>
                  <p className="text-sm font-semibold tracking-wide text-soft-white font-display uppercase">{BIOGRAPHY.name}</p>
                </div>
              </div>

            </motion.div>

            {/* Glowing spot background halo that tracks cursor opposite */}
            <div
              className="absolute -inset-10 glow-blur-gold rounded-full opacity-35 pointer-events-none -z-10 blur-xl transition-transform duration-500"
              style={{
                transform: `translate(${mouseX * -40}px, ${mouseY * -30}px) scale(0.9)`,
              }}
            ></div>
          </div>
        </div>

      </div>

      {/* Floating Sparkle Elements */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/30 hover:text-white/60 transition-colors duration-300">
        <span className="font-mono text-[8px] tracking-[0.4em] uppercase">SCROLL CINEMA</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>

    </section>
  );
}
