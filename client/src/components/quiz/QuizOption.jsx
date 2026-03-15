import React from 'react';
import { motion } from 'framer-motion';

export function QuizOption({ text, index, selected, correct, revealed, onSelect }) {
  let style = 'border-gray-200 hover:border-primary-300 hover:bg-primary-50/50';
  if (revealed) {
    if (correct) style = 'border-green-500 bg-green-50';
    else if (selected && !correct) style = 'border-red-400 bg-red-50';
  } else if (selected) style = 'border-primary-500 bg-primary-50';

  return (
    <motion.li whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
      <button
        type="button"
        onClick={onSelect}
        disabled={revealed}
        className={`w-full text-left px-4 py-3 rounded-xl border transition ${style}`}
      >
        <span className="mr-2 text-gray-500">{String.fromCharCode(65 + index)}.</span>
        {text}
      </button>
    </motion.li>
  );
}
