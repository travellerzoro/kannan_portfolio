import React, { useEffect, useState, useRef } from 'react';
import './Hero.css';

const roles = [
  'Full Stack Developer',
  'React.js Developer',
  'Python Flask Developer',
  'UI/UX Enthusiast',
  'Freelance Developer',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 65);
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [displayed, deleting, roleIndex]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* Background grid */}
      <div className="hero-grid" />

      {/* Floating code decorations */}
      <div className="hero-deco deco-1">&lt;dev/&gt;</div>
      <div className="hero-deco deco-2">{ }</div>
      <div className="hero-deco deco-3">01010</div>
      <div className="hero-deco deco-4">npm run build</div>

      <div className={`hero-content ${visible ? 'visible' : ''}`}>
        <div className="hero-tag">
          <span className="tag-dot" />
          <span>Available for opportunities</span>
        </div>

        <h1 className="hero-name">
          <span className="name-line">KANNAN</span>
          <span className="name-line name-line-2">G</span>
        </h1>

        <div className="hero-role">
          <span className="role-prefix">I build</span>
          <span className="role-text">{displayed}</span>
          <span className="cursor-blink">|</span>
        </div>

        <p className="hero-desc">
          MCA Graduate · Full Stack Developer · 10+ projects delivered.<br />
          Building scalable web applications from Theni, Tamil Nadu.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={scrollToAbout} data-hover>
            Explore My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <a
            href="mailto:kannan.mca.dev@gmail.com"
            className="btn-secondary"
            data-hover
          >
            Get In Touch
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">10+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">5+</span>
            <span className="stat-label">Tech Stacks</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">MCA</span>
            <span className="stat-label">Graduate</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" onClick={scrollToAbout}>
        <div className="scroll-line" />
        <span>scroll</span>
      </div>

      {/* Ticker */}
      <div className="hero-ticker">
        <div className="ticker-track">
          {['React.js', 'Python Flask', 'MySQL', 'PHP', 'Tailwind CSS', 'JavaScript', 'Git', 'REST APIs', 'React.js', 'Python Flask', 'MySQL', 'PHP', 'Tailwind CSS', 'JavaScript', 'Git', 'REST APIs'].map((t, i) => (
            <span key={i} className="ticker-item">
              {t} <span className="ticker-dot">●</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
