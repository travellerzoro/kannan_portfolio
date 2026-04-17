import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import './Projects.css';

const projects = [
  {
    id: '01',
    title: 'BackSpace',
    subtitle: 'Cloud Storage Platform',
    desc: 'Unlimited cloud storage with Telegram API integration for remote file management, chunked upload architecture for large files, and JWT-based user authentication.',
    stack: ['React.js', 'Python Flask', 'MySQL', 'Telegram API'],
    highlights: ['Chunked upload for large files', 'Telegram-powered remote storage', 'Secure auth & file handling'],
    type: 'Full Stack',
  },
  {
    id: '02',
    title: 'SmartShop',
    subtitle: 'Inventory & Billing System',
    desc: 'Inventory and billing management system for Indian small shop owners with animated UI, product image uploads, real-time stock tracking, and invoice generation.',
    stack: ['Python Flask', 'SQLite', 'HTML/CSS', 'JavaScript'],
    highlights: ['Product image uploads', 'Real-time inventory tracking', 'Invoice PDF generation'],
    type: 'Full Stack',
  },
  {
    id: '03',
    title: 'CampusHire',
    subtitle: 'Campus Recruitment System',
    desc: 'Three-portal campus recruitment system for students, companies, and admins with bcrypt authentication, job posting, application tracking, and placement analytics.',
    stack: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    highlights: ['Three-portal login system', 'bcrypt authentication', 'Placement analytics'],
    type: 'Full Stack',
  },
  {
    id: '04',
    title: 'People Reports',
    subtitle: 'Community News Portal',
    desc: 'User-based news publishing platform with submission and review workflow, admin moderation system for content approval, and responsive cross-device UI.',
    stack: ['HTML', 'CSS', 'Tailwind CSS', 'PHP', 'MySQL'],
    highlights: ['Admin moderation system', 'Content approval workflow', 'Fully responsive design'],
    type: 'Full Stack',
  },
  {
    id: '05',
    title: 'RecruitAI Pro',
    subtitle: 'AI Recruitment Tool',
    desc: 'Flask-based AI recruitment and resume analysis tool that automates candidate screening, parses resumes, and provides intelligent hiring recommendations.',
    stack: ['Python Flask', 'MySQL', 'React.js'],
    highlights: ['AI-powered resume parsing', 'Automated candidate screening', 'Smart hiring recommendations'],
    type: 'AI / Full Stack',
  },
  {
    id: '06',
    title: 'Grievance Management',
    subtitle: 'College Portal – Nehru College',
    desc: 'Online grievance management system deployed at Nehru College of Management, Coimbatore, enabling students to submit and track complaint resolutions.',
    stack: ['PHP', 'MySQL', 'HTML/CSS'],
    highlights: ['Deployed at Nehru College', 'Multi-role access', 'Real-time status tracking'],
    type: 'Web App',
  },
];

export default function Projects() {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(null);

  return (
    <section className="projects" id="projects" ref={ref}>
      <div className={`projects-inner ${inView ? 'visible' : ''}`}>
        <div className="section-label">
          <span className="label-num">03.</span>
          <span>Projects</span>
        </div>

        <div className="projects-header">
          <h2 className="section-title">
            Selected<br /><span className="outline-text">Work</span>
          </h2>
          <p className="projects-sub">10+ projects delivered as a freelancer. Here are the highlights.</p>
        </div>

        <div className="projects-list">
          {projects.map((p, i) => (
            <div
              className={`project-row ${hovered === i ? 'active' : ''}`}
              key={p.id}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ transitionDelay: `${i * 60}ms` }}
              data-hover
            >
              <div className="project-num">{p.id}</div>
              <div className="project-main">
                <div className="project-titles">
                  <h3 className="project-title">{p.title}</h3>
                  <span className="project-subtitle">{p.subtitle}</span>
                </div>
                <p className="project-desc">{p.desc}</p>
                <ul className="project-highlights">
                  {p.highlights.map(h => (
                    <li key={h}><span className="hl-arrow">→</span> {h}</li>
                  ))}
                </ul>
              </div>
              <div className="project-meta">
                <span className="project-type">{p.type}</span>
                <div className="project-stack">
                  {p.stack.map(s => (
                    <span className="stack-pill" key={s}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="project-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
