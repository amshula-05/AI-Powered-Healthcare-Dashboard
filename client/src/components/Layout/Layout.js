import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Dashboard', icon: '🏠', path: '/dashboard' },
    { text: 'Disease Prediction', icon: '🧠', path: '/disease-prediction' },
    { text: 'Report Analyzer', icon: '📄', path: '/report-analyzer' },
    { text: 'Diet & Fitness', icon: '🍎', path: '/diet-fitness' },
    { text: 'AI Chatbot', icon: '💬', path: '/chatbot' },
    { text: 'Mental Health', icon: '😌', path: '/mental-health' },
    { text: 'Medicine Stock', icon: '💊', path: '/medicine-stock' },
    { text: 'Profile', icon: '👤', path: '/profile' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">H</div>
            <span className="logo-text">HealthAI</span>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.text}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => handleNavigation(item.path)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.text}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-content">
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              ☰
            </button>
            <h1 className="header-title">Healthcare Dashboard</h1>
            <div className="header-actions">
              <button className="notification-btn">🔔</button>
              <button className="profile-btn">A</button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">
          {children}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-menu">
            {menuItems.map((item) => (
              <button
                key={item.text}
                className={`mobile-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => handleNavigation(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
