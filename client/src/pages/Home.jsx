import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PromptForm } from '../components/PromptForm';
import { CourseCard } from '../components/CourseCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useCourses } from '../hooks/useCourses';

export function Home() {
  const { courses, loading, error, fetchCourses, generateCourse } = useCourses();
  const [genLoading, setGenLoading] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleGenerate = async (topic) => {
    setGenLoading(true);
    try {
      await generateCourse(topic);
    } finally {
      setGenLoading(false);
    }
  };

  return (
    <div className="p-6">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">Generate a course instantly</h1>
        <p className="text-gray-600 mb-6">Enter a topic and get a full course with lessons, quizzes, and videos.</p>
        <PromptForm onSubmit={handleGenerate} loading={genLoading} placeholder="e.g. Introduction to Machine Learning" />
      </motion.section>

      {(error || (genLoading && !courses.length)) && (
        <div className="max-w-2xl mx-auto mb-6">
          <ErrorMessage message={error} />
          {genLoading && <div className="flex justify-center py-8"><LoadingSpinner size="lg" /></div>}
        </div>
      )}

      <section>
        <h2 className="text-xl font-semibold text-text-dark mb-4">Courses</h2>
        {loading && !courses.length ? (
          <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </motion.div>
        )}
        {!loading && courses.length === 0 && !genLoading && (
          <p className="text-gray-500 text-center py-8">No courses yet. Generate one above.</p>
        )}
      </section>
    </div>
  );
}
