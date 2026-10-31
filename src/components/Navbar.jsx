import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Check, X } from 'lucide-react';

export default function Navbar({ onNavigate }) {
  const { currentTheme, setTheme, allThemes, isThemeMenuOpen, setIsThemeMenuOpen } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const themeDropdownRef = useRef(null);

  const navLinks = [
    { label: 'HOME', num: '01', href: '#home', id: 'home' },
    { label: 'ABOUT', num: '02', href: '#about', id: 'about' },
    { label: 'SKILLS', num: '03', href: '#skills', id: 'skills' },
    { label: 'PROJECTS', num: '04', href: '#projects', id: 'projects' },
    { label: 'EXPERIENCE', num: '05', href: '#experience', id: 'experience' },
    { label: 'CONTACT', num: '06', href: '#contact', id: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sections[i]);
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click-outside handler to close theme dropdown
  useEffect(() => {
    if (!isThemeMenuOpen) return;
    const handleClickOutside = (e) => {
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(e.target)) {
        setIsThemeMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsThemeMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isThemeMenuOpen, setIsThemeMenuOpen]);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(targetId);
    } else {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="navbar-wrapper">
      <div className="navbar-container">
        {/* Brandmark Rosette & Stacked Editorial Name */}
        <a href="#home" className="brand-logo" onClick={(e) => handleNavClick(e, 'home')}>
          <svg viewBox="0 0 100 100" className="brand-rosette" fill="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="2.8" transform="rotate(0 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="2.8" transform="rotate(30 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="2.8" transform="rotate(60 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="2.8" transform="rotate(90 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="2.8" transform="rotate(120 50 50)" />
            <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="2.8" transform="rotate(150 50 50)" />
            <circle cx="50" cy="50" r="10" fill="var(--accent)" stroke="currentColor" strokeWidth="2.4" />
            <circle cx="50" cy="50" r="3.5" fill="currentColor" />
          </svg>
          <div className="brand-name-group">
            <span className="brand-first">ARYAVEER</span>
            <span className="brand-last">LOHIA <sup>®</sup></span>
          </div>
        </a>

        {/* Center Desktop Navigation: 2 Rows (Label / Number) */}
        <nav className="nav-desktop" aria-label="Main Navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <span className="nav-label">{item.label}</span>
                <span className="nav-num">{item.num}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Themes Pill & Minimal Hamburger Toggle */}
        <div className="nav-controls">
          {/* Themes Pill Button */}
          <div className="themes-dropdown-wrapper" ref={themeDropdownRef}>
            <button
              type="button"
              className={`themes-pill-btn ${isThemeMenuOpen ? 'active' : ''}`}
              onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
              aria-expanded={isThemeMenuOpen}
              aria-haspopup="listbox"
              aria-label="Toggle theme selection menu"
            >
              <span className="themes-text">THEMES</span>
              <span className="themes-indicator-dot"></span>
            </button>

            {/* Themes Dropdown Panel */}
            {isThemeMenuOpen && (
              <div
                className="themes-popover"
                role="listbox"
                aria-label="Select colour palette"
              >
                <div className="themes-popover-header">SELECT PALETTE</div>
                <div className="themes-list">
                  {Object.entries(allThemes).map(([key, t]) => {
                    const isSelected = currentTheme === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`theme-option-btn ${isSelected ? 'selected' : ''}`}
                        onClick={() => {
                          setTheme(key);
                          setIsThemeMenuOpen(false);
                        }}
                      >
                        <div className="theme-option-dot" style={{ backgroundColor: t.dotColor }}></div>
                        <div className="theme-option-info">
                          <span className="theme-option-name">{t.name}</span>
                          <span className="theme-option-desc">{t.subtitle}</span>
                        </div>
                        {isSelected && <Check size={16} className="theme-check-icon" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Minimal 2-Bar Hamburger Toggle Icon */}
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X size={22} />
            ) : (
              <svg viewBox="0 0 24 16" width="22" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="2" y1="3" x2="22" y2="3" />
                <line x1="6" y1="13" x2="22" y2="13" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer-inner">
            <nav className="mobile-nav-links">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="mobile-nav-item"
                >
                  <span className="mobile-nav-num">{item.num}</span>
                  <span className="mobile-nav-label">{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="mobile-theme-section">
              <span className="mobile-theme-title">PALETTE:</span>
              <div className="mobile-theme-buttons">
                {Object.entries(allThemes).map(([key, t]) => (
                  <button
                    key={key}
                    type="button"
                    className={`mobile-theme-pill ${currentTheme === key ? 'active' : ''}`}
                    onClick={() => {
                      setTheme(key);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <span className="dot" style={{ backgroundColor: t.dotColor }}></span>
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
