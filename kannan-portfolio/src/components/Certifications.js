import React from 'react';
import { useInView } from '../hooks/useInView';
import './Certifications.css';

const certs = [
  {
    title: 'Programming in Java',
    issuer: 'NPTEL',
    period: 'Jul – Oct 2025 · 12 Weeks',
    icon: '☕',
  },
  {
    title: 'Mobile App Development Using Flutter',
    issuer: 'Accent Techno Soft',
    period: '2025',
    icon: '📱',
  },
  {
    title: 'Salesforce Training & Internship Program',
    issuer: 'Kurinji Technology Solutions Pvt. Ltd.',
    period: '2024',
    icon: '☁',
  },
];

export default function Certifications() {
  const [ref, inView] = useInView();

  return (
    <section className="certs" id="certifications" ref={ref}>
      <div className={`certs-inner ${inView ? 'visible' : ''}`}>
        <div className="section-label">
          <span className="label-num">06.</span>
          <span>Certifications</span>
        </div>

        <h2 className="section-title">
          Credentials &amp;<br /><span className="outline-text">Achievements</span>
        </h2>

        <div className="certs-grid">
          {certs.map((cert, i) => (
            <div
              className="cert-card"
              key={i}
              style={{ transitionDelay: `${i * 100}ms` }}
              data-hover
            >
              <div className="cert-index">0{i + 1}</div>
              <div className="cert-icon">{cert.icon}</div>
              <h3 className="cert-title">{cert.title}</h3>
              <span className="cert-issuer">{cert.issuer}</span>
              <span className="cert-period">{cert.period}</span>
              <div className="cert-badge">CERTIFIED</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
