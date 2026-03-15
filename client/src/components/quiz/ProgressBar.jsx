import React from 'react';
import { motion } from 'framer-motion';

export function ProgressBar({ completed = 0, total = 1, label }) {
  const pct = total ? Math.round((completed / total) * 100) : 0;
  return (
    <div className="w-full">
      {label && <p className="text-sm text-gray-600 mb-1">{label}</p>}
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
          className="h-full bg-primary-500 rounded-full"
        />
      </div>
      <p className="text-xs text-gray-500 mt-1">{completed} / {total} completed ({pct}%)</p>
    </div>
  );
}
