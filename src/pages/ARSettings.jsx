import React, { useState } from 'react';
import Header from '../components/Header';
import '../styles/dashboard.css';
import '../styles/admin-pages.css';

function ARSettings() {
  const [qrCode, setQrCode] = useState(null);
  const [arAppUrl, setArAppUrl] = useState('https://ar.swadpoint.com/viewer');

  const generateQR = () => {
    // In real app: call QR code API (e.g. QRCode Monkey, goqr.me, etc.)
    setQrCode('https://api.qrserver.com/v1/create-qr-code/?data=https://swadpoint.com/menu&size=300x300');
  };

  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-content">
        <h2>AR Menu Settings</h2>
        <p>Configure how customers experience 3D dishes on their tables via smartphone camera.</p>

        <section className="card qr-section">
          <h4>Table QR Code Generator</h4>
          <p>Print this QR and place it on each table. Scanning launches the AR viewer.</p>
          <div className="form-actions">
            <button onClick={generateQR} className="pay-btn">Generate QR Code</button>
          </div>
          {qrCode && (
            <div>
              <img src={qrCode} alt="Table QR Code" />
              <p style={{ marginTop: '1rem', fontSize: '0.95rem', color: 'var(--text-light)' }}>
                Link points to: https://swadpoint.com/menu
              </p>
            </div>
          )}
        </section>

        <section className="card">
          <h4>AR Viewer & App Integration</h4>
          <div className="ar-integration-form">
            <div className="form-group">
              <label>AR Viewer URL (WebAR or App deep link)</label>
              <input
                type="url"
                value={arAppUrl}
                onChange={e => setArAppUrl(e.target.value)}
                placeholder="https://ar.swadpoint.com/viewer"
              />
            </div>
            <div className="form-actions">
              <button className="pay-btn">Save Settings</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ARSettings;