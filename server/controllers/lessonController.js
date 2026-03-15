import Lesson from '../models/Lesson.js';
import mongoose from 'mongoose';
import { inMemoryDb } from '../services/inMemoryDatabase.js';

const useMemory = () => mongoose.connection.readyState !== 1;

export async function getLessonById(req, res, next) {
  try {
    const { id } = req.params;
    if (useMemory()) {
      const lesson = inMemoryDb.lessons.findById(id);
      if (!lesson) return res.status(404).json({ error: 'Lesson not found' });
      return res.json(lesson);
    }
    const lesson = await Lesson.findById(id).lean();
    if (!lesson) return res.status(404).json({ error: 'Lesson not found' });
    res.json(lesson);
  } catch (err) {
    next(err);
  }
}
