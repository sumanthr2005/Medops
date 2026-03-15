import { useState, useCallback } from 'react';
import { roadmapApi } from '../utils/api';

export function useRoadmap() {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateRoadmap = useCallback(async (goal) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await roadmapApi.generate(goal);
      setRoadmap(data);
      return data;
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRoadmap = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await roadmapApi.get(id);
      setRoadmap(data);
      return data;
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setRoadmap(null);
    setError(null);
  }, []);

  return { roadmap, loading, error, generateRoadmap, fetchRoadmap, clear };
}
