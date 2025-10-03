import React from 'react';
import './Home.css';
import profileImg from '../assets/profile.jpg'; // Placeholder image path

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <img src={profileImg} alt="Profile" className="profile-img" />
        <h1>Abinaya S</h1>
        <h2>Frontend Developer</h2>
        <p>Bengaluru, Karnataka | <a href="mailto:abinayasabhi@gmail.com">abinayasabhi@gmail.com</a></p>
        <div className="home-links">
          <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/abinayasabi?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

export default Home;
