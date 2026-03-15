import { searchVideos } from '../services/youtubeService.js';

export async function search(req, res, next) {
  try {
    const q = req.query.q || req.query.query || '';
    const max = Math.min(parseInt(req.query.maxResults, 10) || 3, 10);
    const items = await searchVideos(q, max);
    res.json({ items });
  } catch (err) {
    next(err);
  }
}
