import React from 'react'

export default function Auth({ loginData, setLoginData, handleLoginSubmit, registerMode, setRegisterMode, message }) {
  return (
    <div className="app-shell">
      <div className="auth-card">
        <h1>Library Management</h1>
        <form onSubmit={handleLoginSubmit} className="form-grid">
          <label>
            Username
            <input type="text" value={loginData.username} onChange={(e) => setLoginData({ ...loginData, username: e.target.value })} required />
          </label>
          <label>
            Password
            <input type="password" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} required />
          </label>
          <button type="submit" className="primary">{registerMode ? 'Register' : 'Log in'}</button>
        </form>
        <button className="secondary" onClick={() => setRegisterMode(!registerMode)}>
          {registerMode ? 'Have an account? Login' : 'Create new account'}
        </button>
        {message && <div className="message">{message}</div>}
      </div>
    </div>
  )
}
