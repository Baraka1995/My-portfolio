import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <div className="sunflower-bg">
        <svg className="sunflower" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="300" cy="300" r="90" fill="#FFD700" />
          {[...Array(24)].map((_, i) => (
            <ellipse
              key={i}
              cx="300"
              cy="120"
              rx="30"
              ry="90"
              fill="#FFEC8B"
              transform={`rotate(${i * 15} 300 300)`}
            />
          ))}
        </svg>
      </div>
      <div>
        <Navbar />
        <main>
          <section id="home"><Hero /></section>
          <section id="about"><About /></section>
          <section id="projects"><Projects /></section>
          <section id="skills"><Skills /></section>
          <section id="contact"><Contact /></section>
        </main>
        <Footer />
      </div>
    </>
  )
}


