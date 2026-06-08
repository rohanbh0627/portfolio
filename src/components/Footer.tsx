import React from 'react';
import { Film, Terminal, Shield, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-matte-black pt-20 pb-8 px-6 sm:px-10 overflow-hidden select-none z-10 border-t border-white/5">
      
      {/* Background glow shadow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5/6 h-56 glow-blur-gold rounded-full opacity-10 pointer-events-none -z-10 bg-radial-vignette"></div>

      <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
        
        {/* Core Quicklinks Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[10px] text-zinc-500 tracking-wider mb-14 uppercase">
          <button onClick={() => onNavigate('hero')} className="hover:text-electric-gold transition-colors cursor-pointer">HOME</button>
          <span>/</span>
          <button onClick={() => onNavigate('about')} className="hover:text-electric-gold transition-colors cursor-pointer">ABOUT</button>
          <span>/</span>
          <button onClick={() => onNavigate('expertise')} className="hover:text-electric-gold transition-colors cursor-pointer">EXPERTISE</button>
          <span>/</span>
          <button onClick={() => onNavigate('projects')} className="hover:text-electric-gold transition-colors cursor-pointer">PORTFOLIO</button>
          <span>/</span>
          <button onClick={() => onNavigate('showreel')} className="hover:text-electric-gold transition-colors cursor-pointer">SHOWREEL</button>
          <span>/</span>
          <button onClick={() => onNavigate('process')} className="hover:text-electric-gold transition-colors cursor-pointer">HOW I CREATE</button>
          <span>/</span>
          <button onClick={() => onNavigate('contact')} className="hover:text-electric-gold transition-colors cursor-pointer">CONNECT</button>
        </div>

        {/* Massive Typographical Footer Block styled extremely clean and bold */}
        <div className="w-full text-center relative pointer-events-none mb-12 select-none overflow-hidden">
          <h2 className="font-display font-black tracking-tighter text-soft-white leading-none text-[8.5vw] md:text-[9.2vw] text-glow select-none uppercase tracking-[-0.04em] whitespace-nowrap block w-full">
            RB MOTION & FILMS
          </h2>
        </div>

        {/* Bottom copyright and compliance diagnostics bar */}
        <div className="w-full border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2 text-[9.5px] font-mono text-zinc-500 tracking-widest uppercase">
            <Film className="w-3.5 h-3.5 text-electric-gold" />
            <span>&copy; {currentYear} RB MOTION & FILMS. ALL CLIENT ARCHIVES PROTECTED SECURELY.</span>
          </div>

          <div className="flex items-center gap-6 text-[9.5px] font-mono text-zinc-500">
            <span className="flex items-center gap-1.5 uppercase tracking-wide">
              <Terminal className="w-3.5 h-3.5" /> STATUS: NODE ACTIVE
            </span>
            <span className="flex items-center gap-1.5 uppercase tracking-wide">
              <Shield className="w-3.5 h-3.5 text-electric-gold" /> SSL DECRYPTED
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
