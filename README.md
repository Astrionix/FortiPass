# FortiPass - Intelligent Password Strength Analyzer

FortiPass is a full-stack web application that evaluates the strength of user passwords in real-time using both frontend and backend validation.

## Features

- **Real-time Password Strength Meter**: Analyzes length, complexity, and patterns.
- **Visual Feedback**: Color-coded strength bar (Weak, Medium, Strong).
- **Smart Suggestions**: Provides actionable advice to improve password strength.
- **Secure**: No raw passwords are stored.
- **Analytics**: Tracks the number of weak, medium, and strong passwords analyzed (in-memory).

## Tech Stack

- **Frontend**: Next.js, React, TailwindCSS, Framer Motion, Lucide React.
- **Backend**: Node.js, Express.
- **Security**: Custom password scoring algorithm.

## Getting Started

### Prerequisites

- Node.js installed.

### Installation

1.  Clone the repository.
2.  Install dependencies for both frontend and backend.

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### Running the Application

1.  Start the backend server:

```bash
cd backend
npm run dev
```

The backend runs on `http://localhost:5000`.

2.  Start the frontend development server:

```bash
cd frontend
npm run dev
```

The frontend runs on `http://localhost:3000`.

## API Endpoints

- `POST /api/check-strength`: Analyze password strength.
- `GET /api/analytics`: Get password strength statistics.

## Project Structure

```
FortiPass/
│── backend/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── utils/passwordChecker.js
│   └── package.json
│
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PasswordInput.tsx
│   │   │   ├── StrengthBar.tsx
│   │   │   └── Suggestions.tsx
│   │   ├── app/
│   │   │   └── page.tsx
│   └── package.json
│
└── README.md
```
