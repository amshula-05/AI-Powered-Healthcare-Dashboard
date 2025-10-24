# Healthcare Dashboard

An AI-powered healthcare dashboard that provides comprehensive health monitoring, disease prediction, and personalized health recommendations.

## Features

### 🏥 Core Health Features
- **Disease Prediction Engine** - Predicts possible diseases based on symptoms, reports, and user history
- **AI-based Report Analyzer** - Automatically interprets uploaded lab reports and highlights abnormalities
- **Health Risk Scoring Model** - Calculates personalized risk levels for diseases (diabetes, heart issues, etc.)
- **Symptom Pattern Detector** - Tracks daily symptoms and predicts possible health changes

### 🤖 AI Assistant & Analysis
- **AI Chatbot (Virtual Health Assistant)** - Answers health-related queries, logs symptoms, and assists in scheduling
- **Mental Health Insights** - Analyzes mood patterns from user input (text/voice) to detect stress or anxiety

### 🍎 Lifestyle & Wellness
- **Personalized Diet & Fitness Recommendation System** - Suggests meals, workouts, and routines using ML models
- **Predictive Medicine Stock Refill** - Uses past usage data to predict when to reorder medicines

## Tech Stack

### Frontend
- React 18 with TypeScript
- Material-UI (MUI) for modern UI components
- Chart.js for data visualization
- React Router for navigation
- Axios for API communication

### Backend
- Node.js with Express
- Python with Flask for ML models
- TensorFlow.js for client-side ML
- PostgreSQL for data storage
- Redis for caching

### AI/ML Libraries
- scikit-learn for traditional ML models
- TensorFlow/PyTorch for deep learning
- spaCy for NLP processing
- OpenCV for image processing

## Project Structure

```
healthcare-dashboard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Main application pages
│   │   ├── services/      # API services
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript type definitions
├── server/                # Node.js backend
│   ├── routes/            # API routes
│   ├── models/            # Database models
│   ├── middleware/        # Custom middleware
│   └── utils/             # Server utilities
├── ml-models/             # Python ML models
│   ├── disease_prediction/
│   ├── report_analyzer/
│   ├── risk_scoring/
│   └── chatbot/
└── docs/                  # Documentation
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Python (v3.8 or higher)
- PostgreSQL
- Redis

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install-all
   ```

3. Set up environment variables:
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

4. Start the development servers:
   ```bash
   npm run dev
   ```

## API Endpoints

### Health Monitoring
- `GET /api/health/dashboard` - Get user health dashboard data
- `POST /api/health/symptoms` - Log new symptoms
- `GET /api/health/history` - Get health history

### Disease Prediction
- `POST /api/prediction/disease` - Predict diseases from symptoms
- `GET /api/prediction/models` - Get available prediction models

### Report Analysis
- `POST /api/reports/upload` - Upload lab reports
- `GET /api/reports/analysis/:id` - Get report analysis

### AI Chatbot
- `POST /api/chatbot/message` - Send message to health assistant
- `GET /api/chatbot/history` - Get chat history

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
