import React, { useState, useEffect, useRef, useCallback } from 'react';

export const DIAL_SECTIONS = [
  { id: 'home', label: 'HOME', num: '01', angle: 0 },
  { id: 'about', label: 'ABOUT', num: '02', angle: 60 },
  { id: 'skills', label: 'SKILLS', num: '03', angle: 120 },
  { id: 'projects', label: 'PROJECTS', num: '04', angle: 180 },
  { id: 'experience', label: 'EXPERIENCE', shortLabel: 'EXP', num: '05', angle: 240 },
  { id: 'contact', label: 'CONTACT', num: '06', angle: 300 }
];

export default function RotatingDialNav({ onNavigate }) {
  const [activeSection, setActiveSection] = useState('home');
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isMenuExpanded, setIsMenuExpanded] = useState(false);

  // Guard flag to prevent scroll handler from overriding user click transition
  const isNavigatingRef = useRef(false);
  const navigationTimeoutRef = useRef(null);
  const dialRef = useRef(null);
  const prevAngleRef = useRef(0);

  // Synchronize rotation with scroll position
  const syncWithScroll = useCallback(() => {
    if (isNavigatingRef.current) return;

    const sections = DIAL_SECTIONS.map((s) => ({
      ...s,
      el: document.getElementById(s.id)
    })).filter((s) => s.el !== null);

    if (sections.length === 0) return;

    const scrollY = window.scrollY;
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollMax > 0 ? Math.min(Math.max(scrollY / scrollMax, 0), 1) : 0;

    // Continuous 360-degree rotation across the full page depth
    const computedRotation = progress * 360;
    setRotationDeg(computedRotation);
    prevAngleRef.current = computedRotation;

    // Detect active section based on current viewport center
    const viewportTrigger = scrollY + window.innerHeight * 0.38;
    for (let i = sections.length - 1; i >= 0; i--) {
      if (sections[i].el.offsetTop <= viewportTrigger) {
        setActiveSection(sections[i].id);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', syncWithScroll, { passive: true });
    window.addEventListener('resize', syncWithScroll, { passive: true });
    // Run initial sync
    syncWithScroll();

    return () => {
      window.removeEventListener('scroll', syncWithScroll);
      window.removeEventListener('resize', syncWithScroll);
      if (navigationTimeoutRef.current) clearTimeout(navigationTimeoutRef.current);
    };
  }, [syncWithScroll]);

  // Navigate to target section & rotate wheel to align marker
  const handleSelectSection = (targetId) => {
    const targetSection = DIAL_SECTIONS.find((s) => s.id === targetId);
    if (!targetSection) return;

    setActiveSection(targetId);

    // Calculate nearest continuous angle to target angle
    const currentRot = prevAngleRef.current;
    const targetBase = targetSection.angle;
    // Find closest rotation equivalent to avoid jarring spins
    const currentTurns = Math.floor(currentRot / 360);
    let targetRot = currentTurns * 360 + targetBase;
    
    // Choose minimal distance
    const diff = targetRot - currentRot;
    if (diff > 180) targetRot -= 360;
    if (diff < -180) targetRot += 360;

    setRotationDeg(targetRot);
    prevAngleRef.current = targetRot;

    // Lock scroll synchronization briefly while smooth scrolling executes
    isNavigatingRef.current = true;
    if (navigationTimeoutRef.current) clearTimeout(navigationTimeoutRef.current);

    if (onNavigate) {
      onNavigate(targetId);
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    navigationTimeoutRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
      syncWithScroll();
    }, 750);
  };

  // Keyboard navigation support: Left/Up for previous section, Right/Down for next section
  const handleKeyDown = (e) => {
    const currentIndex = DIAL_SECTIONS.findIndex((s) => s.id === activeSection);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % DIAL_SECTIONS.length;
      handleSelectSection(DIAL_SECTIONS[nextIndex].id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + DIAL_SECTIONS.length) % DIAL_SECTIONS.length;
      handleSelectSection(DIAL_SECTIONS[prevIndex].id);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsMenuExpanded((prev) => !prev);
    } else if (e.key === 'Escape') {
      setIsMenuExpanded(false);
    }
  };

  const activeIndex = DIAL_SECTIONS.findIndex((s) => s.id === activeSection);
  const currentItem = DIAL_SECTIONS[activeIndex] || DIAL_SECTIONS[0];
  const displayLabel = currentItem.shortLabel || currentItem.label;

  return (
    <nav
      className={`rotating-dial-widget ${isHovered ? 'hovered' : ''} ${isFocused ? 'focused' : ''} ${isMenuExpanded ? 'expanded' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsMenuExpanded(false);
      }}
      ref={dialRef}
      role="region"
      aria-label="Orbital Compass Navigation Instrument"
      tabIndex={0}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
          setIsMenuExpanded(false);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="dial-halo-glow" aria-hidden="true" />

      {/* SVG Rotating Outer Ring */}
      <div
        className="dial-rotator-assembly"
        style={{ transform: `rotate(${rotationDeg}deg)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 160 160" className="dial-svg-plate">
          <defs>
            {/* Circular Path for Text */}
            <path
              id="dialBrandedPath"
              d="M 80, 80 m -61, 0 a 61,61 0 1,1 122,0 a 61,61 0 1,1 -122,0"
            />
          </defs>

          {/* Outer Calibrated Rings */}
          <circle cx="80" cy="80" r="77" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.3" fill="none" />
          <circle cx="80" cy="80" r="72" stroke="currentColor" strokeWidth="1.2" opacity="0.45" fill="none" />

          {/* Calibrated Division Marks (24 ticks: 6 major for sections, 18 minor) */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const isMajor = i % 4 === 0; // 0, 60, 120, 180, 240, 300
            const rInner = isMajor ? 62 : 66;
            const rOuter = 72;
            const x1 = 80 + Math.cos(angle) * rInner;
            const y1 = 80 + Math.sin(angle) * rInner;
            const x2 = 80 + Math.cos(angle) * rOuter;
            const y2 = 80 + Math.sin(angle) * rOuter;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth={isMajor ? '2' : '0.8'}
                opacity={isMajor ? '0.9' : '0.35'}
              />
            );
          })}

          {/* Circular Lettering Requested Exactly by User */}
          <text fontSize="6.8" letterSpacing="1.7" fill="currentColor" opacity="0.85" className="dial-curved-text">
            <textPath href="#dialBrandedPath" startOffset="0%">
              ARYAVEER LOHIA • CREATIVE DEVELOPER • DIGITAL EXPERIENCES
            </textPath>
          </text>

          {/* Inner Hub Border */}
          <circle cx="80" cy="80" r="39" stroke="currentColor" strokeWidth="1.2" opacity="0.6" fill="var(--bg-surface)" />
        </svg>

        {/* 6 Clickable Markers Placed Orbitally */}
        {DIAL_SECTIONS.map((sec) => {
          const rad = ((sec.angle - 90) * Math.PI) / 180;
          const leftPercent = 50 + Math.cos(rad) * 44;
          const topPercent = 50 + Math.sin(rad) * 44;
          const isCurrent = activeSection === sec.id;

          return (
            <button
              key={sec.id}
              type="button"
              className={`orbital-node-btn ${isCurrent ? 'active' : ''}`}
              style={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`,
                transform: `translate(-50%, -50%) rotate(-${rotationDeg}deg)`
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleSelectSection(sec.id);
              }}
              title={`Go to ${sec.label}`}
              aria-label={`Jump to ${sec.label}`}
            >
              <span className="node-pip"></span>
            </button>
          );
        })}
      </div>

      {/* Static Core Hub (Displays Current Active Section & Arrow) */}
      <button
        type="button"
        className="dial-static-core-btn"
        onClick={() => setIsMenuExpanded((prev) => !prev)}
        aria-label={`Current section: ${displayLabel}. Click to toggle section selector.`}
        aria-expanded={isMenuExpanded}
      >
        <div className="dial-indicator-arrow" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
            <polygon points="10,2 16,16 10,12 4,16" fill="var(--accent)" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
        <span className="dial-core-label">{displayLabel}</span>
        <span className="dial-core-num">{currentItem.num}</span>
      </button>

      {/* Accessible Quick Hop Section Selector Overlay */}
      <div
        className={`dial-hop-menu ${isMenuExpanded || isHovered || isFocused ? 'visible' : ''}`}
        role="menu"
        aria-label="Direct section navigation"
      >
        {DIAL_SECTIONS.map((sec) => {
          const isSelected = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              role="menuitem"
              className={`dial-hop-item ${isSelected ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                handleSelectSection(sec.id);
                setIsMenuExpanded(false);
              }}
              aria-current={isSelected ? 'true' : undefined}
            >
              <span className="hop-num">{sec.num}</span>
              <span className="hop-label">{sec.label}</span>
              {isSelected && <span className="hop-indicator" aria-hidden="true">●</span>}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
