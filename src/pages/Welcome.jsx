// src/pages/Welcome.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../styles/welcome.css'

function Welcome() {
  const navigate = useNavigate()
  // Inside Welcome component, update the handlers:
const handleSignUp = () => navigate('/signup')
const handleLogin = () => navigate('/login')

  return (
    <div className="landing-container">
      {/* Static Navbar */}
      <Navbar />

      {/* Hero with Video Background */}
      <section className="hero-video">
        <video autoPlay muted loop playsInline className="hero-bg-video">
          <source src="https://cdn.coverr.co/videos/coverr-brewing-coffee-in-a-cafe-5488/1080p.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/preview/mixkit-coffee-barista-making-an-espresso-39979-large.mp4" type="video/mp4" />
          Your browser doesn't support video.
        </video>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-title">The Complete Cafe Management Platform</h1>
            <p className="hero-subtitle">
              Manage orders, menus, payments, tables & analytics — all in one powerful SaaS solution built for modern cafes.
            </p>
           <div className="hero-buttons">
  <button onClick={handleSignUp} className="btn-primary-large">Sign Up Free</button>
  <button onClick={handleLogin} className="btn-secondary-large">Log In</button>
</div>
            <p className="hero-note">14-day free trial • No credit card required • Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <h2>Powerful Features for Modern Cafes</h2>
          <div className="features-grid">
            <div className="feature-item">
              <span className="feature-icon">📱</span>
              <h3>Point of Sale</h3>
              <p>Fast, intuitive ordering on any device</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🍽️</span>
              <h3>Menu Management</h3>
              <p>Update items, prices & availability instantly</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">💳</span>
              <h3>Payments</h3>
              <p>Secure payments with detailed reports</p>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <h3>Analytics</h3>
              <p>Real-time sales & performance insights</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Showcase */}
      <section className="menu-showcase">
        <div className="container">
          <h2>Beautiful Digital Menus</h2>
          <p className="section-subtitle">Engage customers with stunning menus</p>
          <div className="dishes-grid">
            <div className="dish-card">
              <img src="https://i0.wp.com/smittenkitchen.com/wp-content/uploads//2010/05/scrambled-egg-toast.jpg?fit=1200%2C800&ssl=1" alt="Scrambled Eggs" />
              <h3>Scrambled Eggs Toast</h3>
              <span className="price">$14.90</span>
            </div>
            <div className="dish-card">
              <img src="https://assets.bonappetit.com/photos/57ae0928f1c801a1038bcf07/master/pass/grilled-chicken-tacos-recipe.jpg" alt="Chicken Tacos" />
              <h3>Grilled Chicken Tacos</h3>
              <span className="price">$16.90</span>
            </div>
            <div className="dish-card">
              <img src="https://www.oliveandmango.com/images/uploads/2024_03_01_classic_italian_style_bolognese_1.jpg" alt="Bolognese" />
              <h3>Spaghetti Bolognese</h3>
              <span className="price">$18.90</span>
            </div>
          </div>
        </div>
      </section>

      {/* Toast-Style Footer */}
      <footer className="toast-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-left">
              <h2 className="footer-logo">Swadpoint</h2>
              <p className="address">
                123 Flavor Street<br />
                Mumbai, MH 400001<br />
                Sales: (+91) 98765-43210<br />
                Support: (+91) 87654-32109
              </p>
              <div className="social-icons">
                <a href="#" aria-label="TikTok">🎵</a>
                <a href="#" aria-label="Instagram">📸</a>
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="LinkedIn">💼</a>
                <a href="#" aria-label="YouTube">▶️</a>
              </div>
            </div>
            <div className="footer-column">
              <h4>Customers</h4>
              <ul>
                <li><a href="#">Sign In</a></li>
                <li><a href="#">System Status</a></li>
                <li><a href="#">Refer a Cafe</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Products</h4>
              <ul>
                <li><a href="#">Point of Sale</a></li>
                <li><a href="#">Menu Management</a></li>
                <li><a href="#">Payments</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Welcome