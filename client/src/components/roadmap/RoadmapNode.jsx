import React from 'react';
import { motion } from 'framer-motion';

export function RoadmapNode({ stage, index, isActive, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={() => onClick?.(stage, index)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={`
        rounded-xl border-2 px-4 py-3 text-left transition
        ${isActive ? 'border-primary-500 bg-primary-50 shadow-md' : 'border-gray-200 bg-white hover:border-primary-300'}
      `}
    >
      <span className="text-xs font-medium text-primary-600">Stage {index + 1}</span>
      <p className="font-semibold text-text-dark">{stage.title}</p>
      {stage.description && <p className="text-sm text-gray-600 mt-1 line-clamp-2">{stage.description}</p>}
    </motion.button>
  );
}
