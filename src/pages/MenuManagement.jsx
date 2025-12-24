import React, { useState } from 'react';
import Header from '../components/Header';
import '../styles/dashboard.css';
import '../styles/admin-pages.css';

function MenuManagement() {
  const [items, setItems] = useState([
    { id: 1, name: 'Classic Burger', price: 12.90, category: 'Mains', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd', model3D: 'burger.glb' },
    { id: 2, name: 'Margherita Pizza', price: 14.50, category: 'Mains', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591', model3D: null },
  ]);

  const [newItem, setNewItem] = useState({
    name: '', price: '', category: '', image: null, model3D: null
  });

  const handleAdd = (e) => {
    e.preventDefault();
    setItems([...items, { ...newItem, id: items.length + 1 }]);
    setNewItem({ name: '', price: '', category: '', image: null, model3D: null });
  };

  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-content">
        <h2>Menu Management</h2>
        <p>Build your AR-enabled menu: Upload high-quality photos and 3D models (GLB/USDZ format) for immersive table projection.</p>

        <section className="card add-form-section">
          <h4>Add New Menu Item</h4>
          <form className="menu-form" onSubmit={handleAdd}>
            <div className="form-group">
              <label>Dish Name</label>
              <input
                type="text"
                placeholder="e.g. Truffle Pasta"
                value={newItem.name}
                onChange={e => setNewItem({...newItem, name: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Price</label>
              <input
                type="number"
                step="0.01"
                placeholder="12.90"
                value={newItem.price}
                onChange={e => setNewItem({...newItem, price: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                value={newItem.category}
                onChange={e => setNewItem({...newItem, category: e.target.value})}
                required
              >
                <option value="">Select category</option>
                <option>Mains</option>
                <option>Starters</option>
                <option>Beverages</option>
                <option>Desserts</option>
              </select>
            </div>

            <div className="form-group">
              <label>Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={e => setNewItem({...newItem, image: e.target.files[0]})}
              />
            </div>

            <div className="form-group">
              <label>3D Model (for AR) — GLB or USDZ</label>
              <input
                type="file"
                accept=".glb,.usdz"
                onChange={e => setNewItem({...newItem, model3D: e.target.files[0]})}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="pay-btn">Add Item</button>
            </div>
          </form>
        </section>

        <section className="card">
          <h4>Your Menu Items</h4>
          <div className="menu-item-list">
            {items.map(item => (
              <div key={item.id} className="menu-item-card">
                <div className="menu-item-preview">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="menu-item-info">
                  <h5>{item.name}</h5>
                  <div className="price">${item.price.toFixed(2)}</div>
                  <div className="category">{item.category}</div>
                  <div className={`model-status ${item.model3D ? 'model-ready' : 'model-missing'}`}>
                    {item.model3D ? '3D Model Ready' : 'No 3D Model'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default MenuManagement;