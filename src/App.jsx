import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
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
import './index.css';

function MainPortfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="portfolio-app-root">
      <CustomCursor />
      <GrainOverlay />

      {/* Outer Museum / Editorial Canvas Border Frame */}
      <div className="portfolio-canvas-frame">
        <div className="portfolio-inner-canvas">
          <Navbar />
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
