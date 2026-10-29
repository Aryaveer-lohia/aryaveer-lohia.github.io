import React from 'react';
import ThreeHeroScene from './ThreeHeroScene';
import TerminalCard from './TerminalCard';
import FeaturedStrip from './FeaturedStrip';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { Mail, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Hero({ onSelectProject }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section" aria-label="Hero Section">
      {/* Left Sidebar Accent Column (Socials & Soundwave) */}
      <aside className="hero-sidebar-left" aria-label="Quick Links & Status">
        <div className="sidebar-top-status">
          <span className="live-dot" title="Available now"></span>
          <span className="sidebar-line"></span>
        </div>

        <div className="sidebar-quote-mark">“</div>

        <div className="sidebar-socials">
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-link"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-link"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={personalInfo.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-social-link"
            aria-label="Instagram Profile"
          >
            <InstagramIcon size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.socials.email}`}
            className="sidebar-social-link"
            aria-label="Send Direct Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Soundwave Frequency Line Graphic */}
        <div className="sidebar-soundwave" aria-hidden="true">
          <svg viewBox="0 0 24 90" fill="none" className="soundwave-svg">
            <path
              d="M12 0 V25 M12 25 L8 30 L16 35 L4 42 L20 48 L8 55 L16 62 L12 67 V90"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="sidebar-scroll-cue">
          <span className="cue-dot"></span>
          <span className="cue-text">SCROLL TO EXPLORE</span>
        </div>
      </aside>

      {/* Main 3-Column Hero Layout */}
      <div className="hero-main-layout">
        {/* Left Column: Big Editorial Headline & CTA */}
        <div className="hero-col-left">
          {/* Introductory Pill */}
          <div className="hero-intro-pill">
            <span className="pill-greeting">HEY, I'M</span>
            <span className="pill-name-tag">
              ARYAVEER LOHIA <span className="pill-star">✦</span>
            </span>
          </div>

          {/* Oversized Condensed Editorial Headline */}
          <h1 className="hero-headline">
            <span className="headline-line line-1">I DESIGN</span>
            <span className="headline-line line-2">&amp; CODE</span>
            <span className="headline-line line-3 accent-word">EXPERIENCES</span>
          </h1>

          {/* Subtitle Description */}
          <p className="hero-description">
            Full Stack Web Developer crafting immersive digital experiences with clean code and creative interactions.
          </p>

          {/* CTA Action Buttons */}
          <div className="hero-actions">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-primary-pill"
              aria-label="View Projects"
            >
              <span>VIEW WORK</span>
              <ArrowUpRight size={18} className="btn-icon" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-secondary-pill"
              aria-label="Contact Aryaveer"
            >
              <span>CONTACT ME</span>
              <Sparkles size={16} className="btn-icon star" />
            </button>
          </div>
        </div>

        {/* Center Column: 3D Sculpture Centerpiece */}
        <div className="hero-col-center" aria-label="Interactive 3D Artpiece">
          <ThreeHeroScene />
        </div>

        {/* Right Column: Freelance Availability, Stamp, Avatars & Terminal */}
        <div className="hero-col-right">
          <div className="hero-right-header">
            <div className="availability-badge">
              <span className="avail-dot">•</span>
              <span className="avail-text">AVAILABLE FOR FREELANCE</span>
            </div>

            <h2 className="invitation-text">LET'S BUILD SOMETHING EPIC</h2>

            {/* Hand-drawn sketch doodle arrow */}
            <div className="hand-drawn-arrow" aria-hidden="true">
              <svg viewBox="0 0 120 40" fill="none" className="arrow-doodle-svg">
                <path
                  d="M10 15 C 45 5, 80 28, 105 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M92 12 L106 18 L96 26"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Completed Projects Indicator & Overlapping Avatars */}
          <div className="completed-projects-row">
            <div className="avatar-stack" aria-hidden="true">
              <div className="avatar-circle av-1">
                <img src="./assets/aryaveer.png" alt="" />
              </div>
              <div className="avatar-circle av-2">
                <span className="av-init">HH</span>
              </div>
              <div className="avatar-circle av-3">
                <span className="av-init">GA</span>
              </div>
            </div>
            <div className="projects-count-meta">
              <span className="count-number">20+</span>
              <span className="count-label">PROJECTS COMPLETED</span>
            </div>
          </div>

          {/* Rotating Stamp: Available Worldwide with Globe */}
          <div className="stamp-badge-container" aria-hidden="true">
            <div className="rotating-stamp">
              <svg viewBox="0 0 100 100" className="stamp-text-svg">
                <path
                  id="stampCirclePath"
                  d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  fill="none"
                />
                <text fontSize="8.5" letterSpacing="2.2" fill="currentColor">
                  <textPath href="#stampCirclePath">
                    • AVAILABLE WORLDWIDE • AVAILABLE WORLDWIDE
                  </textPath>
                </text>
              </svg>
              {/* Center Globe Icon */}
              <div className="stamp-center-globe">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4" ry="9" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                </svg>
              </div>
            </div>
          </div>

          {/* Interactive Dark Terminal Card */}
          <div className="hero-terminal-wrapper">
            <TerminalCard />
          </div>
        </div>
      </div>

      {/* Featured Projects Strip (Bottom) */}
      <FeaturedStrip onSelectProject={onSelectProject} />
    </section>
  );
}
