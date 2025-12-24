import React from 'react';
import Header from '../components/Header';
import PaymentList from '../components/PaymentList';
import '../styles/dashboard.css';

function Payments() {
  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-content">
        <h2>Payments & Transactions</h2>
        <p>Monitor payments from AR-enhanced orders. AR views often boost conversion rates.</p>
        <section className="card">
          <h4>All Payments</h4>
          <PaymentList showAll={true} />
        </section>
      </main>
    </div>
  );
}

export default Payments;