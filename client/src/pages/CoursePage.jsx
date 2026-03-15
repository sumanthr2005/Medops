import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ModuleAccordion } from '../components/ModuleAccordion';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useCourses } from '../hooks/useCourses';

export function CoursePage() {
  const { id } = useParams();
  const { getCourse, loading, error } = useCourses();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    if (!id) return;
    getCourse(id).then(setCourse).catch(() => {});
  }, [id, getCourse]);

  if (loading && !course) return <div className="p-8 flex justify-center"><LoadingSpinner size="lg" /></div>;
  if (error && !course) return <div className="p-8"><ErrorMessage message={error} /></div>;
  if (!course) return <div className="p-8">Course not found.</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6"
    >
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-text-dark">{course.title}</h1>
        <p className="text-gray-600 mt-1">{course.description}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {(course.tags || []).map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-md bg-primary-100 text-primary-700 text-sm">{tag}</span>
          ))}
        </div>
      </header>
      <ModuleAccordion modules={course.modules} courseId={course._id} />
    </motion.div>
  );
}
