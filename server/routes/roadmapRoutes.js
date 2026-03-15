import express from 'express';
import { generateRoadmapFromGoal, getRoadmapById } from '../controllers/roadmapController.js';

const router = express.Router();
router.post('/generate', generateRoadmapFromGoal);
router.get('/:id', getRoadmapById);

export default router;
