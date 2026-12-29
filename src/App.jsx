import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { sectionIds } from './data/navigation';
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

  // A shared fragment can arrive before React has mounted the sections.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!sectionIds.includes(id) || id === 'home') return;

    let cancelled = false;
    const initialScroll = window.scrollY;
    document.fonts.ready.then(() => {
      if (cancelled || window.scrollY !== initialScroll || window.location.hash !== '#' + id) return;
      const section = document.getElementById(id);
      if (!section) return;
      const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - 72);
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(top, { immediate: true });
      } else {
        window.scrollTo({ top, behavior: 'instant' });
      }
    });
    return () => { cancelled = true; };
  }, []);

  // Track Home 3D sculpture scroll response
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroEl = document.getElementById('home');
      if (!heroEl) return;
      const heroHeight = heroEl.offsetHeight || window.innerHeight;
      const progress = Math.min(Math.max(scrollY / (heroHeight * 0.9), 0), 1);
      setPortalProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section navigation coordinator with cinematic gliding scroll
  const handleNavigateSection = (targetId) => {
    const el = targetId === 'home' ? (document.getElementById('home') || document.body) : document.getElementById(targetId);
    if (!el && targetId !== 'home') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (el) {
        el.scrollIntoView({ behavior: 'auto' });
      }
      return;
    }

    const currentScroll = window.scrollY;
    const targetScroll = targetId === 'home' ? 0 : Math.max(0, el.offsetTop - 72);
    const distance = Math.abs(targetScroll - currentScroll);

    // If already at or very close to section, do nothing
    if (distance < 12) return;

    // Cinematic adaptive duration based on travel distance
    // nearby: 0.9s - 1.1s, mid-range: 1.2s - 1.5s, full page span: up to 1.8s
    let duration = 0.9;
    if (distance > 2400) {
      duration = 1.75;
    } else if (distance > 1200) {
      duration = 1.45;
    } else if (distance > 500) {
      duration = 1.15;
    }

    // Smooth power-based ease-in-out curve for cinematic gliding
    const glideEasing = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetId === 'home' ? 0 : targetScroll, {
        duration,
        easing: glideEasing,
        immediate: false,
        lock: false // Allow user gestures to immediately interrupt navigation
      });
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    }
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
      '#about, #skills, #projects, #experience, #certificates, #contact, .skill-category-card, .project-gallery-card, .timeline-item'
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
            <Hero onSelectProject={setSelectedProject} portalProgress={portalProgress} onNavigate={handleNavigateSection} />
            <About onOpenResume={() => setIsResumeOpen(true)} />
            <Skills />
            <Projects onSelectProject={setSelectedProject} />
            <Experience />
            <Certifications />
            <Contact />
          </main>
          <Footer onNavigate={handleNavigateSection} />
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
