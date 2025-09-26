import React from 'react'

const skills = ['React.js', 'Javascript', 'Node.js', 'CSS', 'HTML','Java', 'Git']

export default function Skills() {
  return (
    <div className="container section">
      <h2>Skills</h2>
      <ul className="tags" aria-label="skills">
        {skills.map((s) => (
          <li key={s} className="tag">{s}</li>
        ))}
      </ul>
    </div>
  )
}


