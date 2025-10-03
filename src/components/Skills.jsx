import React from 'react';
import './Skills.css';

function Skills() {
  const skills = [
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'React.js', level: 80 },
    { name: 'Python', level: 70 },
    { name: 'MongoDB', level: 60 },
    { name: 'MySQL', level: 60 },
    { name: 'Node.js', level: 65 },
    { name: 'Express.js', level: 60 },
    { name: 'Next.js', level: 60 },
    { name: 'Git', level: 75 },
    { name: 'GitHub', level: 80 },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={index}>
              <div className="skill-name">{skill.name}</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${skill.level}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;