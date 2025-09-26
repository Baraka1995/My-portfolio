import React from 'react'
import feedbackImg from '../assets/feedback.jpg';
import umsImg from '../assets/sms.jpg';
import loginImg from '../assets/login.jpg';

const demoProjects = [
  {
title: "Student Feedback System",
    description:
      "A full-stack feedback platform built with React, Node.js, and MySQL.",
    tech: ["React", "Node.js", "MySQL"],
    img: feedbackImg,
    
  },
  {
   title: "Student Management System",
    description: "Java-based system for managing courses and students.",
    tech: ["Java", "MySQL"],
    img: umsImg,
    
  },
  {
   title: "React Login Application",
    description: "Secure login app with authentication and responsive UI.",
    tech: ["React", "Node.js", "MySQL"],
    img: loginImg,
    
  },
]

export default function Projects() {
  return (
    <div className="container section">
      <h2>Projects</h2>
      <div className="grid">
        {demoProjects.map((p) => (
          <a key={p.title} className="card" href={p.link} target="_blank" rel="noreferrer">
            <img src={p.img} alt={p.title} style={{width: '100%', borderRadius: '8px', marginBottom: '12px'}} />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <span className="more">→</span>
          </a>
        ))}
      </div>
    </div>
  )
}


