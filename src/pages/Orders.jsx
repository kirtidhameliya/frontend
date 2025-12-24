import React from 'react';
import Header from '../components/Header';
import OrderList from '../components/OrderList';
import '../styles/dashboard.css';

function Orders() {
  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-content">
        <h2>Order Management</h2>
        <p>Track orders placed via AR menu scans. Note AR-viewed items for better insights.</p>
        <section className="card">
          <h4>All Orders</h4>
          <OrderList showAll={true} withARFilter={true} /> {/* Extend OrderList to include AR filters if needed */}
        </section>
      </main>
    </div>
  );
}

export default Orders;