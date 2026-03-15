import express from 'express';
import { saveProgress, getProgress } from '../controllers/progressController.js';
import { optionalAuth } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.use(optionalAuth);
router.post('/', saveProgress);
router.get('/:userId', getProgress);

export default router;
