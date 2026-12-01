# Forma — Interview Practice Lab

A full-stack MERN interview-preparation workspace inspired by the supplied Forma demo.

## Features
- Responsive dashboard with sidebar navigation, weekly goal, activity stats and recent sessions
- Practice Studio for Full Stack, Frontend and Behavioral interviews
- AI-generated interview questions and AI feedback using the OpenAI API
- JWT authentication, password hashing with bcrypt, protected API routes
- MongoDB persistence for users, interview sessions and progress
- Resource library and progress history
- Demo-friendly seed question fallback when no AI key is configured

## Stack
React + Vite, React Router, plain CSS, Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs, OpenAI SDK.

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas URI
- OpenAI API key for live AI question generation and evaluation

## Run locally

### 1. Configure the backend
```bash
cd backend
cp .env.example .env
```
Edit `backend/.env`:
- `MONGODB_URI` — your MongoDB connection string
- `JWT_SECRET` — long random secret
- `OPENAI_API_KEY` — your API key
- `CLIENT_URL=http://localhost:5173`

### 2. Start backend
```bash
npm install
npm run dev
```
API runs at `http://localhost:5000`.

### 3. Start frontend in another terminal
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173`.

## AI configuration
The API key is used only by the backend. Never put it in a `VITE_` variable or commit `.env`.
Set `OPENAI_MODEL` in the backend environment if you want to select another model supported by your account. The default is `gpt-4.1-mini`.

If `OPENAI_API_KEY` is empty, the app uses clearly-labelled sample questions and feedback so you can still test the workflow.

## API routes
| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current user |
| GET | `/api/dashboard` | Dashboard summary |
| GET | `/api/questions?category=frontend` | Get interview questions |
| POST | `/api/sessions` | Save a completed practice session |
| GET | `/api/sessions` | List current user's sessions |
| POST | `/api/ai/question` | Generate an interview question |
| POST | `/api/ai/evaluate` | Evaluate an answer |

## GitHub upload
Create a repository named `forma-interview-lab`, then:
```bash
git init
git add .
git commit -m "Build Forma Interview Lab MERN application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/forma-interview-lab.git
git push -u origin main
```

## Notes
- This project recreates the visible product experience and workflows from the shared published demo. It is not the original site's exported source.
- Google OAuth is not wired in this starter; the email/password JWT flow is implemented. Add Google OAuth credentials and a verified OAuth flow before advertising Google sign-in.
- Do not commit `.env`, API keys, database credentials or real user data.
