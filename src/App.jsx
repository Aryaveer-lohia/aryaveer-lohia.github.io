import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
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
  const [portalProgress, setPortalProgress] = useState(0);

  const lenisRef = useRef(null);

  // Initialize Lenis for smooth spatial interpolation
  useEffect(() => {
    // Respect reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const animId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track Home -> About crystal-portal scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroEl = document.getElementById('home');
      const aboutEl = document.getElementById('about');

      if (!heroEl || !aboutEl) return;

      const heroHeight = heroEl.offsetHeight || window.innerHeight;
      // Portal effect covers from top of hero through the entry of about
      const portalRange = heroHeight * 0.85;
      const progress = Math.min(Math.max(scrollY / portalRange, 0), 1);
      setPortalProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section navigation coordinator
  const handleNavigateSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const currentScroll = window.scrollY;
    const targetScroll = el.offsetTop;
    setTransitionDir(targetScroll > currentScroll ? 'down' : 'up');

    setIsTransitioning(true);

    setTimeout(() => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.2, offset: 0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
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
      '#skills, #projects, #experience, #contact, .skill-category-card, .project-gallery-card, .timeline-item'
    );
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, [currentTheme]);

  return (
    <div className={`portfolio-app-root theme-mode-${currentTheme}`}>
      <CustomCursor />
      <GrainOverlay />

      {/* Section Transition Scanner Layer */}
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
            <Hero onSelectProject={setSelectedProject} portalProgress={portalProgress} />
            <About onOpenResume={() => setIsResumeOpen(true)} portalProgress={portalProgress} />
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
