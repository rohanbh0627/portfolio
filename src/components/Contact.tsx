import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, ArrowUpRight, CheckCircle2, Sparkles, Sliders, Youtube, Instagram, Linkedin, Globe, Mail, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'AI Film / Short',
    budget: '$5,000 - $10,000',
    message: ''
  });
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const budgetOptions = [
    '<$2,000',
    '$2,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000+'
  ];

  const projectTypes = [
    'AI Film / Short',
    'Luxury Ad / Commercial',
    'Music Video',
    'Podcast Visuals',
    'Brand Campaign',
    'Other Exploration'
  ];

  // Map icon strings to real lucide component nodes
  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'Youtube': return <Youtube className="w-4 h-4 shrink-0" />;
      case 'Instagram': return <Instagram className="w-4 h-4 shrink-0" />;
      case 'Linkedin': return <Linkedin className="w-4 h-4 shrink-0" />;
      case 'Globe': return <Globe className="w-4 h-4 shrink-0" />;
      case 'MessageCircle': return <MessageCircle className="w-4 h-4 shrink-0" />;
      default: return <Mail className="w-4 h-4 shrink-0" />;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all mandatory fields before dispatching.');
      return;
    }
    setLoading(true);
    // Mimic real client-side dispatch transmission over 1.2s local delay
    setTimeout(() => {
      setLoading(false);
      setIsSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'AI Film / Short',
        budget: '$5,000 - $10,000',
        message: ''
      });
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full bg-matte-black py-24 px-6 sm:px-10 overflow-hidden z-10 border-b border-white/5"
    >
      {/* Background glow spot */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] glow-blur-gold rounded-full opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10 pt-10">
        
        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Massive Typography and Socials Links */}
          <div className="lg:col-span-6 text-left flex flex-col pt-4 select-none">
            
            <div className="flex items-center gap-2.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[9px] tracking-widest text-zinc-400 w-fit mb-6 uppercase">
              <Sparkles className="w-3.5 h-3.5 text-electric-gold animate-bounce" />
              <span>TRANSMISSION HUB OPEN FOR INQUIRIES</span>
            </div>

            {/* Massive typography */}
            <div className="font-display font-black leading-[0.85] text-soft-white tracking-tighter flex flex-col gap-0 mb-10">
              <span className="text-[10vw] sm:text-[7vw] lg:text-[5vw] xl:text-[5.5vw]">LET'S CREATE</span>
              <span className="text-[10vw] sm:text-[7vw] lg:text-[5vw] xl:text-[5.5vw] text-stroke tracking-[-0.03em]"
                    style={{ WebkitTextStroke: '1.5px rgba(245,245,245,0.85)', color: 'transparent' }}>
                SOMETHING
              </span>
              <span className="text-[10vw] sm:text-[7vw] lg:text-[5vw] xl:text-[5.5vw] text-electric-gold text-glow">
                EXTRAORDINARY
              </span>
            </div>

            <p className="font-sans text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed mb-10">
              Have a cinema-scale brief, luxury jewellery dynamic commercial, music video, or generic creative challenge to tackle? Send a note, and let's craft a beautiful story.
            </p>

            {/* Contact Social Links Matrix Grid */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-[9px] text-zinc-500 tracking-wider uppercase block">
                DIRECT COMMUNICATIONS NETWORKS
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    referrerPolicy="no-referrer"
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-electric-gold/20 hover:text-electric-gold hover:bg-electric-gold/5 font-mono text-xs text-white/70 transition-all duration-300"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                      {getSocialIcon(link.icon)}
                    </div>
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500 ml-auto group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <div className="w-full max-w-xl rounded-[32px] border border-white/10 p-6 sm:p-10 bg-charcoal-matte/55 backdrop-blur-md glass-panel relative overflow-hidden text-left shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
              
              <AnimatePresence mode="wait">
                {!isSubmitSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="flex flex-col gap-6"
                  >
                    
                    {/* Input Name */}
                    <div className="flex flex-col text-left gap-2">
                      <label className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase font-medium">
                        01. COMPLETE CLIENT NAME *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Rohan Bhardwaj"
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 font-sans text-sm text-soft-white placeholder-zinc-600 focus:outline-none focus:border-electric-gold/50 focus:bg-white/10 transition-colors"
                      />
                    </div>

                    {/* Input Email */}
                    <div className="flex flex-col text-left gap-2">
                      <label className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase font-medium">
                        02. TRANSACTION EMAIL *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="co_designer@films.com"
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 font-sans text-sm text-soft-white placeholder-zinc-600 focus:outline-none focus:border-electric-gold/50 focus:bg-white/10 transition-colors"
                      />
                    </div>

                    {/* Project Type Choices Grid */}
                    <div className="flex flex-col text-left gap-2">
                      <label className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase font-medium">
                        03. PROJECT CLASSIFICATION
                      </label>
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        {projectTypes.map((type, id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setFormData(p => ({ ...p, projectType: type }))}
                            className={`px-3 py-2.5 rounded-xl font-mono text-[9.5px] border text-left transition-all truncate select-none cursor-pointer ${
                              formData.projectType === type
                                ? 'bg-electric-gold/15 border-electric-gold text-electric-gold font-semibold'
                                : 'bg-white/5 border-white/5 text-white/60 hover:border-white/10 hover:text-white'
                            }`}
                          >
                            <span>{type}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget parameters selection */}
                    <div className="flex flex-col text-left gap-2">
                      <label className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase font-medium">
                        04. ESTIMATED SPACE BUDGET
                      </label>
                      <div className="grid grid-cols-4 gap-2 mt-1">
                        {budgetOptions.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setFormData(p => ({ ...p, budget: opt }))}
                            className={`py-2 rounded-lg font-mono text-[9.5px] border text-center transition-all select-none cursor-pointer ${
                              formData.budget === opt
                                ? 'bg-electric-gold/15 border-electric-gold text-electric-gold font-semibold'
                                : 'bg-white/5 border-white/5 text-white/50 hover:border-white/10 hover:text-white'
                            }`}
                          >
                            <span>{opt}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Input Message */}
                    <div className="flex flex-col text-left gap-2">
                      <label className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase font-medium">
                        05. CREATIVE BRIEF MATRICES *
                      </label>
                      <textarea
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Tell me about the story parameters, timelines, concept details..."
                        className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 font-sans text-sm text-soft-white placeholder-zinc-600 focus:outline-none focus:border-electric-gold/50 focus:bg-white/10 transition-colors"
                      />
                    </div>

                    {/* Submit dispatch Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="group flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-electric-gold to-yellow-500 hover:from-electric-gold-bright hover:to-electric-gold text-black font-mono font-bold text-xs tracking-widest transition-all duration-300 transform active:scale-[0.98] select-none cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                          <span>TRANSMITTING DIRECT SECURE NODE...</span>
                        </>
                      ) : (
                        <>
                          <span>DISPATCH TRANSMISSION</span>
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center justify-center text-center py-12 select-none"
                  >
                    <CheckCircle2 className="w-16 h-16 text-electric-gold animate-bounce mb-6" strokeWidth="1.5" />
                    
                    <h4 className="font-display font-extrabold text-2xl text-soft-white uppercase mb-2">
                      TRANSMISSION DISPATCHED
                    </h4>
                    <span className="font-mono text-[9.5px] text-electric-gold tracking-widest bg-electric-gold/10 px-3 py-1 border border-electric-gold/25 rounded-full uppercase mb-6">
                      SECURE ID: #{Math.floor(Math.random() * 90000) + 10000}
                    </span>

                    <p className="font-sans text-zinc-400 text-sm max-w-sm leading-relaxed mb-8">
                      Your creative parameters have synchronized successfully with Rohan Bhardwaj's communications terminal. A response node will assemble inside your inbox over the next 12 hours.
                    </p>

                    <button
                      onClick={() => setIsSubmitSuccess(false)}
                      className="px-6 py-2.5 rounded-full border border-white/10 hover:border-white/30 bg-white/5 text-xs text-soft-white font-mono hover:text-white transition-colors cursor-pointer"
                    >
                      SEND ANOTHER TRANSMISSION
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
