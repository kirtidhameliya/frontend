import React from "react";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">bitepoint</h2>

      <ul className="menu">
        <li className="active">Dashboard</li>
        <li>Menu</li>
        <li>Orders</li>
        <li>Tables</li>
        <li>Payments</li>
        <li>Analytics</li>
        <li>Settings</li>
      </ul>

      <div className="sidebar-footer">
        <p><strong>Olivia Samantha</strong></p>
        <span>Manager</span>
      </div>
    </div>
  );
}

export default Sidebar;
