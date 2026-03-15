# TEXT-TO-LEARN: AI Powered Course Generator

A full-stack AI learning platform where users input a topic and instantly receive a complete structured course with lessons, quizzes, videos, and explanations.

## Project Overview

- **Input**: A topic (e.g., "Introduction to Machine Learning")
- **Output**: Full course with title, description, tags, 3–6 modules, 3–5 lessons per module
- **Each lesson**: Objectives, headings, paragraphs, code examples, YouTube video suggestions, interactive MCQ quizzes

## Architecture

- **Frontend**: React + Vite + TailwindCSS, React Router v6, Framer Motion
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **AI**: OpenAI API or Google Gemini API (with mock fallback)
- **Video**: YouTube Data API (with mock fallback)

The app runs in **DEMO MODE** when environment variables are missing: mock AI, roadmap, and video services are used, and an in-memory store can back the database.

## Folder Structure

```
project-root/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components, quiz, roadmap, chat, blocks
│   │   ├── pages/          # Home, Course, Lesson, Roadmap, Tutor
│   │   ├── hooks/          # useCourses, useRoadmap, useTutorChat
│   │   ├── context/        # AppContext
│   │   ├── utils/          # api.js
│   │   └── styles/         # globals.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── config/             # db.js
│   ├── controllers/        # course, lesson, roadmap, chat
│   ├── middlewares/        # auth, errorHandler
│   ├── models/             # Course, Module, Lesson, User, Progress, Roadmap
│   ├── routes/             # API routes
│   ├── services/           # AI, YouTube, roadmap, chat, mocks
│   ├── seed/               # seedCourses.js
│   ├── utils/              # promptTemplates.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── package.json
└── README.md
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd text-to-learn
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```
   Or manually:
   ```bash
   npm install
   cd server && npm install
   cd ../client && npm install
   ```

3. **Environment variables** (optional – app works without them in demo mode)
   - Copy `server/.env.example` to `server/.env`
   - Fill in:
     - `OPENAI_API_KEY` or `GEMINI_API_KEY`
     - `YOUTUBE_API_KEY`
     - `MONGO_URI`

## Running the Application

- **Backend**: `npm run server` (or `cd server && npm run dev`)
- **Frontend**: `npm run client` (or `cd client && npm run dev`)

Open the client URL (e.g. `http://localhost:5173`).

## API Documentation

### Courses

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/courses/generate` | Generate course from topic (body: `{ topic }`) |
| GET | `/api/courses` | List all courses |
| GET | `/api/courses/:id` | Get course by ID |

### Lessons

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/lessons/:id` | Get lesson by ID |

### Progress

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/progress` | Save quiz progress (body: `userId, courseId, lessonId, score, completed`) |
| GET | `/api/progress/:userId` | Get user progress |

### Roadmap

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/roadmap/generate` | Generate roadmap (body: `{ goal }`) |
| GET | `/api/roadmap/:id` | Get roadmap by ID |

### Chat (Tutor)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat` | Send message (body: `{ message, lessonId, lessonContent }`) |

### YouTube

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/youtube/search?q=...` | Search videos (uses mock if no key) |

## Deployment

- **Backend**: Set `NODE_ENV=production`, `MONGO_URI`, and API keys. Run `node server.js` or use a process manager (e.g. PM2).
- **Frontend**: `cd client && npm run build`. Serve the `dist/` folder with nginx, Vercel, or similar.
- Ensure CORS allows your frontend origin in production.

## Features

1. **Interactive Quiz & Progress Tracking** – QuizCard, QuizQuestion, QuizOption, QuizResultPanel, ProgressBar; progress stored in DB.
2. **AI Learning Roadmap Generator** – Goal-based roadmap with stages; RoadmapPage, RoadmapNode, RoadmapGraph, RoadmapStageCard.
3. **AI Course Tutor Chat** – Contextual tutor using lesson content; TutorChatPanel, ChatMessageBubble, ChatInputBox.

## License

MIT
