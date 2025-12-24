import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/login.css';  // We'll update this too

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      // In real app: authenticate
      navigate('/dashboard');
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Welcome Back!</h1>
        <p className="auth-subtitle">Log in to your Swadpoint dashboard</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="auth-btn-primary">
            Log In
          </button>
        </form>
       <p className="auth-footer">
  New to Swadpoint? <a href="/signup">Sign Up for Free Trial</a>
</p>
      </div>
    </div>
  );
}

export default Login;