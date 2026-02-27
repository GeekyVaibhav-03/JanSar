# JanSarthi - AI-Powered Government Services Portal

A modern, multilingual government services platform with an AI voice assistant, enabling citizens to access government services, verify identity, check eligibility, and submit applications seamlessly.

---

## 🌟 Features

- **AI Voice Assistant** — Multilingual chat support powered by OpenAI for guiding citizens through government services
- **Aadhaar Verification** — Identity verification through Aadhaar number lookup
- **Eligibility Checker** — Determine eligibility for various government schemes
- **Service Applications** — Apply for government services like birth certificates, passports, etc.
- **Application Tracking** — Track the status of submitted applications
- **Responsive Design** — Modern UI built with React, Tailwind CSS, and Radix UI components

---

## 📁 Project Structure

```
JanSarthi/
├── backend/                    # Node.js + Express API server
│   ├── server.js               # Entry point
│   ├── routes/                 # API route definitions
│   ├── controllers/            # Request handlers
│   ├── services/               # Business logic
│   ├── models/                 # Data models & mock databases
│   └── utils/                  # Utility functions
│
├── client/                     # React + Vite + TypeScript frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable UI components
│   │   ├── hooks/              # Custom React hooks
│   │   └── services/           # API service functions
│   └── public/                 # Static assets
│
└── README.md                   # This file
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- OpenAI API Key

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Add your OpenAI API key to .env
# OPENAI_API_KEY=your_api_key_here

# Start the server
npm run dev        # Development (with auto-reload)
npm start          # Production
```

Backend runs at: `http://localhost:5000`

### Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔑 Environment Variables

### Backend (.env)

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 5000) |
| `OPENAI_API_KEY` | Yes | OpenAI API key for chat functionality |
| `NODE_ENV` | No | Environment mode (development/production) |

---

## 📡 API Endpoints

Base URL: `http://localhost:5000/api/v1`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/verify-aadhaar` | Verify Aadhaar number |
| POST | `/check-eligibility` | Check scheme eligibility |
| POST | `/submit-application` | Submit service application |
| POST | `/chat` | AI chat assistant |

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **AI Integration**: OpenAI API
- **Environment**: dotenv

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI, shadcn/ui
- **State Management**: TanStack Query
- **Animations**: Framer Motion
- **Routing**: React Router

---

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, life events, and quick access cards |
| `/login` | User authentication |
| `/dashboard` | User dashboard with services overview |
| `/apply` | Service application form with multi-step wizard |
| `/track` | Track application status |

---

## 🧪 Development

### Running Tests (Frontend)

```bash
cd client
npm run test
```

### Linting

```bash
cd client
npm run lint
```

### Building for Production

```bash
# Backend
cd backend
npm start

# Frontend
cd client
npm run build
npm run preview
```

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
