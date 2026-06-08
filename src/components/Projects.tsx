import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, Sparkles, Filter, ChevronRight, Award, Film, Sliders, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    'All',
    'AI Commercials',
    'Music Videos',
    'Luxury Jewellery Ads',
    'Podcast Productions',
    'Brand Films',
    'Cinematic AI Shorts',
    'Product Advertisements',
    'Social Media Campaigns'
  ];

  // Filter projects based on selected category
  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  // Add event listener to escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when modal open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative min-h-screen w-full bg-matte-black py-24 px-6 sm:px-10 overflow-hidden z-10 border-b border-white/5"
    >
      {/* Background glow spot */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] glow-blur-gold rounded-full opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Header block with side info */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 text-left">
          <div>
            <span className="font-mono text-electric-gold text-[10px] tracking-[0.4em] mb-2 uppercase block">
              // SELECT CASE STUDIES
            </span>
            <h2 className="font-display text-5xl sm:text-7xl font-black tracking-tighter text-soft-white uppercase leading-none">
              PROJECTS
            </h2>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[9px] tracking-wider text-white/50 mt-4 md:mt-0 uppercase">
            <Filter className="w-3 h-3 text-electric-gold" />
            <span>TOTAL: {PROJECTS_DATA.length} ARCHIVES</span>
          </div>
        </div>

        {/* Categories Bar Menu (Horizontally scrollable on mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-6 mb-12 scrollbar-none no-scrollbar w-full border-b border-white/5">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs tracking-wider border transition-all duration-300 select-none whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-electric-gold text-black border-electric-gold font-semibold shadow-[0_4px_20px_rgba(248,177,51,0.25)]'
                  : 'bg-white/5 border-white/5 text-white/60 hover:text-white hover:border-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Apple + Pinterest style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 w-full">
          {filteredProjects.map((project, i) => {
            // Generates organic sized Grid spaces for Pinterest + Apple visual rhythms
            let gridColClass = 'lg:col-span-2'; // Default
            if (i === 1 || i === 4) {
              gridColClass = 'lg:col-span-4'; // Stretch double
            }

            return (
              <motion.div
                key={project.id}
                layoutId={`card-container-${project.id}`}
                viewport={{ once: true }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setActiveProject(project)}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className={`${gridColClass} cursor-pointer select-none group flex flex-col relative`}
              >
                {/* Media Wrapper */}
                <div className="w-full aspect-[16/10] lg:aspect-auto lg:h-[350px] xl:h-[400px] rounded-3xl overflow-hidden bg-charcoal-matte border border-white/5 relative p-1.5 transition-all duration-500 hover:border-electric-gold/30 group-hover:shadow-[0_20px_50px_rgba(248,177,51,0.08)]">
                  <div className="w-full h-full rounded-[18px] overflow-hidden relative">
                    
                    {/* Dark overlay for typography focus */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-matte-black/95 via-matte-black/50 to-transparent z-10 p-5 select-none flex flex-col items-start text-left">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-mono text-[9px] tracking-widest text-electric-gold bg-electric-gold/10 border border-electric-gold/20 px-2.5 py-0.5 rounded-full uppercase">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-2xl text-soft-white tracking-wide group-hover:text-electric-gold transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="font-sans text-xs text-white/50 leading-relaxed mt-1 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Autoplay video preview on Hover */}
                    <AnimatePresence>
                      {hoveredProjectId === project.id ? (
                        <motion.div
                          key="preview-video"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-0 z-0 h-full w-full object-cover"
                        >
                          <video
                            src={project.videoUrl}
                            muted
                            loop
                            playsInline
                            autoPlay
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover brightness-75 scale-105"
                          />
                        </motion.div>
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 brightness-[0.7]"
                        />
                      )}
                    </AnimatePresence>

                    {/* Camera view target vectors inside card corners */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/25 pointer-events-none z-10"></div>
                    <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/25 pointer-events-none z-10"></div>
                    <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/25 pointer-events-none z-10"></div>
                    <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/25 pointer-events-none z-10"></div>

                    {/* Hover micro CTA indicator */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-electric-gold border border-electric-gold/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-110 z-20">
                      <Play className="w-5 h-5 text-black fill-black" strokeWidth="3" />
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Case Study Fullscreen Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 md:p-8"
          >
            {/* Modal Body Container */}
            <motion.div
              layoutId={`card-container-${activeProject.id}`}
              className="bg-charcoal-matte border border-white/10 rounded-[32px] w-full max-w-5xl overflow-hidden glass-panel flex flex-col md:max-h-[85vh] relative text-left"
            >
              
              {/* Close Button top-right */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-6 right-6 z-50 p-2.5 rounded-full border border-white/10 hover:border-white/25 bg-black/75 hover:bg-black/95 text-white/70 hover:text-white transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-electric-gold"
                aria-label="Close project modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 md:h-full overflow-y-auto">
                
                {/* Visual Video Column */}
                <div className="md:col-span-7 bg-black flex flex-col justify-center relative select-none md:border-r border-white/10 min-h-[250px] sm:min-h-[400px]">
                  
                  {/* Premium Case Video Player */}
                  <video
                    src={activeProject.videoUrl}
                    controls
                    autoPlay
                    loop
                    playsInline
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover max-h-[450px] md:max-h-full"
                  />

                  {/* Camera view details */}
                  <div className="absolute top-4 left-4 font-mono text-[9px] text-electric-gold tracking-widest bg-black/60 border border-electric-gold/20 p-1.5 rounded">
                    CINEMATIC PREVIEW ACTIVATED
                  </div>
                </div>

                {/* Technical Case Study Content Column */}
                <div className="md:col-span-5 p-8 overflow-y-auto flex flex-col bg-charcoal-matte select-none">
                  
                  {/* Category Pill and Subtitle */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-mono text-[9.5px] tracking-widest text-electric-gold bg-electric-gold/10 border border-electric-gold/25 px-3 py-1 rounded-full uppercase">
                      {activeProject.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2.5xl sm:text-3xl font-black text-soft-white uppercase leading-none mb-4">
                    {activeProject.title}
                  </h3>

                  {/* Story segment */}
                  <div className="flex flex-col gap-2 border-b border-white/5 pb-5">
                    <span className="font-mono text-[9.5px] text-zinc-500 tracking-wider uppercase flex items-center gap-1.5 font-medium">
                      <Film className="w-3.5 h-3.5 text-zinc-400" />
                      THE NARRATIVE BRIEF
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                      {activeProject.story}
                    </p>
                  </div>

                  {/* Behind the scenes */}
                  <div className="flex flex-col gap-2 border-b border-white/5 py-5">
                    <span className="font-mono text-[9.5px] text-zinc-500 tracking-wider uppercase flex items-center gap-1.5 font-medium">
                      <Sliders className="w-3.5 h-3.5 text-zinc-400" />
                      BEHIND THE SCENES
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {activeProject.behindTheScenes}
                    </p>
                  </div>

                  {/* Tools list */}
                  <div className="py-5 border-b border-white/5">
                    <span className="font-mono text-[9.5px] text-zinc-500 tracking-wider uppercase block mb-3 font-medium">
                      AI MODEL SYSTEMS INVOLVED
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tools.map((tm, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded bg-white/5 border border-white/10 font-mono text-[9.5px] text-white/80"
                        >
                          {tm}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Results and metric outputs */}
                  <div className="pt-5 flex flex-col gap-2.5 mt-auto">
                    <span className="font-mono text-[9.5px] text-electric-gold tracking-widest uppercase flex items-center gap-1.5 font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      PROJECT PERFORMANCE METRIC
                    </span>
                    <div className="flex items-center gap-2 p-3 bg-electric-gold/5 border border-electric-gold/25 rounded-2xl">
                      <CheckCircle2 className="w-5 h-5 text-electric-gold shrink-0" />
                      <span className="font-mono text-xs text-electric-gold-bright tracking-wide font-medium">
                        {activeProject.results}
                      </span>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
