import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import '../styles/dashboard.css';
import '../styles/admin-pages.css';

function Profile() {
  const [profile, setProfile] = useState({
    cafeName: 'Swadpoint Cafe',
    address: '123 Flavor Street, Mumbai',
    email: 'admin@swadpoint.com',
    phone: '+91 98765 43210',
    logo: null,               // New uploaded file (File object)
    logoPreview: '/default-cafe-logo.png', // Current saved logo URL from server
  });

  const [newLogoPreview, setNewLogoPreview] = useState(null);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({ ...profile, logo: file });
      setNewLogoPreview(URL.createObjectURL(file));

      // Update custom button label with filename
      const label = e.target.parentElement;
      label.setAttribute('data-filename', file.name);
      label.classList.add('has-file');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    // In real app: upload via FormData to backend
    // const formData = new FormData();
    // if (profile.logo) formData.append('logo', profile.logo);
    // ...

    alert('Profile updated successfully!');

    // After "save", make the new preview permanent
    if (profile.logo) {
      setProfile(prev => ({
        ...prev,
        logoPreview: newLogoPreview,
        logo: null, // Clear temp file reference
      }));
      setNewLogoPreview(null);
    }
  };

  useEffect(() => {
    return () => {
      if (newLogoPreview) URL.revokeObjectURL(newLogoPreview);
    };
  }, [newLogoPreview]);

  const displayLogo = newLogoPreview || profile.logoPreview;

  return (
    <div className="dashboard-layout">
      <Header />
      <main className="dashboard-content">
        <h2>Cafe Profile & Settings</h2>
        <p>Update your cafe information — this data appears in the AR app and customer-facing menu.</p>

        <section className="card profile-section">
          <h4>Cafe Information</h4>
          <form className="profile-form" onSubmit={handleSave}>
            <div className="form-group">
              <label>Cafe Logo</label>

              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                {displayLogo ? (
                  <img
                    src={displayLogo}
                    alt="Cafe Logo Preview"
                    className="profile-avatar"
                    onError={(e) => {
                      e.target.src = '/default-cafe-logo.png'; // fallback image
                    }}
                  />
                ) : (
                  <div className="profile-avatar placeholder">
                    No logo uploaded
                  </div>
                )}
              </div>

              {/* Custom file upload button - NO emoji */}
              <label
                className={`custom-file-upload ${profile.logo ? 'has-file' : ''}`}
                data-filename={profile.logo?.name || ''}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                />
                {profile.logo ? 'Change Logo' : 'Upload Cafe Logo'}
              </label>

              {profile.logo && (
                <div className="file-preview">
                  Selected: {profile.logo.name} ({(profile.logo.size / 1024).toFixed(1)} KB)
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Cafe Name</label>
              <input
                type="text"
                value={profile.cafeName}
                onChange={e => setProfile({...profile, cafeName: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Full Address</label>
              <input
                type="text"
                value={profile.address}
                onChange={e => setProfile({...profile, address: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={e => setProfile({...profile, email: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={e => setProfile({...profile, phone: e.target.value})}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="pay-btn">Save Profile</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Profile;