import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PromptForm } from '../components/PromptForm';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useCourses } from '../hooks/useCourses';

export function GeneratePage() {
  const navigate = useNavigate();
  const { generateCourse, error, loading } = useCourses();
  const [localError, setLocalError] = useState(null);

  const handleGenerate = async (topic) => {
    setLocalError(null);
    try {
      const course = await generateCourse(topic);
      if (course?._id) navigate(`/courses/${course._id}`);
    } catch (e) {
      setLocalError(e?.message || 'Failed to generate course');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-text-dark mb-2">Generate a course</h1>
      <p className="text-gray-600 mb-6">Enter a topic to create a full course with modules, lessons, and quizzes.</p>
      <PromptForm onSubmit={handleGenerate} loading={loading} />
      {(error || localError) && <ErrorMessage message={error || localError} className="mt-4" />}
      {loading && <div className="flex justify-center py-8"><LoadingSpinner /></div>}
    </motion.div>
  );
}
