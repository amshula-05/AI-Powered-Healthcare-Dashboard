import React from 'react';
import './Chatbot.css';

const Chatbot = () => {
  return (
    <div className="chatbot">
      <div className="page-header">
        <h1>💬 AI Health Assistant</h1>
        <p>Chat with your virtual health assistant for medical guidance, symptom logging, and health advice.</p>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          <div className="message bot-message">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <p>Hello! I'm your AI Health Assistant. I can help you with health questions, symptom logging, and scheduling. How can I assist you today?</p>
              <span className="message-time">10:30 AM</span>
            </div>
          </div>
        </div>

        <div className="chat-input">
          <input type="text" placeholder="Type your health question or concern..." />
          <button className="send-btn">📤</button>
        </div>

        <div className="quick-suggestions">
          <h4>Quick Suggestions:</h4>
          <div className="suggestion-chips">
            <button className="suggestion-chip">I have chest pain and shortness of breath</button>
            <button className="suggestion-chip">What are the symptoms of diabetes?</button>
            <button className="suggestion-chip">Schedule a doctor appointment</button>
            <button className="suggestion-chip">Log my daily symptoms</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
