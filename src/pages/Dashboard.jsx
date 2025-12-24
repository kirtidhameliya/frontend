import React from 'react';
import Header from '../components/Header';
import StatsCards from '../components/StatsCards';
import OrderList from '../components/OrderList';
import PaymentList from '../components/PaymentList';
import PopularDishes from '../components/PopularDishes';
import '../styles/dashboard.css';

function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-content">
        <section className="intro-section">
          <h2>Dashboard Overview</h2>
          <p className="ar-intro">Leverage AR for 3D dish previews on customer tables via smartphone scan – boost engagement by 40%.</p>
        </section>
        <StatsCards />
        <div className="lists-section">
          <OrderList />
          <PaymentList />
        </div>
        <PopularDishes />
      </main>
    </div>
  );
}

export default Dashboard;