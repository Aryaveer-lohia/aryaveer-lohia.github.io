import React from 'react';

export default function ProjectCardVisual({ type, image, title }) {
  if (type === 'healing') {
    return (
      <div className="card-visual-wrapper visual-healing">
        {image ? (
          <img src={image} alt={title} className="card-bg-img" loading="lazy" />
        ) : null}
        {/* Artistic robotic/cybernetic hand overlay */}
        <div className="visual-overlay healing-overlay">
          <svg viewBox="0 0 320 200" className="card-svg-art" fill="none">
            <defs>
              <radialGradient id="healGlow" cx="60%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#A8D890" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#1E2B1A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="210" cy="95" r="55" fill="url(#healGlow)" />
            {/* Holographic healing leaf/cross */}
            <path
              d="M210 65 L215 90 L240 95 L215 100 L210 125 L205 100 L180 95 L205 90 Z"
              stroke="#BDEFA2"
              strokeWidth="2"
              fill="rgba(189, 239, 162, 0.25)"
            />
            {/* Cybernetic hand joint lines */}
            <path
              d="M140 160 L170 120 L200 100 M170 120 L185 85 L205 90 M150 170 L185 140 L215 110"
              stroke="rgba(220, 240, 210, 0.45)"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'gauamrit') {
    return (
      <div className="card-visual-wrapper visual-gauamrit">
        {image ? (
          <img src={image} alt={title} className="card-bg-img" loading="lazy" />
        ) : null}
        <div className="visual-overlay gauamrit-overlay">
          <svg viewBox="0 0 320 200" className="card-svg-art" fill="none">
            {/* Organic botanical leaf arcs */}
            <path
              d="M260 30 C 230 60, 200 130, 230 180"
              stroke="rgba(195, 220, 165, 0.4)"
              strokeWidth="2"
            />
            <path
              d="M280 60 C 250 80, 240 120, 270 160"
              stroke="rgba(195, 220, 165, 0.25)"
              strokeWidth="1.5"
            />
            {/* Bottle silhouette */}
            <rect
              x="200"
              y="60"
              width="36"
              height="80"
              rx="8"
              fill="rgba(35, 45, 25, 0.7)"
              stroke="rgba(205, 225, 175, 0.6)"
              strokeWidth="2"
            />
            <rect
              x="210"
              y="45"
              width="16"
              height="15"
              rx="2"
              fill="rgba(205, 225, 175, 0.7)"
            />
            <line x1="206" y1="85" x2="230" y2="85" stroke="rgba(205, 225, 175, 0.5)" strokeWidth="1" />
            <line x1="206" y1="92" x2="225" y2="92" stroke="rgba(205, 225, 175, 0.3)" strokeWidth="1" />
          </svg>
        </div>
      </div>
    );
  }

  if (type === 'typing') {
    return (
      <div className="card-visual-wrapper visual-typing">
        <svg viewBox="0 0 320 200" className="card-svg-art" fill="none">
          <rect width="320" height="200" fill="#0C1014" />
          {/* Futuristic Telemetry HUD */}
          <g stroke="rgba(80, 160, 200, 0.35)" strokeWidth="1">
            <line x1="20" y1="30" x2="300" y2="30" />
            <line x1="20" y1="170" x2="300" y2="170" />
            <circle cx="210" cy="95" r="45" strokeDasharray="3 4" />
            <circle cx="210" cy="95" r="30" stroke="rgba(120, 220, 240, 0.6)" strokeWidth="1.5" />
          </g>
          {/* Key metrics trajectory arc */}
          <path
            d="M50 140 Q 120 150, 170 110 T 260 70"
            stroke="#45E0D0"
            strokeWidth="2.5"
            fill="none"
          />
          {/* HUD labels */}
          <text x="35" y="60" fill="#7FA0B5" fontSize="10" fontFamily="monospace">WPM // 118</text>
          <text x="35" y="80" fill="#7FA0B5" fontSize="10" fontFamily="monospace">ACC // 99.4%</text>
          <text x="35" y="100" fill="#45E0D0" fontSize="9" fontFamily="monospace">STATUS: ACTIVE</text>
          {/* Mini keyboard indicators */}
          <rect x="35" y="125" width="22" height="14" rx="2" fill="rgba(69, 224, 208, 0.2)" stroke="#45E0D0" strokeWidth="1" />
          <rect x="62" y="125" width="22" height="14" rx="2" fill="rgba(80, 160, 200, 0.15)" stroke="rgba(80, 160, 200, 0.4)" strokeWidth="1" />
          <rect x="89" y="125" width="22" height="14" rx="2" fill="rgba(80, 160, 200, 0.15)" stroke="rgba(80, 160, 200, 0.4)" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  // Deepfake Detector: Biometric facial mesh
  return (
    <div className="card-visual-wrapper visual-deepfake">
      <svg viewBox="0 0 320 200" className="card-svg-art" fill="none">
        <rect width="320" height="200" fill="#0A0F0D" />
        {/* Biometric wireframe face scan */}
        <g stroke="rgba(120, 210, 170, 0.4)" strokeWidth="1">
          {/* Facial contour */}
          <ellipse cx="215" cy="100" rx="42" ry="58" />
          <line x1="215" y1="42" x2="215" y2="158" strokeDasharray="3 2" />
          <line x1="173" y1="100" x2="257" y2="100" strokeDasharray="3 2" />
          {/* Eye landmarks */}
          <circle cx="198" cy="88" r="7" stroke="#68E0A0" strokeWidth="1.5" />
          <circle cx="232" cy="88" r="7" stroke="#68E0A0" strokeWidth="1.5" />
          {/* Nose & mouth landmarks */}
          <polygon points="215,92 211,114 219,114" stroke="#68E0A0" />
          <ellipse cx="215" cy="132" rx="14" ry="4" stroke="#68E0A0" />
          {/* Mesh triangulation */}
          <line x1="198" y1="88" x2="215" y2="92" />
          <line x1="232" y1="88" x2="215" y2="92" />
          <line x1="215" y1="114" x2="215" y2="132" />
          <line x1="198" y1="88" x2="185" y2="115" />
          <line x1="232" y1="88" x2="245" y2="115" />
          <line x1="185" y1="115" x2="215" y2="132" />
          <line x1="245" y1="115" x2="215" y2="132" />
        </g>
        {/* Biometric Scan Overlay */}
        <text x="35" y="65" fill="#88B8A0" fontSize="10" fontFamily="monospace">MODEL // CNN-LSTM</text>
        <text x="35" y="85" fill="#68E0A0" fontSize="10" fontFamily="monospace">CONF // 98.7% REAL</text>
        <text x="35" y="105" fill="#88B8A0" fontSize="9" fontFamily="monospace">FORENSICS: PASS</text>
        <rect x="35" y="125" width="80" height="6" rx="3" fill="rgba(104, 224, 160, 0.2)" />
        <rect x="35" y="125" width="72" height="6" rx="3" fill="#68E0A0" />
      </svg>
    </div>
  );
}

