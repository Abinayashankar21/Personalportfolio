import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2>Contact</h2>
        <p>If you’d like to get in touch, feel free to reach out via the options below.</p>
        <div className="contact-details">
          <p><strong>Email:</strong> <a href="mailto:abinayasabhi@gmail.com">abinayasabhi@gmail.com</a></p>
          <p><strong>Phone:</strong> +91-7019102473</p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/abinayasabi?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">linkedin.com/in/abinayasabi</a></p>
          <p><strong>GitHub:</strong> <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer">github.com/yourgithub</a></p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
