import React from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const handleLogin = () => navigate('/login')
  const handleSignUp = () => navigate('/signup')

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <h1 className="logo">Swadpoint</h1>
          <span className="tagline">Complete Cafe Management System</span>
        </div>
        <div className="nav-buttons">
          <button onClick={handleLogin} className="btn-login">Log In</button>
          <button onClick={handleSignUp} className="btn-signup">Sign Up</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar