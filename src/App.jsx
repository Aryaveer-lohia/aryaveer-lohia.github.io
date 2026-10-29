import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import CustomCursor from './components/CustomCursor';
import GrainOverlay from './components/GrainOverlay';
import RotatingDialNav from './components/RotatingDialNav';
import SectionTransitionLayer from './components/SectionTransitionLayer';
import './index.css';

function MainPortfolio() {
  const { currentTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDir, setTransitionDir] = useState('down');

  // Trigger high-end transition curtain when jumping between sections
  const handleNavigateSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const currentScroll = window.scrollY;
    const targetScroll = el.offsetTop;
    setTransitionDir(targetScroll > currentScroll ? 'down' : 'up');

    setIsTransitioning(true);

    // Scroll smoothly as the curtain sweeps
    setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth' });
    }, 120);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 600);
  };

  // Intersection observer to trigger staggered entrance animations per section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.15 }
    );

    const sections = document.querySelectorAll(
      '#about, #skills, #projects, #experience, #contact, .about-visual-col, .about-content-col, .skill-category-card, .project-gallery-card, .timeline-item'
    );
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, [currentTheme]);

  return (
    <div className={`portfolio-app-root theme-mode-${currentTheme}`}>
      <CustomCursor />
      <GrainOverlay />
      
      {/* High-speed Section Transition Scanner Layer */}
      <SectionTransitionLayer
        active={isTransitioning}
        theme={currentTheme}
        direction={transitionDir}
      />

      {/* Rotating Dial Navigator Widget */}
      <RotatingDialNav onNavigate={handleNavigateSection} />

      {/* Outer Museum / Editorial Canvas Border Frame */}
      <div className="portfolio-canvas-frame">
        <div className="portfolio-inner-canvas">
          <Navbar onNavigate={handleNavigateSection} />
          <main id="main-content" role="main">
            <Hero onSelectProject={setSelectedProject} />
            <About onOpenResume={() => setIsResumeOpen(true)} />
            <Skills />
            <Projects onSelectProject={setSelectedProject} />
            <Experience />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>

      {/* Case Study Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Verified Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainPortfolio />
    </ThemeProvider>
  );
}
