import Roadmap from '../models/Roadmap.js';
import mongoose from 'mongoose';
import { createRoadmap } from '../services/roadmapService.js';
import { inMemoryDb } from '../services/inMemoryDatabase.js';

const useMemory = () => mongoose.connection.readyState !== 1;

export async function generateRoadmapFromGoal(req, res, next) {
  try {
    const { goal } = req.body;
    if (!goal || typeof goal !== 'string') {
      return res.status(400).json({ error: 'Goal is required' });
    }
    const data = await createRoadmap(goal.trim());
    if (useMemory()) {
      const roadmap = inMemoryDb.roadmaps.insert(data);
      return res.status(201).json(roadmap);
    }
    const roadmap = await Roadmap.create(data);
    res.status(201).json(roadmap);
  } catch (err) {
    next(err);
  }
}

export async function getRoadmapById(req, res, next) {
  try {
    const { id } = req.params;
    if (useMemory()) {
      const roadmap = inMemoryDb.roadmaps.findById(id);
      if (!roadmap) return res.status(404).json({ error: 'Roadmap not found' });
      return res.json(roadmap);
    }
    const roadmap = await Roadmap.findById(id).lean();
    if (!roadmap) return res.status(404).json({ error: 'Roadmap not found' });
    res.json(roadmap);
  } catch (err) {
    next(err);
  }
}
