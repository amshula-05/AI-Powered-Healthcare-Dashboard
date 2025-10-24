import React from 'react';
import './MentalHealth.css';

const MentalHealth = () => {
  return (
    <div className="mental-health">
      <div className="page-header">
        <h1>😌 Mental Health Insights</h1>
        <p>Track your mood patterns and get AI-powered insights for better mental well-being.</p>
      </div>

      <div className="mood-tracking">
        <div className="mood-input">
          <h3>Daily Mood Log</h3>
          <textarea 
            placeholder="How are you feeling today? Describe your emotions, thoughts, or any events that affected your mood..."
            rows="4"
          ></textarea>
          <button className="btn btn-primary">
            🧠 Analyze Mood
          </button>
        </div>

        <div className="mood-summary">
          <h3>Mood Summary</h3>
          <div className="mood-stats">
            <div className="stat-card">
              <div className="stat-value">6.2</div>
              <div className="stat-label">Average Mood This Week</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">Improving</div>
              <div className="stat-label">Mood Trend</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentalHealth;
