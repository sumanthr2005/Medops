import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export function ModuleAccordion({ modules, courseId }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-2">
      {modules?.map((mod, idx) => {
        const isOpen = openIndex === idx;
        const lessons = mod.lessons || (Array.isArray(mod.lessons) ? mod.lessons : []);
        const lessonList = lessons.map((l) => (typeof l === 'object' ? l : { _id: l }));

        return (
          <motion.div
            key={mod.title || idx}
            layout
            className="rounded-xl bg-white border border-gray-200 shadow-card overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between px-4 py-3 text-left font-medium text-text-dark hover:bg-gray-50 transition"
            >
              <span>Module {idx + 1}: {mod.title}</span>
              <svg
                className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-gray-100"
                >
                  <ul className="py-2">
                    {lessonList.map((lesson, lidx) => (
                      <li key={lesson._id || lidx}>
                        <Link
                          to={`/courses/${courseId}/lessons/${lesson._id}`}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                        >
                          {lesson.title || `Lesson ${lidx + 1}`}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
