import React from 'react';
import { motion } from 'framer-motion';

export function QuizResultPanel({ correct, explanation }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`mt-4 p-4 rounded-xl ${correct ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}
    >
      <p className={`font-medium ${correct ? 'text-green-800' : 'text-amber-800'}`}>
        {correct ? 'Correct!' : 'Not quite.'}
      </p>
      {explanation && <p className="text-sm text-gray-700 mt-2">{explanation}</p>}
    </motion.div>
  );
}
