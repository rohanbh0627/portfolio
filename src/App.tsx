/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import Showreel from './components/Showreel';
import Process from './components/Process';
import Tools from './components/Tools';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InteractiveEnvironment from './components/InteractiveEnvironment';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Dynamic Mouse Parallax coordinates calculation (-1 to 1 bounds)
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (event.clientX / innerWidth) * 2 - 1;
      const y = (event.clientY / innerHeight) * 2 - 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection threshold observer to track active navbar selection state over scrolling coords
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'hero',
        'about',
        'expertise',
        'projects',
        'showreel',
        'process',
        'tools',
        'testimonials',
        'contact'
      ];
      
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      setActiveSection(sectionId);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-matte-black text-soft-white overflow-hidden w-full selection:bg-electric-gold selection:text-black">
      
      {/* Film Grain & Floating Parallax Environment Layer */}
      <div className="film-grain"></div>
      <InteractiveEnvironment mouseX={mousePosition.x} mouseY={mousePosition.y} />

      {/* Navigation Top Header Bar */}
      <Navbar onNavigate={handleNavigateToSection} activeSection={activeSection} />

      {/* Main Long-scrolling Cinematic Layout sections */}
      <main className="relative w-full z-10">
        
        {/* Section 1: Hero Cover */}
        <Hero onNavigate={handleNavigateToSection} mouseX={mousePosition.x} mouseY={mousePosition.y} />

        {/* Section 2: About Biography */}
        <About />

        {/* Section 3: Skill Expertise Grid */}
        <Expertise />

        {/* Section 4: Categorized Portfolio Projects */}
        <Projects />

        {/* Section 5: Direct Showreel Reel loop */}
        <Showreel />

        {/* Section 6: Creation Timeline Steps */}
        <Process />

        {/* Section 7: Models & Applications stack */}
        <Tools />

        {/* Section 8: Testimonial Reviews marquee */}
        <Testimonials />

        {/* Section 9: Intake Form and Networks map */}
        <Contact />

      </main>

      {/* Section 10 + Footer */}
      <Footer onNavigate={handleNavigateToSection} />

    </div>
  );
}
