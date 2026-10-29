import React, { useState, useEffect, useRef } from 'react';

const SECTIONS = [
  { id: 'home', label: 'HOME', angle: 0 },
  { id: 'about', label: 'ABOUT', angle: 60 },
  { id: 'skills', label: 'SKILLS', angle: 120 },
  { id: 'projects', label: 'PROJECTS', angle: 180 },
  { id: 'experience', label: 'EXP', angle: 240 },
  { id: 'contact', label: 'CONTACT', angle: 300 }
];

export default function RotatingDialNav({ onNavigate }) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollRotation, setScrollRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dialRef = useRef(null);
  const dragStartAngle = useRef(0);
  const dragBaseRotation = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (isDragging) return;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      // Rotate 360 degrees across full scroll
      setScrollRotation(progress * 360);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(SECTIONS[i].id);
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDragging]);

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Drag interaction to turn the dial
  const handlePointerDown = (e) => {
    if (!dialRef.current) return;
    setIsDragging(true);
    const rect = dialRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    dragStartAngle.current = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
    dragBaseRotation.current = scrollRotation;
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !dialRef.current) return;
    const rect = dialRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
    const delta = currentAngle - dragStartAngle.current;
    const newRot = dragBaseRotation.current + delta;
    setScrollRotation(newRot);

    // Find nearest section
    const normalized = ((newRot % 360) + 360) % 360;
    let closest = SECTIONS[0];
    let minDiff = 360;
    SECTIONS.forEach((s) => {
      const diff = Math.min(Math.abs(normalized - s.angle), 360 - Math.abs(normalized - s.angle));
      if (diff < minDiff) {
        minDiff = diff;
        closest = s;
      }
    });
    if (closest.id !== activeSection) {
      setActiveSection(closest.id);
    }
  };

  const handlePointerUp = () => {
    if (isDragging) {
      setIsDragging(false);
      handleSectionClick(activeSection);
    }
  };

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeSection);
  const activeLabel = SECTIONS[activeIndex]?.label || 'HOME';

  return (
    <div
      className={`rotating-dial-widget ${isHovered ? 'hovered' : ''} ${isDragging ? 'dragging' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsDragging(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      ref={dialRef}
      role="navigation"
      aria-label="Orbital Dial Navigation Instrument"
    >
      <div className="dial-halo-glow" aria-hidden="true" />

      {/* SVG Instrument Dial */}
      <svg
        viewBox="0 0 160 160"
        className="dial-svg-plate"
        style={{ transform: `rotate(${scrollRotation}deg)` }}
        aria-hidden="true"
      >
        <defs>
          <path
            id="dialTextPath"
            d="M 80, 80 m -60, 0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
          />
        </defs>

        {/* Outer Fine Calibrated Ring */}
        <circle cx="80" cy="80" r="76" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.35" fill="none" />
        <circle cx="80" cy="80" r="71" stroke="currentColor" strokeWidth="1.2" opacity="0.5" fill="none" />

        {/* 12 Cardinal Tick Marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          const x1 = 80 + Math.cos(a) * 65;
          const y1 = 80 + Math.sin(a) * 65;
          const x2 = 80 + Math.cos(a) * 71;
          const y2 = 80 + Math.sin(a) * 71;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth={i % 3 === 0 ? '2' : '1'}
              opacity={i % 3 === 0 ? '0.85' : '0.4'}
            />
          );
        })}

        {/* Circular Typography */}
        <text fontSize="7.2" letterSpacing="2.8" fill="currentColor" opacity="0.8" className="dial-curved-text">
          <textPath href="#dialTextPath">
            ARYAVEER LOHIA \u2022 EXPERIENCES \u2022 2026 \u2022 CYBER
          </textPath>
        </text>

        {/* Inner Hub Circle */}
        <circle cx="80" cy="80" r="38" stroke="currentColor" strokeWidth="1.2" fill="var(--bg-surface)" opacity="0.95" />
      </svg>

      {/* Static Center Core (Does not rotate with the rim) */}
      <div className="dial-static-core">
        <div className="dial-north-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2">
            <polygon points="12,3 18,17 12,13 6,17" fill="var(--accent)" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
        <div className="dial-active-text">{activeLabel}</div>
        <div className="dial-index-sub">0{activeIndex + 1}</div>
      </div>

      {/* Interactive Quick-Hop Section Buttons around the Dial in Hover State */}
      <div className="dial-hop-menu" aria-label="Quick section selector">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            type="button"
            className={`dial-hop-node ${activeSection === sec.id ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              handleSectionClick(sec.id);
            }}
            title={`Navigate to ${sec.label}`}
            aria-label={`Jump to ${sec.label}`}
          >
            <span className="node-num">0{idx + 1}</span>
            <span className="node-label">{sec.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
