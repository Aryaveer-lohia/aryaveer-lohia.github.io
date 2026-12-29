import React from 'react';

// Client screenshots use overlays. The two engineering projects use original diagrams.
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

  if (type === 'crm') {
    return (
      <div className="card-visual-wrapper visual-crm">
        <svg viewBox="0 0 400 200" className="card-svg-art" role="img" aria-label="Lead pipeline illustration from new to contacted to converted">
          <rect x="16" y="24" width="368" height="154" rx="12" fill="#fffdf7" />
          <g fontFamily="monospace" fill="#182e3a">
            <text x="34" y="49" fontSize="12" fontWeight="bold">Lead pipeline</text>
            <path d="M32 61H368" stroke="#d5e1df" />
            {['New', 'Contacted', 'Converted'].map((label, i) => (
              <g key={label} transform={`translate(${32 + i * 114} 77)`}>
                <circle r="4" cx="5" cy="-1" fill={['#e09445', '#7373ca', '#128b74'][i]} />
                <text x="16" y="2" fontSize="10">{label}</text>
                {[0, 1].map((row) => (
                  <g key={row} transform={`translate(0 ${12 + row * 38})`}>
                    <rect width="105" height="32" rx="6" fill="#eef2f3" />
                    <circle cx="16" cy="16" r="9" fill={['#f6d09c', '#c4bfef', '#a2ddc4'][i]} />
                    <path d="M34 12h54M34 20h30" stroke="#8a9da0" strokeWidth="3" strokeLinecap="round" />
                  </g>
                ))}
              </g>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  if (type === 'lint') {
    return (
      <div className="card-visual-wrapper visual-lint">
        <svg viewBox="0 0 400 200" className="card-svg-art" role="img" aria-label="checkout-lint reporting a trailing space in a Git folder name">
          <rect x="18" y="24" width="364" height="154" rx="12" fill="#101d24" stroke="#40565a" />
          <g fill="#789399">
            <circle cx="39" cy="42" r="4" />
            <circle cx="53" cy="42" r="4" />
            <circle cx="67" cy="42" r="4" />
          </g>
          <path d="M19 58H381" stroke="#34464f" />
          <g fontFamily="monospace" fontSize="14">
            <text x="38" y="85" fill="#a2eec9">$ node cli.js --ref HEAD</text>
            <text x="38" y="112" fill="#ffcb82">[trailing] "day 10<tspan fill="#ff916e">␣</tspan>"</text>
            <text x="38" y="143" fill="#c9d7e1" fontSize="12">Remove trailing spaces and dots.</text>
          </g>
        </svg>
      </div>
    );
  }

  return null;
}
