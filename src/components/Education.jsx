import React from 'react';
import './Education.css';

function Education() {
  const educationData = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Vijaya College, Bengaluru City University',
      year: '2022 – 2025',
      grade: 'CGPA: 9.15',
    },
    {
      degree: 'PUC – II Year',
      institution: 'NMKRV PU College',
      year: '2020 – 2022',
      grade: 'Percentage: 79.16%',
    },
    {
      degree: 'SSLC',
      institution: "St Ann’s English Medium School",
      year: '2019 – 2020',
      grade: 'Percentage: 76.48%',
    },
  ];

  return (
    <section className="education" id="education">
      <div className="education-container">
        <h2>Education</h2>
        <div className="education-list">
          {educationData.map((edu, index) => (
            <div className="education-card" key={index}>
              <h3>{edu.degree}</h3>
              <p><strong>{edu.institution}</strong></p>
              <p>{edu.year}</p>
              <p>{edu.grade}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;