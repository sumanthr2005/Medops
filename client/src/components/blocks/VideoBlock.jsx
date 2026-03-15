import React, { useState, useEffect } from 'react';
import { youtubeApi } from '../../utils/api';

export function VideoBlock({ block }) {
  const query = block?.query || block?.text || 'tutorial';
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    youtubeApi
      .search(query, 2)
      .then((res) => {
        if (!cancelled) setVideos(res.data?.items || []);
      })
      .catch(() => { if (!cancelled) setVideos([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [query]);

  if (loading) return <div className="rounded-xl bg-gray-100 h-48 animate-pulse" />;
  if (!videos.length) return <p className="text-sm text-gray-500">No video suggestions for “{query}”.</p>;

  const first = videos[0];
  const id = first.id?.videoId || first.id;

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <p className="text-sm text-gray-600 px-3 py-2 bg-gray-50">Suggested: {query}</p>
      <div className="aspect-video">
        <iframe
          title="YouTube"
          src={`https://www.youtube.com/embed/${id}`}
          className="w-full h-full"
          allowFullScreen
        />
      </div>
    </div>
  );
}
