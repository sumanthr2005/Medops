import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CourseCard } from '../components/CourseCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useCourses } from '../hooks/useCourses';

export function CoursesListPage() {
  const { courses, loading, error, fetchCourses } = useCourses();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6">
      <h1 className="text-2xl font-bold text-text-dark mb-4">My Courses</h1>
      {error && <ErrorMessage message={error} className="mb-4" />}
      {loading ? (
        <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      )}
      {!loading && courses.length === 0 && (
        <p className="text-gray-500">No courses yet. Generate one from the sidebar.</p>
      )}
    </motion.div>
  );
}
