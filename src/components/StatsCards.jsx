import React from 'react';

function StatsCards() {
  return (
    <div className="stats-cards">
      <div className="stat-card">
        <h3>Today's Sales</h3>
        <p className="amount">₹24,500</p>
        <span className="change positive">+12% from yesterday</span>
      </div>
      <div className="stat-card">
        <h3>Active Orders</h3>
        <p className="amount">18</p>
        <span className="change">Live now</span>
      </div>
      <div className="stat-card">
        <h3>Customers Today</h3>
        <p className="amount">142</p>
        <span className="change positive">+8%</span>
      </div>
      <div className="stat-card">
        <h3>AR Menu Views</h3>
        <p className="amount">892</p>
        <span className="change positive">+35% engagement</span>
      </div>
    </div>
  );
}

export default StatsCards;