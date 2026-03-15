import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import { errorHandler } from './middlewares/errorHandler.js';
import courseRoutes from './routes/courseRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';
import roadmapRoutes from './routes/roadmapRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import youtubeRoutes from './routes/youtubeRoutes.js';
import progressRoutes from './routes/progressRoutes.js';

const PORT = process.env.PORT || 5000;
const app = express();

connectDB();

app.use(cors({ origin: true }));
app.use(express.json());

app.use('/api/courses', courseRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/youtube', youtubeRoutes);
app.use('/api/progress', progressRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true, demo: !process.env.OPENAI_API_KEY }));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  if (!process.env.OPENAI_API_KEY) console.log('Running in DEMO MODE (no OpenAI key). Set OPENAI_API_KEY for real AI.');
});
