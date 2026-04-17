import React from 'react';
import { useInView } from '../hooks/useInView';
import './About.css';

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section className="about" id="about" ref={ref}>
      <div className={`about-inner ${inView ? 'visible' : ''}`}>
        <div className="section-label">
          <span className="label-num">01.</span>
          <span>About Me</span>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h2 className="section-title">
              Crafting Digital<br />
              <span className="outline-text">Experiences</span>
            </h2>
            <p>
              I'm <strong>Kannan G</strong>, a passionate Full Stack Developer and MCA graduate from
              Nehru College of Management, Coimbatore. I specialize in building scalable,
              responsive web applications that solve real-world problems.
            </p>
            <p>
              With 10+ projects delivered as a freelancer, I've worked across the entire stack —
              from crafting animated React frontends to building robust Flask and PHP backends
              with MySQL databases.
            </p>
            <p>
              Based in Theni, Tamil Nadu, I'm currently seeking full-time opportunities where I
              can contribute, grow, and make an impact.
            </p>
            <div className="about-info">
              <div className="info-item">
                <span className="info-key">Email</span>
                <a href="mailto:kannan.mca.dev@gmail.com" className="info-val">kannan.mca.dev@gmail.com</a>
              </div>
              <div className="info-item">
                <span className="info-key">Phone</span>
                <a href="tel:+918072377478" className="info-val">+91 8072377478</a>
              </div>
              <div className="info-item">
                <span className="info-key">Location</span>
                <span className="info-val">Theni, Tamil Nadu, India</span>
              </div>
              <div className="info-item">
                <span className="info-key">Portfolio</span>
                <a href="https://prozenix.netlify.app" target="_blank" rel="noreferrer" className="info-val">prozenix.netlify.app</a>
              </div>
              <div className="info-item">
                <span className="info-key">Status</span>
                <span className="info-val status-open">
                  <span className="status-dot" />
                  Open to Work
                </span>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="av-card">
              <div className="av-initials">KG</div>
              <div className="av-ring av-ring-1" />
              <div className="av-ring av-ring-2" />
              <div className="av-ring av-ring-3" />
              <div className="av-code">
                <span className="av-line"><span className="av-kw">const</span> dev = {'{'}</span>
                <span className="av-line">  name: <span className="av-str">"Kannan G"</span>,</span>
                <span className="av-line">  role: <span className="av-str">"FullStack Dev"</span>,</span>
                <span className="av-line">  location: <span className="av-str">"India"</span>,</span>
                <span className="av-line">  open: <span className="av-kw">true</span></span>
                <span className="av-line">{'}'};</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
