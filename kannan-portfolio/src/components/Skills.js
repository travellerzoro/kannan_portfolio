import React from 'react';
import { useInView } from '../hooks/useInView';
import './Skills.css';

const categories = [
  {
    title: 'Languages',
    icon: '{ }',
    skills: ['Java', 'Python', 'JavaScript', 'PHP'],
  },
  {
    title: 'Frontend',
    icon: '</>',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: '⚙',
    skills: ['Python Flask', 'PHP Backend', 'REST APIs'],
  },
  {
    title: 'Database',
    icon: '⊞',
    skills: ['MySQL'],
  },
  {
    title: 'Tools',
    icon: '◈',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

const skillLevels = {
  'React.js': 88, 'Python': 82, 'JavaScript': 85, 'PHP': 75,
  'HTML5': 92, 'CSS3': 90, 'Tailwind CSS': 88, 'Python Flask': 80,
  'MySQL': 78, 'Java': 70, 'Git': 82, 'GitHub': 80,
  'REST APIs': 78, 'PHP Backend': 74, 'VS Code': 90,
};

export default function Skills() {
  const [ref, inView] = useInView();

  const allSkills = [
    { name: 'React.js', level: 88 },
    { name: 'JavaScript', level: 85 },
    { name: 'HTML / CSS', level: 92 },
    { name: 'Tailwind CSS', level: 88 },
    { name: 'Python Flask', level: 80 },
    { name: 'PHP', level: 75 },
    { name: 'MySQL', level: 78 },
    { name: 'Git & GitHub', level: 82 },
  ];

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className={`skills-inner ${inView ? 'visible' : ''}`}>
        <div className="section-label">
          <span className="label-num">02.</span>
          <span>Skills</span>
        </div>

        <h2 className="section-title">
          My Tech<br /><span className="outline-text">Arsenal</span>
        </h2>

        <div className="skills-layout">
          <div className="skills-bars">
            {allSkills.map((skill, i) => (
              <div
                className="skill-bar-item"
                key={skill.name}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="skill-bar-top">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-pct">{skill.level}%</span>
                </div>
                <div className="skill-bar-track">
                  <div
                    className="skill-bar-fill"
                    style={{ width: inView ? `${skill.level}%` : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="skills-tags-grid">
            {categories.map((cat) => (
              <div className="skill-category" key={cat.title}>
                <div className="cat-header">
                  <span className="cat-icon">{cat.icon}</span>
                  <span className="cat-title">{cat.title}</span>
                </div>
                <div className="cat-tags">
                  {cat.skills.map((s) => (
                    <span className="skill-tag" key={s} data-hover>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
