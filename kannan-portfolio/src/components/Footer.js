import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-logo">[KG]</span>
          <span className="footer-copy">© 2026 Kannan G. All rights reserved.</span>
        </div>
        <div className="footer-center">
          <span className="footer-built">Built with React.js · Deployed on Vercel</span>
        </div>
        <div className="footer-right">
          <a href="mailto:kannan.mca.dev@gmail.com" className="footer-link" data-hover>Email</a>
          <span className="footer-sep">·</span>
          <a href="https://prozenix.netlify.app" target="_blank" rel="noreferrer" className="footer-link" data-hover>Portfolio</a>
          <span className="footer-sep">·</span>
          <a href="tel:+918072377478" className="footer-link" data-hover>Phone</a>
        </div>
      </div>
    </footer>
  );
}
