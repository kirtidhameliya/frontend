import React from 'react';

const orders = [
  { table: 'A4', name: 'Ariel Hikmat', order: '#0191', status: 'Ready', color: '#228B22' },
  { table: 'B2', name: 'Dennis Freeman', order: '#0186', status: 'In Progress', color: '#FFD700' },
  { table: 'C1', name: 'Sarah Johnson', order: '#0193', status: 'Ready', color: '#228B22' },
  { table: 'D3', name: 'Raj Patel', order: '#0188', status: 'Preparing', color: '#FFA500' },
];

function OrderList() {
  return (
    <div className="order-list card">
      <h4>Order List</h4>
      <input type="text" placeholder="Search orders..." className="search-input" />
      <div className="list-items">
        {orders.map((order, i) => (
          <div key={i} className="list-item">
            <div className="table-badge">{order.table}</div>
            <div className="customer-info">
              <p className="name">{order.name}</p>
              <p className="order-id">{order.order}</p>
            </div>
            <span className="status-badge" style={{ backgroundColor: order.color }}>
              {order.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderList;