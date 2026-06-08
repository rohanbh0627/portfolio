import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Eye } from 'lucide-react';

interface InteractiveEnvironmentProps {
  mouseX: number;
  mouseY: number;
}

export default function InteractiveEnvironment({ mouseX, mouseY }: InteractiveEnvironmentProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{
    oscillators: OscillatorNode[];
    gainNodes: GainNode[];
    filterNode: BiquadFilterNode;
  } | null>(null);

  // Initialize and control Web Audio Ambient Drone
  useEffect(() => {
    if (soundEnabled) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        // Biquad filter for deep cinematic rumbling
        const lfoFilter = ctx.createBiquadFilter();
        lfoFilter.type = 'lowpass';
        lfoFilter.frequency.setValueAtTime(140, ctx.currentTime);
        lfoFilter.Q.setValueAtTime(3.5, ctx.currentTime);
        lfoFilter.connect(ctx.destination);

        // Create warm triad synth drone (low pad style: A1, E2, C#3)
        const frequencies = [55.00, 82.41, 138.59]; // A1, E2, C#3 (A Major triad)
        const oscillators: OscillatorNode[] = [];
        const gainNodes: GainNode[] = [];

        // Master Volume
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0, ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 1.5); // Fade in over 1.5 seconds
        masterGain.connect(lfoFilter);

        frequencies.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();

          osc.type = idx === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Add subtle detune for extra cinematic spacing
          osc.detune.setValueAtTime(idx * 4 - 6, ctx.currentTime);

          // Individual gains
          oscGain.gain.setValueAtTime(idx === 0 ? 0.3 : 0.5, ctx.currentTime);

          // Connections
          osc.connect(oscGain);
          oscGain.connect(masterGain);

          osc.start(0);

          oscillators.push(osc);
          gainNodes.push(oscGain);
        });

        // Add a slow LFO to modulate the filter frequency for continuous movement
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // very slow 0.08Hz
        lfoGain.gain.setValueAtTime(45, ctx.currentTime); // sweep filter frequency +/- 45Hz

        lfo.connect(lfoGain);
        lfoGain.connect(lfoFilter.frequency);
        lfo.start(0);

        synthNodesRef.current = {
          oscillators: [...oscillators, lfo],
          gainNodes: [...gainNodes, lfoGain, masterGain],
          filterNode: lfoFilter
        };

      } catch (err) {
        console.error('Failed to initialize ambient drone', err);
      }
    } else {
      // Gracefully fade out and release existing nodes
      if (audioContextRef.current) {
        const ctx = audioContextRef.current;
        const synth = synthNodesRef.current;
        if (synth && synth.gainNodes.length > 0) {
          const masterNode = synth.gainNodes[synth.gainNodes.length - 1];
          try {
            masterNode.gain.cancelScheduledValues(ctx.currentTime);
            masterNode.gain.setValueAtTime(masterNode.gain.value, ctx.currentTime);
            masterNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.0); // Fade out over 1s
            setTimeout(() => {
              synth.oscillators.forEach(osc => {
                try { osc.stop(); } catch(e) {}
              });
              ctx.close();
            }, 1100);
          } catch(e) {
            ctx.close();
          }
        } else {
          ctx.close();
        }
        audioContextRef.current = null;
        synthNodesRef.current = null;
      }
    }

    return () => {
      if (audioContextRef.current) {
        const ctx = audioContextRef.current;
        ctx.close().catch(() => {});
      }
    };
  }, [soundEnabled]);

  // Adjust drone filter cutoff based on cursor movement slightly for organic responsiveness
  useEffect(() => {
    const synth = synthNodesRef.current;
    if (synth && audioContextRef.current) {
      const targetCutoff = 130 + (mouseX * 50) + (mouseY * 40);
      try {
        synth.filterNode.frequency.setTargetAtTime(targetCutoff, audioContextRef.current.currentTime, 0.5);
      } catch (e) {}
    }
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Sound controller toggle pinned fixed */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <button
          onClick={() => setSoundEnabled(prev => !prev)}
          id="sound-scape-toggle"
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border backdrop-blur-md cursor-pointer ${
            soundEnabled
              ? 'bg-electric-gold/25 border-electric-gold text-electric-gold text-glow'
              : 'bg-black/60 border-white/15 text-white/50 hover:border-white/30 hover:text-white'
          }`}
          title={soundEnabled ? 'Disable Ambient Soundscape' : 'Enable Ambient Soundscape'}
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-4 h-4 animate-pulse" />
              <span>AMBIENCE: ACTIVE</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4" />
              <span>SOUNDSCAPE: OFF</span>
            </>
          )}
        </button>
      </div>

      {/* Floating 3D Elements based on Mouse Coordinates */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        
        {/* Spot Glows */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 glow-blur-gold rounded-full opacity-40"></div>
        <div className="absolute top-2/3 right-1/4 w-[500px] h-[500px] glow-blur-white rounded-full opacity-35"></div>

        {/* Floating AI neural connection ring */}
        <div
          className="absolute w-[450px] h-[450px] border border-electric-gold/5 rounded-full duration-500 ease-out hidden lg:block"
          style={{
            top: '15%',
            right: '8%',
            transform: `translate(${mouseX * 25}px, ${mouseY * 20}px) rotate(${mouseX * 10}deg)`,
            backgroundImage: 'radial-gradient(circle, rgba(248,177,51,0.01) 0%, rgba(0,0,0,0) 70%)',
          }}
        >
          <div className="absolute top-0 left-1/2 w-2 h-2 rounded-full bg-electric-gold/40 animate-pulse-slow shadow-[0_0_10px_2px_rgba(248,177,51,0.5)]"></div>
          <div className="absolute bottom-1/4 left-0 w-1.5 h-1.5 rounded-full bg-white/30"></div>
          <div className="absolute top-1/3 right-1/12 w-2 h-2 rounded-full bg-electric-gold/25"></div>
        </div>

        {/* Vintage Film Camera Line Art Overlay floating on left */}
        <div
          className="absolute w-64 h-64 opacity-5 border border-white/20 rounded-2xl duration-300 ease-out hidden xl:block p-6"
          style={{
            top: '45%',
            left: '4%',
            transform: `translate(${mouseX * -35}px, ${mouseY * -25}px) rotate(${mouseY * -12}deg)`,
          }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full text-soft-white">
            {/* Retro body */}
            <rect x="15" y="35" width="50" height="40" rx="3" />
            <circle cx="40" cy="55" r="12" />
            {/* Reel 1 */}
            <circle cx="30" cy="22" r="14" />
            {/* Reel 2 */}
            <circle cx="58" cy="22" r="14" />
            {/* Lens view */}
            <path d="M65 45 L85 35 L85 75 L65 65 Z" />
          </svg>
          <span className="absolute bottom-3 right-3 font-mono text-[9px] text-white/40 tracking-widest">35MM REF</span>
        </div>

        {/* AI Brain mesh floating node near Expertise-section style */}
        <div
          className="absolute w-56 h-56 opacity-10 duration-700 ease-out hidden md:block"
          style={{
            bottom: '22%',
            right: '6%',
            transform: `translate(${mouseX * 15}px, ${mouseY * -30}px) rotate(${mouseX * 25}deg)`,
          }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75" className="w-full h-full text-electric-gold">
            <polygon points="50,10 80,30 80,70 50,90 20,70 20,30" />
            <line x1="50" y1="10" x2="50" y2="90" />
            <line x1="20" y1="30" x2="80" y2="70" />
            <line x1="20" y1="70" x2="80" y2="30" />
            <circle cx="50" cy="10" r="2.5" fill="currentColor" />
            <circle cx="80" cy="30" r="2.5" fill="currentColor" />
            <circle cx="80" cy="70" r="2.5" fill="currentColor" />
            <circle cx="50" cy="90" r="2.5" fill="currentColor" />
            <circle cx="20" cy="70" r="2.5" fill="currentColor" />
            <circle cx="20" cy="30" r="2.5" fill="currentColor" />
            <circle cx="50" cy="50" r="4.5" fill="#0d0d0d" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="absolute top-2 left-1/2 -translate-x-1/2 font-mono text-[8px] text-electric-gold/60 tracking-wider">NEURAL NET</span>
        </div>

        {/* Small subtle cinematic sparks */}
        <div
          className="absolute w-3 h-3 rounded-full bg-electric-gold/20 blur-[1px] animate-pulse duration-1000 hidden sm:block"
          style={{
            top: '8%',
            left: '35%',
            transform: `translate(${mouseX * -10}px, ${mouseY * 40}px)`,
          }}
        ></div>
        <div
          className="absolute w-2 h-2 rounded-full bg-white/10 blur-[1px] animate-pulse duration-2000 hidden sm:block"
          style={{
            top: '68%',
            left: '60%',
            transform: `translate(${mouseX * 30}px, ${mouseY * -15}px)`,
          }}
        ></div>
        <div
          className="absolute w-4 h-4 rounded-full bg-electric-gold/15 blur-[2px] hidden sm:block"
          style={{
            bottom: '10%',
            left: '18%',
            transform: `translate(${mouseX * -20}px, ${mouseY * -40}px)`,
          }}
        ></div>
        
      </div>
    </>
  );
}
