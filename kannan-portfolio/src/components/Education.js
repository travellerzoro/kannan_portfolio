import React from 'react';
import { useInView } from '../hooks/useInView';
import './Education.css';

const education = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    college: 'Nehru College of Management',
    location: 'Coimbatore, Tamil Nadu',
    period: '2024 – 2026',
    gpa: '7.3',
  },
  {
    degree: 'Bachelor of Computer Applications',
    short: 'BCA',
    college: "Cardamom Planters' Association College",
    location: 'Tamil Nadu',
    period: '2021 – 2024',
    gpa: '7.8',
  },
];

export default function Education() {
  const [ref, inView] = useInView();

  return (
    <section className="education" id="education" ref={ref}>
      <div className={`education-inner ${inView ? 'visible' : ''}`}>
        <div className="section-label">
          <span className="label-num">05.</span>
          <span>Education</span>
        </div>

        <h2 className="section-title">
          Academic<br /><span className="outline-text">Background</span>
        </h2>

        <div className="edu-grid">
          {education.map((edu, i) => (
            <div
              className="edu-card"
              key={i}
              style={{ transitionDelay: `${i * 150}ms` }}
              data-hover
            >
              <div className="edu-card-top">
                <span className="edu-short">{edu.short}</span>
                <span className="edu-period">{edu.period}</span>
              </div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <span className="edu-college">{edu.college}</span>
              <span className="edu-location">{edu.location}</span>
              <div className="edu-gpa">
                <span className="gpa-label">GPA</span>
                <span className="gpa-val">{edu.gpa}</span>
                <span className="gpa-max">/ 10</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
