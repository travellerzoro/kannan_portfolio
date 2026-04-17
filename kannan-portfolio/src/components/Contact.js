import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import './Contact.css';

export default function Contact() {
  const [ref, inView] = useInView();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('kannan.mca.dev@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    { label: 'Email', value: 'kannan.mca.dev@gmail.com', href: 'mailto:kannan.mca.dev@gmail.com', action: copyEmail },
    { label: 'Phone', value: '+91 8072377478', href: 'tel:+918072377478' },
    { label: 'Portfolio', value: 'prozenix.netlify.app', href: 'https://prozenix.netlify.app' },
    { label: 'Location', value: 'Theni, Tamil Nadu, India', href: null },
  ];

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className={`contact-inner ${inView ? 'visible' : ''}`}>
        <div className="section-label">
          <span className="label-num">07.</span>
          <span>Contact</span>
        </div>

        <div className="contact-layout">
          <div className="contact-left">
            <h2 className="contact-heading">
              Let's Build<br />
              <span className="outline-text">Something</span><br />
              Together.
            </h2>
            <p className="contact-desc">
              I'm actively seeking full-time opportunities as a Full Stack Developer.
              If you have a role or project that fits, let's talk.
            </p>
            <a
              href="mailto:kannan.mca.dev@gmail.com"
              className="contact-cta"
              data-hover
            >
              <span>Send me a message</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="contact-right">
            <div className="contact-links">
              {links.map((link, i) => (
                <div className="contact-link-item" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="cl-label">{link.label}</span>
                  {link.href ? (
                    <a
                      href={link.href}
                      className="cl-val"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      data-hover
                      onClick={link.action}
                    >
                      {link.label === 'Email' && copied ? '✓ Copied!' : link.value}
                    </a>
                  ) : (
                    <span className="cl-val cl-static">{link.value}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="availability-box">
              <div className="av-dot" />
              <div>
                <div className="av-title">Available for Work</div>
                <div className="av-sub">Open to full-time roles · Fresher · India</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
