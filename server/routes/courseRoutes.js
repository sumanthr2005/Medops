import express from 'express';
import { generateCourseFromTopic, listCourses, getCourseById } from '../controllers/courseController.js';
import { optionalAuth } from '../middlewares/authMiddleware.js';

const router = express.Router();
router.use(optionalAuth);

router.post('/generate', generateCourseFromTopic);
router.get('/', listCourses);
router.get('/:id', getCourseById);

export default router;
