import React from 'react'

export default function Contact() {
  return (
    <>
      <div className="container section">
        <h2>Contact</h2>
        <p>Have a project in mind? Reach out.</p>
        <div className="cta">
          <a className="btn" href="mailto:barakasteven93@gmail.com">Email Me</a>
          <a className="btn" href="tel:+256791180786">Call Me</a>
          <a className="btn secondary" href="https://www.linkedin.com/in/baraka-steven-justin-5b4b41210/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn secondary" href="https://github.com/baraka1995" target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn" href="#">Location</a>
        </div>
        <form
          action="mailto:barakasteven93@gmail.com"
          method="POST"
          encType="text/plain"
          className="contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
          <button type="submit" className="btn">Send</button>
        </form>
      </div>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/256791180786"
        className="whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="16" fill="#25D366"/>
          <path d="M22.5 9.5C21.1 8.1 19.2 7.3 17.2 7.3C12.7 7.3 9 11 9 15.5C9 16.7 9.3 17.9 9.8 19L8.5 23.5L13.1 22.2C14.1 22.7 15.2 23 16.5 23C21 23 24.7 19.3 24.7 14.8C24.7 12.8 23.9 10.9 22.5 9.5ZM16.5 21.5C15.4 21.5 14.3 21.2 13.3 20.7L13.1 20.6L10.5 21.3L11.2 18.7L11.1 18.5C10.6 17.5 10.3 16.5 10.3 15.5C10.3 12.1 13.1 9.3 16.5 9.3C18.1 9.3 19.6 9.9 20.7 11C21.8 12.1 22.4 13.6 22.4 15.2C22.4 18.6 19.6 21.5 16.5 21.5ZM19.2 17.2C19 17.1 18.1 16.6 17.9 16.5C17.7 16.4 17.6 16.4 17.4 16.6C17.2 16.8 16.9 17.2 16.7 17.4C16.5 17.6 16.3 17.6 16.1 17.5C15.2 17.1 14.3 16.4 13.7 15.5C13.6 15.3 13.7 15.2 13.8 15.1C13.9 15 14 14.8 14.1 14.7C14.2 14.6 14.2 14.5 14.1 14.3C14 14.1 13.5 13 13.3 12.7C13.1 12.4 12.9 12.5 12.8 12.5C12.7 12.5 12.6 12.5 12.5 12.5C12.4 12.5 12.2 12.6 12.1 12.7C12 12.8 11.7 13.1 11.7 13.7C11.7 14.3 12.1 15.1 12.7 15.9C13.3 16.7 14.2 17.5 15.2 18C15.7 18.2 16.1 18.3 16.4 18.3C16.7 18.3 16.9 18.3 17.1 18.3C17.3 18.3 17.5 18.2 17.6 18.1C17.7 18 17.9 17.8 18 17.7C18.1 17.6 18.2 17.5 18.3 17.4C18.4 17.3 18.4 17.2 18.3 17.2C18.3 17.2 18.2 17.2 18.2 17.2C18.2 17.2 18.1 17.2 18.1 17.2C18.1 17.2 18 17.2 18 17.2C18 17.2 17.9 17.2 17.9 17.2C17.9 17.2 17.8 17.2 17.8 17.2C17.8 17.2 17.7 17.2 17.7 17.2C17.7 17.2 17.6 17.2 17.6 17.2C17.6 17.2 17.5 17.2 17.5 17.2C17.5 17.2 17.4 17.2 17.4 17.2C17.4 17.2 17.3 17.2 17.3 17.2C17.3 17.2 17.2 17.2 17.2 17.2C17.2 17.2 17.1 17.2 17.1 17.2C17.1 17.2 17 17.2 17 17.2C17 17.2 16.9 17.2 16.9 17.2C16.9 17.2 16.8 17.2 16.8 17.2C16.8 17.2 16.7 17.2 16.7 17.2C16.7 17.2 16.6 17.2 16.6 17.2C16.6 17.2 16.5 17.2 16.5 17.2C16.5 17.2 16.4 17.2 16.4 17.2C16.4 17.2 16.3 17.2 16.3 17.2C16.3 17.2 16.2 17.2 16.2 17.2C16.2 17.2 16.1 17.2 16.1 17.2C16.1 17.2 16 17.2 16 17.2Z" fill="#fff"/>
        </svg>
      </a>
    </>

  )}
