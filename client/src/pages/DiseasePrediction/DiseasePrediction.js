import React from 'react';
import './DiseasePrediction.css';

const DiseasePrediction = () => {
  return (
    <div className="disease-prediction">
      <div className="page-header">
        <h1>🧠 Disease Prediction Engine</h1>
        <p>Select your symptoms to get AI-powered disease predictions with confidence scores.</p>
      </div>

      <div className="prediction-content">
        <div className="symptom-selection">
          <h3>Select Your Symptoms</h3>
          <div className="symptom-grid">
            {['Fever', 'Headache', 'Fatigue', 'Cough', 'Chest Pain', 'Shortness of Breath', 
              'Nausea', 'Vomiting', 'Diarrhea', 'Abdominal Pain', 'Joint Pain', 'Muscle Weakness'].map(symptom => (
              <button key={symptom} className="symptom-chip">
                {symptom}
              </button>
            ))}
          </div>
          <button className="btn btn-primary analyze-btn">
            🧠 Analyze Symptoms
          </button>
        </div>

        <div className="prediction-results">
          <h3>Prediction Results</h3>
          <div className="result-placeholder">
            <p>Select symptoms and click "Analyze Symptoms" to get predictions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseasePrediction;
