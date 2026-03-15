/**
 * Mock YouTube search for demo mode when YOUTUBE_API_KEY is missing.
 */
export async function mockSearchVideos(query, maxResults = 3) {
  const q = encodeURIComponent(query);
  return [
    { id: { videoId: 'dQw4w9WgXcQ' }, snippet: { title: `${query} - Tutorial`, channelTitle: 'Demo Channel' } },
    { id: { videoId: 'jNQXAC9IVRw' }, snippet: { title: `Learn ${query}`, channelTitle: 'Learning Channel' } },
    { id: { videoId: 'kJQP7kiw5Fk' }, snippet: { title: `${query} Explained`, channelTitle: 'Education' } },
  ].slice(0, maxResults);
}

export default { mockSearchVideos };
