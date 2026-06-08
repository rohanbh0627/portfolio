import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Sparkles, Youtube, Instagram, Linkedin, Mail } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'expertise', label: 'EXPERTISE' },
    { id: 'projects', label: 'PORTFOLIO' },
    { id: 'showreel', label: 'SHOWREEL' },
    { id: 'process', label: 'HOW I CREATE' },
    { id: 'tools', label: 'TOOLS' },
    { id: 'testimonials', label: 'TESTIMONIALS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-matte-black/75 backdrop-blur-md py-4 border-b border-white/5'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 group cursor-pointer focus:outline-none"
            id="brand-logo"
          >
            <div className="w-8 h-8 border-2 border-electric-gold rotate-45 flex items-center justify-center transition-all duration-500 group-hover:rotate-[135deg] group-hover:bg-electric-gold/10">
              <span className="block -rotate-45 font-bold text-[10px] tracking-widest text-electric-gold">RB</span>
            </div>
            <span className="uppercase tracking-[0.3em] text-[11px] font-semibold text-soft-white group-hover:text-electric-gold transition-colors duration-300">
              RB Motion & Films
            </span>
          </button>

          {/* Nav Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/5 p-1 rounded-full backdrop-blur-sm">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-[10px] font-mono tracking-[0.18em] transition-all duration-300 cursor-pointer ${
                  activeSection === link.id
                    ? 'text-electric-gold font-bold'
                    : 'text-white/60 hover:text-white hover:opacity-100'
                }`}
              >
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          {/* Social Icons & Contact CTA - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2.5 text-white/50 border-r border-white/10 pr-4">
              <a href="https://youtube.com" target="_blank" rel="noreferrer" referrerPolicy="no-referrer" className="hover:text-electric-gold transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" referrerPolicy="no-referrer" className="hover:text-electric-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="mailto:rohanspandit9999@gmail.com" className="hover:text-electric-gold transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <button
              onClick={() => handleLinkClick('contact')}
              className="group flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-electric-gold/30 hover:border-electric-gold/80 hover:bg-electric-gold/10 text-xs font-mono text-electric-gold tracking-wide transition-all duration-300 cursor-pointer"
            >
              <span>CONNECT</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full border border-white/10 bg-white/5 text-white/80 hover:text-white hover:bg-white/10 cursor-pointer focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed top-0 left-0 w-full h-screen z-30 bg-matte-black/95 backdrop-blur-xl flex flex-col justify-center px-10 pt-24"
          >
            <div className="flex flex-col gap-5 text-left max-w-sm mx-auto w-full">
              <span className="font-mono text-stone-500 text-[10px] tracking-[0.3em] border-b border-white/5 pb-2">
                NAVIGATION MATRIX
              </span>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center justify-between font-display text-4xl font-extrabold tracking-tight text-left cursor-pointer transition-colors ${
                    activeSection === link.id
                      ? 'text-electric-gold text-glow'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {activeSection === link.id && (
                    <Sparkles className="w-5 h-5 text-electric-gold animate-bounce" />
                  )}
                </button>
              ))}

              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-white/5 text-white/50 text-sm">
                <a href="https://youtube.com" className="hover:text-electric-gold flex items-center gap-1.5 font-mono text-xs">
                  <Youtube className="w-4 h-4" /> YT
                </a>
                <a href="https://instagram.com" className="hover:text-electric-gold flex items-center gap-1.5 font-mono text-xs">
                  <Instagram className="w-4 h-4" /> IG
                </a>
                <a href="https://linkedin.com" className="hover:text-electric-gold flex items-center gap-1.5 font-mono text-xs">
                  <Linkedin className="w-4 h-4" /> LN
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
