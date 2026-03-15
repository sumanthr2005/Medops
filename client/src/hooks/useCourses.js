import { useState, useCallback } from 'react';
import { coursesApi } from '../utils/api';

export function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await coursesApi.list();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const generateCourse = useCallback(async (topic) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await coursesApi.generate(topic);
      setCourses((prev) => [data, ...prev]);
      return data;
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCourse = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await coursesApi.get(id);
      return data;
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { courses, loading, error, fetchCourses, generateCourse, getCourse };
}
