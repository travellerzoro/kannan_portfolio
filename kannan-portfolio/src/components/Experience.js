import React from 'react';
import { useInView } from '../hooks/useInView';
import './Experience.css';

const experiences = [
  {
    role: 'Freelance Web Developer',
    company: 'Self-Employed',
    period: 'Jan 2026 – Present',
    type: 'Freelance',
    points: [
      'Delivered 10+ client projects including business websites and full-stack web applications',
      'Developed responsive UI using React.js and Tailwind CSS',
      'Built backend systems using PHP and Python Flask with MySQL databases',
      'Worked directly with clients to gather requirements and deliver solutions on time',
      'Improved application performance, usability, and cross-device compatibility',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'CodSoft',
    period: 'Jan 2026 · 4 Weeks',
    type: 'Internship',
    points: [
      'Built responsive web components using HTML, CSS, JavaScript, and React.js',
      'Designed clean and modern UI using Tailwind CSS',
      'Worked in a real-time project environment with task-based workflows',
      'Recognized for dedication, learning ability, and problem-solving approach',
    ],
  },
];

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section className="experience" id="experience" ref={ref}>
      <div className={`experience-inner ${inView ? 'visible' : ''}`}>
        <div className="section-label">
          <span className="label-num">04.</span>
          <span>Experience</span>
        </div>

        <h2 className="section-title">
          Work<br /><span className="outline-text">History</span>
        </h2>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <div className="timeline-item" key={i} style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="timeline-left">
                <div className="timeline-dot" />
                <div className="timeline-line" />
              </div>
              <div className="timeline-content">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <span className="exp-company">{exp.company}</span>
                  </div>
                  <div className="exp-right">
                    <span className="exp-period">{exp.period}</span>
                    <span className="exp-type">{exp.type}</span>
                  </div>
                </div>
                <ul className="exp-points">
                  {exp.points.map((pt, j) => (
                    <li key={j}>
                      <span className="pt-marker">—</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
