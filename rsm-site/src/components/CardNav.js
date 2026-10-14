import React from 'react';

// Mobile-only prev/next control for the card strips on Career, Projects and Contact.
// Hidden on desktop (see index.css), where the cards are all visible at once.
function CardNav({ count, active, onChange }) {
  const atStart = active === 0;
  const atEnd = active === count - 1;

  return (
    <div className="card-nav">
      <button
        type="button"
        className="card-nav-btn"
        aria-label="Previous card"
        disabled={atStart}
        onClick={() => onChange(active - 1)}
      >
        ◄
      </button>
      <div className="card-nav-mid">
        <div className="card-nav-dots">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className={i === active ? 'on' : ''} />
          ))}
        </div>
        <div className="card-nav-label">{atEnd ? 'LAST CARD' : 'TAP NEXT FOR MORE'}</div>
      </div>
      <button
        type="button"
        className={`card-nav-btn card-nav-btn--next${atEnd ? '' : ' pulse'}`}
        aria-label="Next card"
        disabled={atEnd}
        onClick={() => onChange(active + 1)}
      >
        ►
      </button>
    </div>
  );
}

export default CardNav;
