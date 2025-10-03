import React from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'CozyHaven – E-Commerce Website',
      description:
        'Built a responsive and interactive e-commerce site using the MERN stack. Implemented features like product search, filters, cart, authentication, and checkout.',
      link: 'https://github.com/yourgithub/cozyhaven',
    },
    {
      title: 'Personal Portfolio using React.js',
      description:
        'Designed and developed a modern, responsive personal portfolio to showcase skills, education, certifications, and projects using React.js.',
      link: 'https://github.com/yourgithub/portfolio',
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2>Projects</h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noreferrer">
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;