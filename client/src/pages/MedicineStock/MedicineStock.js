import React from 'react';
import './MedicineStock.css';

const MedicineStock = () => {
  return (
    <div className="medicine-stock">
      <div className="page-header">
        <h1>💊 Medicine Stock Predictor</h1>
        <p>AI-powered predictions for medicine stock levels and automatic refill reminders.</p>
      </div>

      <div className="stock-summary">
        <div className="summary-card">
          <div className="card-icon">✅</div>
          <div className="card-value">3</div>
          <div className="card-label">Good Stock</div>
        </div>
        <div className="summary-card">
          <div className="card-icon">⚠️</div>
          <div className="card-value">1</div>
          <div className="card-label">Running Low</div>
        </div>
        <div className="summary-card">
          <div className="card-icon">🔴</div>
          <div className="card-value">1</div>
          <div className="card-label">Critical/Empty</div>
        </div>
        <div className="summary-card">
          <div className="card-icon">💊</div>
          <div className="card-value">5</div>
          <div className="card-label">Total Medicines</div>
        </div>
      </div>

      <div className="medicine-list">
        <h3>Medicine Inventory & Predictions</h3>
        <div className="medicine-item">
          <div className="medicine-info">
            <h4>💊 Pain Relief Tablets</h4>
            <p>15 units remaining | Predicted empty: Jan 25</p>
          </div>
          <div className="medicine-status warning">Running Low</div>
          <button className="btn btn-secondary">Reorder</button>
        </div>

        <div className="medicine-item">
          <div className="medicine-info">
            <h4>💊 Blood Pressure Medication</h4>
            <p>45 units remaining | Predicted empty: Feb 15</p>
          </div>
          <div className="medicine-status success">Good Stock</div>
          <button className="btn btn-secondary" disabled>Reorder</button>
        </div>
      </div>
    </div>
  );
};

export default MedicineStock;
