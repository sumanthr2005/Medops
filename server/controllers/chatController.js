import { getTutorResponse } from '../services/chatService.js';

export async function postChat(req, res, next) {
  try {
    const { message, lessonId, lessonContent } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }
    const result = await getTutorResponse(message, lessonId, lessonContent);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
