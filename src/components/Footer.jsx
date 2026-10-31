import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { ArrowUp, Mail } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // IST time formatting
      const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
      setTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    if (onNavigate) {
      onNavigate('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer-wrapper" aria-label="Site Footer">
      <div className="footer-container">
        {/* Top Footer Strip */}
        <div className="footer-top-row">
          <div className="footer-brand">
            <svg viewBox="0 0 100 100" className="footer-rosette" fill="none" aria-hidden="true">
              <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="3" transform="rotate(0 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="3" transform="rotate(30 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="3" transform="rotate(60 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="3" transform="rotate(90 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="3" transform="rotate(120 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="38" stroke="currentColor" strokeWidth="3" transform="rotate(150 50 50)" />
              <circle cx="50" cy="50" r="10" fill="var(--accent)" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="4" fill="currentColor" />
            </svg>
            <div className="footer-brand-title">
              <span>ARYAVEER LOHIA <sup>®</sup></span>
              <p className="footer-brand-sub">Experimental 3D Developer &amp; Cybersecurity Scholar</p>
            </div>
          </div>

          <div className="footer-time-box">
            <span className="time-label">LOCAL TIME (DEHRADUN / GURUGRAM):</span>
            <span className="time-val">{time || '10:30:00 PM IST'}</span>
          </div>

          <button
            type="button"
            className="btn-scroll-top"
            onClick={scrollToTop}
            aria-label="Back to top of page"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={16} />
          </button>
        </div>

        {/* Bottom Footer Strip */}
        <div className="footer-bottom-row">
          <div className="footer-copy">
            © {new Date().getFullYear()} Aryaveer Lohia. Crafted with precision, React, and Three.js.
          </div>

          <div className="footer-social-links">
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            {personalInfo.socials.instagram && (
              <a href={personalInfo.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon size={18} />
              </a>
            )}
            <a href={`mailto:${personalInfo.socials.email}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
