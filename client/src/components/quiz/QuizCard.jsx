import React from 'react';
import { motion } from 'framer-motion';

export function QuizCard({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl bg-white border border-gray-200 shadow-card p-5"
    >
      {title && <h3 className="font-semibold text-text-dark mb-4">{title}</h3>}
      {children}
    </motion.div>
  );
}
