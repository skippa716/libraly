import React from 'react'

export default function Tabs({ activeSection, setActiveSection }) {
  const sections = ['books', 'members', 'borrowings', 'returns', 'report']
  return (
    <nav className="tabs">
      {sections.map((section) => (
        <button key={section} className={activeSection === section ? 'active' : ''} onClick={() => setActiveSection(section)}>
          {section.charAt(0).toUpperCase() + section.slice(1)}
        </button>
      ))}
    </nav>
  )
}
