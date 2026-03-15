import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function CourseCard({ course }) {
  const moduleCount = course.modules?.length ?? 0;
  const id = course._id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
      className="rounded-xl bg-white border border-gray-200 shadow-card hover:shadow-card-hover transition-shadow"
    >
      <Link to={`/courses/${id}`} className="block p-5 text-left">
        <h3 className="font-semibold text-text-dark text-lg mb-2 line-clamp-2">{course.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{course.description || 'No description.'}</p>
        <div className="flex flex-wrap gap-2">
          {(course.tags || []).slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-md bg-primary-100 text-primary-700 text-xs">
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-gray-500">{moduleCount} module(s)</p>
      </Link>
    </motion.div>
  );
}
