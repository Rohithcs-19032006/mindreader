# MindReader – AI Virtual Psychiatric Assistant

> **Disclaimer:** This application is not a licensed psychiatrist. It provides AI-based emotional support and guidance only.

A full-stack mental wellness platform with sentiment analysis, emotional support, and calming UX.

## Features

- **Auth:** JWT, role-based (User/Admin), bcrypt, profile & language
- **Home:** Wellness tips, breathing exercise, affirmations, calming animations
- **Assessment:** Structured psychological questions (scale, multiple choice, open text)
- **AI Analysis:** Sentiment, emotion detection, stress level, suggestions & resources
- **Results:** Animated avatar (TTS) + text report with charts & downloadable PDF
- **i18n:** English, Hindi, Kannada
- **Theme:** Dark / Light with glassmorphism and smooth animations
- **Admin:** Anonymous analytics, emotional trends, assessment counts

## Tech Stack

| Layer    | Stack                          |
|----------|---------------------------------|
| Frontend | React (Vite), Tailwind, Framer Motion, Three.js, i18next |
| Backend  | Node.js, Express, MongoDB, JWT |
| AI       | Sentiment analysis, emotion classification (Node + optional Python) |

## Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env   # set MONGODB_URI, JWT_SECRET
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Optional: Python ML service (advanced sentiment/emotion)

```bash
cd ml-service
pip install -r requirements.txt
uvicorn main:app --reload
```

Set `ML_SERVICE_URL` in backend `.env` if using.

## Project Structure

```
project mindreader/
├── backend/          # Express API, auth, assessments, analytics
├── frontend/         # React app, pages, components, i18n, theme
├── ml-service/       # Optional FastAPI sentiment/emotion service
└── README.md
```

## Security & Ethics

- Minimal data storage; sensitive fields encrypted
- No medical diagnosis; crisis helpline suggested when severe distress detected
- Admin sees only anonymous, aggregated data

## License

MIT (or your choice)
