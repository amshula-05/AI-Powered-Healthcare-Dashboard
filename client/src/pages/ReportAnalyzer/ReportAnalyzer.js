import React from 'react';
import './ReportAnalyzer.css';

const ReportAnalyzer = () => {
  return (
    <div className="report-analyzer">
      <div className="page-header">
        <h1>📄 AI Report Analyzer</h1>
        <p>Upload your lab reports (PDF or image) for AI-powered analysis and abnormality detection.</p>
      </div>

      <div className="analyzer-content">
        <div className="upload-section">
          <div className="upload-area">
            <div className="upload-icon">📤</div>
            <h3>Drag & drop your lab report here</h3>
            <p>or click to browse files</p>
            <p className="upload-hint">Supports PDF, PNG, JPG, JPEG files</p>
          </div>
          <button className="btn btn-secondary">
            📄 Analyze Report
          </button>
        </div>

        <div className="analysis-results">
          <h3>Analysis Results</h3>
          <div className="result-placeholder">
            <p>Upload a report to see analysis results</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportAnalyzer;
