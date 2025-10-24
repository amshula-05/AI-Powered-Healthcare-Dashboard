import React from 'react';
import './DietFitness.css';

const DietFitness = () => {
  return (
    <div className="diet-fitness">
      <div className="page-header">
        <h1>🍎 Diet & Fitness Recommendations</h1>
        <p>Personalized meal plans and workout routines powered by AI and nutrition science.</p>
      </div>

      <div className="tabs">
        <button className="tab-btn active">🍽️ Diet Plan</button>
        <button className="tab-btn">💪 Workout Plan</button>
      </div>

      <div className="recommendations">
        <div className="meal-card">
          <h3>🍽️ Mediterranean Quinoa Bowl</h3>
          <p>420 calories | 18g protein | 15 min prep</p>
          <div className="ingredients">
            <span className="ingredient">Quinoa</span>
            <span className="ingredient">Cherry tomatoes</span>
            <span className="ingredient">Cucumber</span>
            <span className="ingredient">Feta cheese</span>
          </div>
        </div>

        <div className="meal-card">
          <h3>🐟 Grilled Salmon with Sweet Potato</h3>
          <p>380 calories | 32g protein | 25 min prep</p>
          <div className="ingredients">
            <span className="ingredient">Salmon fillet</span>
            <span className="ingredient">Sweet potato</span>
            <span className="ingredient">Broccoli</span>
            <span className="ingredient">Lemon</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietFitness;
