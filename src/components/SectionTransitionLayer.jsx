import React from 'react';

export default function SectionTransitionLayer({ active, theme, direction = 'down' }) {
  if (!active) return null;

  return (
    <div
      className={`section-transition-curtain active theme-${theme} dir-${direction}`}
      aria-hidden="true"
    >
      <div className="curtain-slice slice-1" />
      <div className="curtain-slice slice-2" />
      <div className="curtain-slice slice-3" />
      <div className="curtain-scanner-line" />
    </div>
  );
}

