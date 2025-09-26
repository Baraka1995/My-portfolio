import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px'}}>
        <p>© {new Date().getFullYear()} Baraka Steven Justin. All rights reserved.</p>
        <div style={{display: 'flex', gap: '18px', fontSize: '1.8rem'}}>
          <a href="mailto:barakasteven93@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 6a2 2 0 012-2h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm2 0v.01L12 13l8-6.99V6H4zm16 2.24l-8 5.99-8-5.99V18h16V8.24z" fill="#5b8cff"/>
            </svg>
          </a>
          <a href="tel:+256791180786" target="_blank" rel="noopener noreferrer" aria-label="Phone">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 011 1v3.5a1 1 0 01-1 1C7.61 22 2 16.39 2 9.5a1 1 0 011-1H6.5a1 1 0 011 1c0 1.35.27 2.67.76 3.88a1 1 0 01-.21 1.11l-2.2 2.2z" fill="#5b8cff"/></svg>
          </a>
          <a href="https://github.com/baraka1995" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.51 2.87 8.34 6.84 9.69.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.61-3.37-1.36-3.37-1.36-.45-1.17-1.1-1.48-1.1-1.48-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.65.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.38 9.38 0 012.5-.34c.85 0 1.71.11 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.89 0 1.37-.01 2.47-.01 2.81 0 .27.18.58.69.48A10.01 10.01 0 0022 12.26C22 6.58 17.52 2 12 2z" fill="#5b8cff"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/baraka-steven-justin-5b4b41210/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M19 3A2 2 0 0121 5v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-9.5 16V10H7v9h2.5zm-1.25-10.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zM17 19v-4.5c0-2.21-2.79-2.04-2.79 0V19H17z" fill="#5b8cff"/></svg>
          </a>
        </div>
      </div>
    </footer>
  )
}


