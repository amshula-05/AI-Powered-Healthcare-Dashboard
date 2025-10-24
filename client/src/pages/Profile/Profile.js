import React from 'react';
import './Profile.css';

const Profile = () => {
  return (
    <div className="profile">
      <div className="page-header">
        <h1>👤 Profile Settings</h1>
        <p>Manage your personal information, health data, and notification preferences.</p>
      </div>

      <div className="profile-content">
        <div className="profile-overview">
          <div className="profile-avatar">A</div>
          <h2>Amshula</h2>
          <p>Healthcare Dashboard User</p>
          <button className="btn btn-primary">✏️ Edit Profile</button>
        </div>

        <div className="profile-details">
          <div className="form-section">
            <h3>Personal Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value="Amshula" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value="amshula@example.com" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" value="+1 (555) 123-4567" />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <input type="date" value="1990-05-15" />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Health Information</h3>
            <div className="health-conditions">
              <h4>Health Conditions:</h4>
              <div className="condition-tags">
                <span className="condition-tag">Hypertension</span>
                <span className="condition-tag">Type 2 Diabetes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
