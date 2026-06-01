import React from 'react'

export default function Topbar({ user, handleLogout }) {
  return (
    <header className="topbar">
      <div>
        <strong>Library Management</strong>
        <div className="subtitle">Signed in as {user.username}</div>
      </div>
      <button className="secondary" onClick={handleLogout}>Logout</button>
    </header>
  )
}
