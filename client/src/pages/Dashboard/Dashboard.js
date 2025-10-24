import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Hello, Amshula 👋</h1>
        <p>Welcome to your health dashboard. Here's an overview of your health metrics.</p>
      </div>

      {/* Health Summary Cards */}
      <div className="health-cards">
        <div className="health-card">
          <div className="health-card-icon" style={{ background: 'linear-gradient(45deg, #DC3545, #E57373)' }}>
            ❤️
          </div>
          <h3>Heart Risk Score</h3>
          <div className="health-card-value" style={{ color: '#28A745' }}>Low Risk – 18%</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '18%', background: 'linear-gradient(45deg, #28A745, #5CB85C)' }}></div>
          </div>
        </div>

        <div className="health-card">
          <div className="health-card-icon" style={{ background: 'linear-gradient(45deg, #FFC107, #FFD43B)' }}>
            😰
          </div>
          <h3>Stress Level</h3>
          <div className="health-card-value" style={{ color: '#FFC107' }}>Moderate</div>
          <div className="status-badge" style={{ background: '#FFC107', color: 'white' }}>Manageable</div>
        </div>

        <div className="health-card">
          <div className="health-card-icon" style={{ background: 'linear-gradient(45deg, #007BFF, #4A9EFF)' }}>
            ⚖️
          </div>
          <h3>BMI Indicator</h3>
          <div className="health-card-value" style={{ color: '#28A745' }}>22.5</div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '75%', background: 'linear-gradient(45deg, #28A745, #5CB85C)' }}></div>
          </div>
          <div className="health-card-label">Healthy Range</div>
        </div>

        <div className="health-card">
          <div className="health-card-icon" style={{ background: 'linear-gradient(45deg, #28A745, #5CB85C)' }}>
            💊
          </div>
          <h3>Medicine Stock</h3>
          <div className="health-card-value" style={{ color: '#28A745' }}>85%</div>
          <div className="status-badge" style={{ background: '#28A745', color: 'white' }}>Good Stock</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>Disease Risk Trends</h3>
          <div className="chart-placeholder">
            <p>📈 Chart showing disease risk trends over time</p>
            <p>Heart Disease Risk: 18%</p>
            <p>Diabetes Risk: 12%</p>
          </div>
        </div>

        <div className="chart-card">
          <h3>Daily Symptoms Log</h3>
          <div className="chart-placeholder">
            <p>📊 Bar chart showing daily symptoms</p>
            <p>Monday: 3 symptoms</p>
            <p>Tuesday: 2 symptoms</p>
            <p>Wednesday: 5 symptoms</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="btn btn-primary">
            🧠 Predict Disease
          </button>
          <button className="btn btn-secondary">
            📄 Upload Report
          </button>
          <button className="btn btn-primary">
            💬 Chat with AI Assistant
          </button>
          <button className="btn btn-danger">
            📊 Health Risk Analysis
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
