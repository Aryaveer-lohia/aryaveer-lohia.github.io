import React from 'react';

/**
 * ProjectCardVisual
 * Renders a visual for each project card.
 *
 * For projects that have a screenshot (healing.png, gauamrit.jpg),
 * the image is shown as the dominant visual with a light SVG art overlay.
 *
 * For projects without a screenshot (typing, deepfake),
 * a bespoke illustrative SVG is rendered instead.
 *
 * Colors here are intentionally hardcoded — they represent
 * thematic art direction for each specific project and are
 * NOT connected to the global theme system.
 */
export default function ProjectCardVisual({ type, image, title }) {

  // ── HEALING HANDZ ─────────────────────────────────────────────────────────
  if (type === 'healing') {
    return (
      <div className="card-visual-wrapper visual-healing">
        {image ? (
          <img src={image} alt={`${title} screenshot`} className="card-bg-img" loading="lazy" />
        ) : null}
        {/* Subtle health-cross holographic overlay — does not obscure the screenshot */}
        <div className="visual-overlay healing-overlay" aria-hidden="true">
          <svg viewBox="0 0 320 200" className="card-svg-art" fill="none">
            <defs>
              <radialGradient id="healGlow" cx="75%" cy="50%" r="45%">
                <stop offset="0%" stopColor="#A8D890" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1E2B1A" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Soft glow behind overlay art */}
            <circle cx="250" cy="95" r="52" fill="url(#healGlow)" />
            {/* Holographic healing cross */}
            <path
              d="M250 68 L255 88 L275 93 L255 98 L250 118 L245 98 L225 93 L245 88 Z"
              stroke="#BDEFA2"
              strokeWidth="1.5"
              fill="rgba(189,239,162,0.18)"
            />
            {/* Fine scan line */}
            <line x1="220" y1="93" x2="280" y2="93" stroke="rgba(200,240,180,0.25)" strokeWidth="0.8" strokeDasharray="3 4" />
          </svg>
        </div>
      </div>
    );
  }

  // ── GAU AMRIT FARMS ───────────────────────────────────────────────────────
  if (type === 'gauamrit') {
    return (
      <div className="card-visual-wrapper visual-gauamrit">
        {image ? (
          <img src={image} alt={`${title} screenshot`} className="card-bg-img" loading="lazy" />
        ) : null}
        <div className="visual-overlay gauamrit-overlay" aria-hidden="true">
          <svg viewBox="0 0 320 200" className="card-svg-art" fill="none">
            {/* Organic botanical leaf arc overlays */}
            <path
              d="M268 25 C 242 52, 218 110, 248 170"
              stroke="rgba(195,220,165,0.35)"
              strokeWidth="1.8"
            />
            <path
              d="M290 55 C 265 75, 255 115, 285 155"
              stroke="rgba(195,220,165,0.2)"
              strokeWidth="1.2"
            />
            {/* Bottle silhouette */}
            <rect
              x="206" y="62" width="34" height="76" rx="7"
              fill="rgba(28,38,18,0.62)"
              stroke="rgba(205,225,175,0.55)"
              strokeWidth="1.5"
            />
            <rect
              x="215" y="48" width="16" height="14" rx="3"
              fill="rgba(205,225,175,0.6)"
            />
            <line x1="208" y1="84" x2="238" y2="84" stroke="rgba(205,225,175,0.4)" strokeWidth="0.8" />
            <line x1="208" y1="91" x2="232" y2="91" stroke="rgba(205,225,175,0.25)" strokeWidth="0.8" />
          </svg>
        </div>
      </div>
    );
  }

  // ── TYPING SPEED RACE ─────────────────────────────────────────────────────
  // No screenshot available — SVG illustration is the full card visual.
  if (type === 'typing') {
    return (
      <div className="card-visual-wrapper visual-typing">
        <svg viewBox="0 0 320 200" className="card-svg-art full-svg" fill="none" aria-label="Typing Speed Race interface preview">
          <rect width="320" height="200" fill="#0C1014" />
          {/* Grid lines for HUD feel */}
          <g stroke="rgba(80,160,200,0.18)" strokeWidth="0.6">
            <line x1="20" y1="30" x2="300" y2="30" />
            <line x1="20" y1="170" x2="300" y2="170" />
            <line x1="20" y1="30" x2="20" y2="170" />
            <line x1="300" y1="30" x2="300" y2="170" />
          </g>
          {/* Telemetry ring */}
          <circle cx="220" cy="100" r="48" stroke="rgba(80,160,200,0.22)" strokeWidth="1" strokeDasharray="4 5" />
          <circle cx="220" cy="100" r="32" stroke="rgba(120,220,240,0.5)" strokeWidth="1.2" />
          {/* Performance arc */}
          <path
            d="M48 145 Q 110 155, 162 112 T 262 68"
            stroke="#45E0D0"
            strokeWidth="2.2"
          />
          {/* Dot markers on arc */}
          <circle cx="162" cy="112" r="3" fill="#45E0D0" />
          <circle cx="262" cy="68" r="3.5" fill="#45E0D0" />
          {/* HUD labels */}
          <text x="38" y="58" fill="#7FA0B5" fontSize="9.5" fontFamily="monospace">WPM  //  118</text>
          <text x="38" y="76" fill="#7FA0B5" fontSize="9.5" fontFamily="monospace">ACC  //  99.4%</text>
          <text x="38" y="94" fill="#45E0D0" fontSize="8.5" fontFamily="monospace">STATUS: ACTIVE</text>
          {/* Mini key indicators */}
          <rect x="38" y="114" width="20" height="13" rx="2" fill="rgba(69,224,208,0.18)" stroke="#45E0D0" strokeWidth="0.9" />
          <rect x="63" y="114" width="20" height="13" rx="2" fill="rgba(80,160,200,0.12)" stroke="rgba(80,160,200,0.38)" strokeWidth="0.9" />
          <rect x="88" y="114" width="20" height="13" rx="2" fill="rgba(80,160,200,0.12)" stroke="rgba(80,160,200,0.38)" strokeWidth="0.9" />
          {/* Label inside ring */}
          <text x="220" y="97" fill="rgba(120,220,240,0.7)" fontSize="8" fontFamily="monospace" textAnchor="middle">RACE</text>
          <text x="220" y="108" fill="rgba(120,220,240,0.5)" fontSize="7" fontFamily="monospace" textAnchor="middle">ENGINE</text>
        </svg>
      </div>
    );
  }

  // ── DEEPFAKE DETECTOR ─────────────────────────────────────────────────────
  // No screenshot available — SVG illustration is the full card visual.
  return (
    <div className="card-visual-wrapper visual-deepfake">
      <svg viewBox="0 0 320 200" className="card-svg-art full-svg" fill="none" aria-label="Deepfake Detector biometric interface preview">
        <rect width="320" height="200" fill="#0A0F0D" />
        {/* Biometric facial wireframe */}
        <g stroke="rgba(120,210,170,0.38)" strokeWidth="0.9">
          <ellipse cx="218" cy="100" rx="43" ry="57" />
          <line x1="218" y1="43" x2="218" y2="157" strokeDasharray="3 2.5" />
          <line x1="175" y1="100" x2="261" y2="100" strokeDasharray="3 2.5" />
          {/* Eye landmarks */}
          <circle cx="201" cy="88" r="6.5" stroke="#68E0A0" strokeWidth="1.3" />
          <circle cx="235" cy="88" r="6.5" stroke="#68E0A0" strokeWidth="1.3" />
          {/* Nose landmark */}
          <polygon points="218,92 214,113 222,113" stroke="#68E0A0" strokeWidth="1" />
          {/* Mouth landmark */}
          <ellipse cx="218" cy="131" rx="13" ry="4" stroke="#68E0A0" strokeWidth="1" />
          {/* Mesh triangulation */}
          <line x1="201" y1="88" x2="218" y2="92" />
          <line x1="235" y1="88" x2="218" y2="92" />
          <line x1="218" y1="113" x2="218" y2="131" />
          <line x1="201" y1="88" x2="187" y2="114" />
          <line x1="235" y1="88" x2="248" y2="114" />
          <line x1="187" y1="114" x2="218" y2="131" />
          <line x1="248" y1="114" x2="218" y2="131" />
        </g>
        {/* Scanning beam */}
        <line x1="175" y1="70" x2="261" y2="70" stroke="rgba(104,224,160,0.35)" strokeWidth="1.2" strokeDasharray="60 200" />
        {/* Sidebar data */}
        <text x="34" y="64" fill="#88B8A0" fontSize="9.5" fontFamily="monospace">MODEL  //  FORENSICS</text>
        <text x="34" y="82" fill="#68E0A0" fontSize="9.5" fontFamily="monospace">CONF   //  ANALYSIS</text>
        <text x="34" y="100" fill="#88B8A0" fontSize="8.5" fontFamily="monospace">STATUS: RESEARCH</text>
        {/* Progress bar */}
        <rect x="34" y="118" width="82" height="5" rx="2.5" fill="rgba(104,224,160,0.15)" />
        <rect x="34" y="118" width="72" height="5" rx="2.5" fill="#68E0A0" opacity="0.8" />
        {/* Small label */}
        <text x="34" y="142" fill="rgba(136,184,160,0.5)" fontSize="7.5" fontFamily="monospace">UPES CYBERSECURITY</text>
      </svg>
    </div>
  );
}
