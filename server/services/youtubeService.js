import axios from 'axios';
import { mockSearchVideos } from './mockVideoService.js';

const API_KEY = process.env.YOUTUBE_API_KEY;
const BASE = 'https://www.googleapis.com/youtube/v3';

function useMock() {
  return !API_KEY;
}

export async function searchVideos(query, maxResults = 3) {
  if (useMock()) return mockSearchVideos(query, maxResults);
  try {
    const { data } = await axios.get(`${BASE}/search`, {
      params: { part: 'snippet', q: query, type: 'video', maxResults, key: API_KEY },
    });
    return data.items || [];
  } catch (err) {
    console.warn('YouTube API error, using mock:', err.message);
    return mockSearchVideos(query, maxResults);
  }
}

export default { searchVideos };
