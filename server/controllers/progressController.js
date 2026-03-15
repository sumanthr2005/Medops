import Progress from '../models/Progress.js';
import mongoose from 'mongoose';
import { inMemoryDb } from '../services/inMemoryDatabase.js';

const useMemory = () => mongoose.connection.readyState !== 1;

export async function saveProgress(req, res, next) {
  try {
    const { userId, courseId, lessonId, score, totalQuestions, correctAnswers, completed } = req.body;
    if (!userId || !courseId || !lessonId) {
      return res.status(400).json({ error: 'userId, courseId, and lessonId are required' });
    }
    if (useMemory()) {
      const doc = {
        userId,
        courseId,
        lessonId,
        score: score ?? 0,
        totalQuestions: totalQuestions ?? 0,
        correctAnswers: correctAnswers ?? 0,
        completed: !!completed,
        completedAt: completed ? new Date() : undefined,
      };
      const created = inMemoryDb.progress.insert(doc);
      return res.status(201).json(created);
    }
    const progress = await Progress.findOneAndUpdate(
      { userId, lessonId },
      {
        userId,
        courseId,
        lessonId,
        score: score ?? 0,
        totalQuestions: totalQuestions ?? 0,
        correctAnswers: correctAnswers ?? 0,
        completed: !!completed,
        completedAt: completed ? new Date() : undefined,
      },
      { upsert: true, new: true }
    );
    res.status(201).json(progress);
  } catch (err) {
    next(err);
  }
}

export async function getProgress(req, res, next) {
  try {
    const { userId } = req.params;
    if (useMemory()) {
      const list = inMemoryDb.progress.find({ userId });
      return res.json(list);
    }
    const list = await Progress.find({ userId }).lean();
    res.json(list);
  } catch (err) {
    next(err);
  }
}
