import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard';
import DiseasePrediction from './pages/DiseasePrediction/DiseasePrediction';
import ReportAnalyzer from './pages/ReportAnalyzer/ReportAnalyzer';
import DietFitness from './pages/DietFitness/DietFitness';
import Chatbot from './pages/Chatbot/Chatbot';
import MentalHealth from './pages/MentalHealth/MentalHealth';
import MedicineStock from './pages/MedicineStock/MedicineStock';
import Profile from './pages/Profile/Profile';
import Layout from './components/Layout/Layout';
import './App.css';

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/disease-prediction" element={<DiseasePrediction />} />
            <Route path="/report-analyzer" element={<ReportAnalyzer />} />
            <Route path="/diet-fitness" element={<DietFitness />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/mental-health" element={<MentalHealth />} />
            <Route path="/medicine-stock" element={<MedicineStock />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
