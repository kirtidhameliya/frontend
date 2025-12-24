import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/signup.css';  // We'll create this

function Signup() {
  const [cafeName, setCafeName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (cafeName && email && password) {
      // In real app: call API to create admin account
      navigate('/dashboard');
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Start Your Free Trial</h1>
        <p className="auth-subtitle">Create your Swadpoint account in seconds</p>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Cafe Name"
            value={cafeName}
            onChange={(e) => setCafeName(e.target.value)}
            required
          />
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
            Create Account
          </button>
        </form>
        <p className="auth-footer">
          Already have an account? <a href="/login">Log In</a>
        </p>
        <p className="auth-note">
          14-day free trial • No credit card required
        </p>
      </div>
    </div>
  );
}

export default Signup;