import React, { useEffect, useRef, useState } from 'react';
import "./extras.css";
import extras_vid from '../assets/extras_vid.mp4';
import haytham_pointing from '../assets/haytham2.png';
import DiagonalAccent from '../components/DiagonalAccent';

// edit the text below to tell your story
const ABOUT = {
  tagline: 'ORAORAORAORAORAORA',
  intro: [
    'I thrive on researching breakthroughs in technology and science, from artificial intelligence to computational biology. ' +
    'Building technologies that make life easier as well as things I find fun to create are what I focus on when I\'m not exploring new scientific discoveries.' +
    ' Shying away from a project before seeing it through is not in my nature. I love to tackle things head on and see them to completion. Whether that be imple' +
    'menting my own methodology or contributing to collaborative projects.',
  ],
  goals: [
    { label: 'NOW', title: 'Current goal', note: 'Strive in my role of researching breakthroughs.' },
    { label: 'NEXT', title: 'Long-term goal', note: 'Advance my expertise and create a meaningful impact in the field of technology and scientific research.' },
    { label: 'DRIVE', title: 'What drives me', note: 'Curiosity, the pursuit of knowledge, and becoming a better person.' },
  ],
};

const BIRTHDAY = { year: 2004, month: 5, day: 17 }; // month is zero-based (June)

const getAge = (now = new Date()) => {
  const hadBirthday = now.getMonth() > BIRTHDAY.month
    || (now.getMonth() === BIRTHDAY.month && now.getDate() >= BIRTHDAY.day);
  return now.getFullYear() - BIRTHDAY.year - (hadBirthday ? 0 : 1);
};

function Extras() {
  const age = getAge();
  const [portraitZoom, setPortraitZoom] = useState(null);
  const portraitRef = useRef(null);

  const togglePortrait = () => {
    if (portraitZoom) {
      setPortraitZoom(null);
      return;
    }
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scale = Math.min(
      (window.innerHeight * 0.82) / el.offsetHeight,
      (window.innerWidth * 0.9) / el.offsetWidth,
    );
    setPortraitZoom({
      dx: window.innerWidth / 2 - (rect.left + rect.width / 2),
      dy: window.innerHeight / 2 - (rect.top + rect.height / 2),
      scale,
    });
  };

  useEffect(() => {
    if (!portraitZoom) return undefined;
    const startY = window.scrollY;
    const { innerWidth: startW, innerHeight: startH } = window;
    const close = () => setPortraitZoom(null);
    const onScroll = () => { if (Math.abs(window.scrollY - startY) > 8) close(); };
    const onResize = () => {
      if (Math.abs(window.innerWidth - startW) > 8 || Math.abs(window.innerHeight - startH) > 8) close();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKey);
    };
  }, [portraitZoom]);

  return (
    <div className={`extras-container${portraitZoom ? ' portrait-open' : ''}`}>
      <video className="extras-video" autoPlay loop muted playsInline>
        <source src={extras_vid} type="video/mp4" />
      </video>
      <div className="extras-overlay">
        <div className="extras-decor" aria-hidden="true">
          <DiagonalAccent label="About Me" />
        </div>
        <div
          className={`extras-backdrop${portraitZoom ? ' visible' : ''}`}
          onClick={() => setPortraitZoom(null)}
        />
        <div className="extras-about">
          <div className="extras-about-text">
            <h2 className="extras-hero-title">
              <span>GOALS</span>
              <small>&amp; ASPIRATIONS</small>
            </h2>
            {ABOUT.intro.map((paragraph, i) => (
              <p className="extras-bar" key={paragraph} style={{ '--i': i }}>{paragraph}</p>
            ))}
            <div className="extras-goals">
              {ABOUT.goals.map((goal, i) => (
                <div className="extras-goal-card" key={goal.label} style={{ '--i': i }}>
                  <div className="extras-goal-num">{String(i + 1).padStart(2, '0')}</div>
                  <div className="extras-goal-label">{goal.label}</div>
                  <div className="extras-goal-title">{goal.title}</div>
                  <div className="extras-goal-note">{goal.note}</div>
                </div>
              ))}
            </div>
          </div>
          <figure
            ref={portraitRef}
            className={`extras-portrait${portraitZoom ? ' zoomed' : ''}`}
            style={portraitZoom ? {
              '--dx': `${portraitZoom.dx}px`,
              '--dy': `${portraitZoom.dy}px`,
              '--zoom': portraitZoom.scale,
            } : undefined}
            role="button"
            tabIndex={0}
            onClick={togglePortrait}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePortrait(); } }}
          >
            <img src={haytham_pointing} alt="Haytham pointing at the camera with Star Platinum" />
            <div className="extras-tag extras-tag--name">NAME: HAYTHAM ZAAMI</div>
            <div className="extras-tag extras-tag--age"><span>AGE</span><b>{age}</b></div>
            <figcaption>{ABOUT.tagline}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

export default Extras;
