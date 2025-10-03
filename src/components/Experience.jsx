import React from 'react';
import './Experience.css';

function Experience() {
  const experiences = [
    {
      role: 'Frontend Intern',
      company: 'Gowri Software Solutions',
      date: 'April 2025',
      description:
        'Built and deployed a responsive website using React.js and Bootstrap. Integrated APIs and debugged real-time development flow. Deployed using Netlify.',
    },
    {
      role: 'Python Intern',
      company: 'Rubixe',
      date: 'Feb - Mar 2025',
      description:
        'Developed Python web scrapers using BeautifulSoup and Requests. Extracted structured data and automated scripts with performance optimization.',
    },
  ];

  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <h2>Experience</h2>
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div className="experience-card" key={index}>
              <div className="experience-header">
                <h3>{exp.role} <span>@ {exp.company}</span></h3>
                <p className="exp-date">{exp.date}</p>
              </div>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;