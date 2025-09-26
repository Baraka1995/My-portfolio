import React from 'react'
import profilephoto from '../assets/profilephoto.jpg'

export default function Hero() {
  return (
    <div className="hero container">
      <div className="hero-text">
  <h1 className="typing">Hi, I'm Baraka Steven</h1>
        <p>Full Stack Developer crafting clean, fast, and accessible web apps.</p>
        <div className="cta">
          <a className="btn" href="#projects">View Projects</a>
          <a className="btn secondary" href="#contact">Contact Me</a>
          <a className="btn" href="/Baraka_Steven_CV.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <img src={profilephoto} alt="Profile" style={{width: '180px', height: '180px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 4px 24px rgba(0,0,0,0.10)'}} />
      </div>
    </div>
  )
}


