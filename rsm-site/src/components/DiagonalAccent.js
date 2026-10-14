import React from 'react';

// Persona-style diagonal slash with a faint outlined page title behind it.
// Styles live in index.css; x / y move the center of the bar.
function DiagonalAccent({ label, x = '68%', y = '86vh' }) {
  return (
    <div className="diag-accent" style={{ '--x': x, '--y': y }} aria-hidden="true">
      {label && <span className="diag-ghost">{label}</span>}
      <span className="diag-bar diag-bar--blue" />
      <span className="diag-bar diag-bar--cyan" />
      <span className="diag-bar diag-bar--thin" />
    </div>
  );
}

export default DiagonalAccent;
