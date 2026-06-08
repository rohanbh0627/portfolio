import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, Film, Eye, Sparkles, Volume2, ShieldAlert } from 'lucide-react';

export default function Showreel() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="showreel"
      className="relative min-h-[70vh] sm:min-h-[80vh] w-full bg-matte-black flex flex-col justify-center items-center py-20 px-6 sm:px-10 overflow-hidden border-b border-white/5 z-10 select-none"
    >
      {/* Background Loop with Light Leaks and Flare Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          src="https://assets.mixkit.co/videos/preview/mixkit-lens-flare-on-a-camera-screen-34239-large.mp4"
          muted
          loop
          playsInline
          autoPlay
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35 brightness-[0.4]"
        />
        {/* Dark radial center vignette to force contrast */}
        <div className="absolute inset-0 bg-radial-vignette bg-gradient-to-t from-matte-black via-transparent to-matte-black"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Floating Sparkle Particles */}
      <div className="absolute top-1/4 left-1/5 w-1 h-32 bg-electric-gold/20 rotate-45 blur-md"></div>
      <div className="absolute bottom-1/3 right-1/4 w-1.5 h-44 bg-white/10 -rotate-12 blur-lg"></div>

      {/* Content wrapper */}
      <div className="max-w-4xl mx-auto text-center relative z-15 flex flex-col items-center">
        
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-electric-gold/25 bg-electric-gold/5 font-mono text-[9px] text-electric-gold tracking-[0.3em] uppercase mb-6 animate-pulse">
          <Film className="w-3.5 h-3.5" />
          <span>PROJECT DIRECTOR SHOWREEL // 2026</span>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-black tracking-tighter text-soft-white uppercase max-w-2xl leading-none">
          THE CINEMATIC REEL
        </h2>
        <p className="font-sans text-xs sm:text-sm text-zinc-400 mt-4 max-w-md leading-relaxed">
          Click play to launch a sensory 90-second visual trip outlining my advanced generative pipelines, color alchemy, and hybrid montage aesthetics.
        </p>

        {/* Massive Pulsing Play Button */}
        <div className="relative mt-12 group cursor-pointer" onClick={() => setIsPlaying(true)}>
          {/* Decorative glowing rings */}
          <div className="absolute -inset-4 rounded-full bg-electric-gold/20 blur-xl group-hover:bg-electric-gold/30 transition-all duration-500 scale-95 group-hover:scale-110"></div>
          <div className="absolute -inset-1 rounded-full border border-electric-gold/30 group-hover:border-electric-gold animate-pulse-slow"></div>

          {/* Actual circle play */}
          <button
            className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-electric-gold flex items-center justify-center text-black shadow-[0_0_40px_10px_rgba(248,177,51,0.2)] hover:shadow-[0_0_50px_15px_rgba(248,177,51,0.35)] hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-none"
            aria-label="Play showreel"
          >
            <Play className="w-8 h-8 sm:w-11 sm:h-11 ml-2 fill-black text-black" strokeWidth="2.5" />
          </button>
        </div>

        {/* Visual telemetry values under the button */}
        <div className="flex gap-8 mt-12 pt-6 border-t border-white/5 font-mono text-[9px] text-white/30 lowercase uppercase">
          <span>FRAME_LOCK: 60FPS</span>
          <span>OUTPUT: 4K MASTER</span>
          <span>TIME: 01:30M</span>
        </div>

      </div>

      {/* Showreel Fullscreen Video Panel */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-hidden bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4"
          >
            {/* Modal Body Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-charcoal-matte border border-white/10 rounded-[32px] w-full max-w-5xl aspect-video overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.9)] flex flex-col justify-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-6 right-6 z-50 p-2.5 rounded-full border border-white/10 hover:border-white/20 bg-black/80 hover:bg-black text-white/50 hover:text-soft-white transition-all cursor-pointer focus:outline-none"
                aria-label="Close showreel video"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Showreel Video Loop Player */}
              <video
                src="https://assets.mixkit.co/videos/preview/mixkit-cinematic-dust-particles-flowing-slowly-31950-large.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />

              {/* Little sound advice */}
              <div className="absolute bottom-4 left-6 py-2 px-4 rounded bg-black/60 border border-white/10 font-mono text-[9px] text-white/50 z-30 flex items-center gap-2">
                <Volume2 className="w-3.5 h-3.5 text-electric-gold animate-bounce" />
                <span>UNMUTE TO EXPERIMENT ATMOSPHERIC SYNTHESIS</span>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
