import React from 'react';
import Header from '../components/Header';
import '../styles/dashboard.css';

// Mock chart – use Chart.js in real app
const MockChart = () => <div style={{ height: '400px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Sales & AR Views Chart (Integrate Chart.js)</div>;

function Analytics() {
  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-content">
        <h2>Analytics & Insights</h2>
        <p>Analyze sales, orders, and AR menu engagement (e.g., 3D views per dish).</p>
        <section className="card">
          <h4>Sales Overview</h4>
          <MockChart />
        </section>
        <section className="card">
          <h4>AR Engagement</h4>
          <div className="stats-cards">
            <div className="stat-card"><h3>Total AR Scans</h3><p className="amount">2,456</p><span className="change">+15% WoW</span></div>
            <div className="stat-card"><h3>Conversion from AR</h3><p className="amount">42%</p><span className="change">High performers</span></div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Analytics;