import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Menu Management', path: '/menu' },
  { label: 'Orders', path: '/orders' },
  { label: 'Payments', path: '/payments' },
  { label: 'Analytics', path: '/analytics'},
  { label: 'AR Settings', path: '/ar-settings'},
  { label: 'Profile', path: '/profile'},
];

function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <header className="dash-header">
        <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle Sidebar">☰</button>
        <h1 className="dash-title">Swadpoint Pro</h1>
        <div className="header-right">
          <span className="welcome-text">Admin Dashboard</span>
          <button onClick={() => navigate('/login')} className="logout-btn">Logout</button>
        </div>
      </header>
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Swadpoint</h2>
          <p>AR Cafe Management</p>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {navItems.map(item => (
              <li key={item.path} className={location.pathname === item.path ? 'active' : ''} onClick={() => { navigate(item.path); setSidebarOpen(false); }}>
                <span className="icon">{item.icon}</span>
                {item.label}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
    </>
  );
}

export default Header;