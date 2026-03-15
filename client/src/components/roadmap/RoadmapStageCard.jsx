import React from 'react';
import { motion } from 'framer-motion';

export function RoadmapStageCard({ stage, index }) {
  const topics = stage.topics || [];
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-xl bg-white border border-gray-200 shadow-card p-5"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
          {index + 1}
        </span>
        <h3 className="font-semibold text-text-dark">{stage.title}</h3>
      </div>
      {stage.description && <p className="text-gray-600 text-sm mb-3">{stage.description}</p>}
      {topics.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <li key={t}>
              <span className="px-2 py-1 rounded-md bg-accent-100 text-accent-700 text-xs">{t}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}
