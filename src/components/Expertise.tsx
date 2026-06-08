import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Film, Sparkles, Layers, Tv, Crown, Sliders, LayoutGrid, Award, FilmIcon } from 'lucide-react';

interface SkillCardProps {
  key?: React.Key;
  title: string;
  description: string;
  icon: React.ReactNode;
  glowClass: string;
  index: number;
}

function SkillCard({ title, description, icon, glowClass, index }: SkillCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setCoords({ x: x / (rect.width / 2), y: y / (rect.height / 2) });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        transformStyle: 'preserve-3d',
        rotateX: isHovered ? coords.y * -10 : 0,
        rotateY: isHovered ? coords.x * 10 : 0,
      }}
      className="relative rounded-[22px] border border-white/5 bg-charcoal-matte/45 backdrop-blur-md p-6 sm:p-8 flex flex-col text-left transition-colors duration-300 hover:border-electric-gold/20 select-none cursor-pointer group h-full z-10"
    >
      {/* Light sheen sweeping across card background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent pointer-events-none rounded-[22px]"></div>
      
      {/* Dynamic Glow Light behind icon */}
      <div className={`absolute -top-6 -left-6 w-32 h-32 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${glowClass}`} />

      {/* Card Header Screen overlay lines */}
      <div className="absolute top-4 right-4 font-mono text-[8px] text-white/20 tracking-wider">
        SYS_SKL_0{index + 1}
      </div>

      {/* Icon Frame */}
      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-soft-white group-hover:text-electric-gold group-hover:bg-electric-gold/10 group-hover:border-electric-gold/30 transition-all duration-300 mb-6">
        {icon}
      </div>

      {/* Details */}
      <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-soft-white group-hover:text-electric-gold transition-colors duration-300">
        {title}
      </span>
      <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed mt-2">
        {description}
      </p>

      {/* Micro tech detail bottom right */}
      <div className="flex items-center gap-1.5 mt-auto pt-6 font-mono text-[8.5px] text-white/30 lowercase">
        <span className="w-1 h-1 rounded-full bg-electric-gold/40"></span>
        <span>processed node ok</span>
      </div>
    </motion.div>
  );
}

export default function Expertise() {
  const skillsList = [
    {
      title: 'AI Filmmaking',
      description: 'Engineering detailed cinematic screenplays, camera instructions, character plates, and temporal consistency flows.',
      icon: <Film className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-electric-gold/10',
    },
    {
      title: 'Prompt Engineering',
      description: 'Mastering seed-weights, custom physical models, light leaks weighting, aspect ratio controls, and lighting grids.',
      icon: <Sparkles className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-amber-500/10',
    },
    {
      title: 'Video Editing',
      description: 'Clean high-density timeline rendering, custom soundscapes audio-level mappings, speed ramps, and frame loops.',
      icon: <Layers className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-orange-500/10',
    },
    {
      title: 'Motion Graphics',
      description: 'Designing highly cinematic typography overlays, 3D titles and lower thirds matching premium filmic textures.',
      icon: <Tv className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-yellow-500/10',
    },
    {
      title: 'Visual Effects (VFX)',
      description: 'Composing advanced green screen keying plates, 3D particles tracking and multi-point spatial interpolation.',
      icon: <Sliders className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-amber-400/10',
    },
    {
      title: 'Creative Direction',
      description: 'Assembling visual assets, mood boards, script timing cues, and full production workflows for high-end bands.',
      icon: <Crown className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-yellow-600/10',
    },
    {
      title: 'Storyboarding',
      description: 'Iterative asset previews, quick wireframes, visual script timelines, and model consistency configurations.',
      icon: <LayoutGrid className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-stone-500/10',
    },
    {
      title: 'Brand Films',
      description: 'Creating premium commercials utilizing emotional Super 8 textures, luxury reflection shadows, and deep gold grading.',
      icon: <Award className="w-6 h-6 stroke-[1.5]" />,
      glowClass: 'bg-electric-gold/15',
    }
  ];

  return (
    <section
      id="expertise"
      className="relative min-h-screen w-full bg-matte-black py-24 px-6 sm:px-10 overflow-hidden z-10"
    >
      {/* Background radial effects */}
      <div className="absolute top-1/4 right-[5%] w-[400px] h-[400px] glow-blur-gold rounded-full opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full">
        
        {/* Left/Right Header structure */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 text-left w-full">
          <div>
            <span className="font-mono text-electric-gold text-[10px] tracking-[0.4em] mb-2 uppercase block">
              // RECONSTRUCTING HUMAN VISION
            </span>
            <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter text-soft-white uppercase leading-none">
              EXPERTISE
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-zinc-500 max-w-sm mt-4 md:mt-0 leading-relaxed">
            Harnessing the maximum thresholds of creative generative algorithms paired with classic, professional post-production masteries.
          </p>
        </div>

        {/* 3D Floating Grid of Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {skillsList.map((skill, index) => (
            <SkillCard
              key={index}
              title={skill.title}
              description={skill.description}
              icon={skill.icon}
              glowClass={skill.glowClass}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
