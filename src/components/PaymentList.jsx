import React from 'react';

const payments = [
  { table: 'C2', name: 'Maja Becker', order: '#0189', amount: '₹1,240' },
  { table: 'A1', name: 'Liam Chen', order: '#0190', amount: '₹890' },
  { table: 'B4', name: 'Priya Sharma', order: '#0192', amount: '₹2,100' },
];

function PaymentList() {
  return (
    <div className="payment-list card">
      <h4>Pending Payments</h4>
      <input type="text" placeholder="Search payments..." className="search-input" />
      <div className="list-items">
        {payments.map((payment, i) => (
          <div key={i} className="list-item">
            <div className="table-badge">{payment.table}</div>
            <div className="customer-info">
              <p className="name">{payment.name}</p>
              <p className="order-id">{payment.order}</p>
            </div>
            <button className="pay-btn">{payment.amount} → Pay Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PaymentList;