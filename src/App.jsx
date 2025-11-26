import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Competencies from './components/Competencies';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NAV_ITEMS } from './data/constants';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Helper for smooth scrolling
  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Intersection Observer for active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      // Lowered threshold to 0.1 (10%) to detect tall sections like Experience (400vh)
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    NAV_ITEMS.forEach(({ href }) => {
      const id = href.replace('#', '');
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#050509] text-[#FFFFFF] font-sans selection:bg-[#4FF0C8] selection:text-[#050509] relative">
      <Navbar activeSection={activeSection} handleSmoothScroll={handleSmoothScroll} />
      <Hero handleSmoothScroll={handleSmoothScroll} />
      <Experience />
      <Competencies />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}