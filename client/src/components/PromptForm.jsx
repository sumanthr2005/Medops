import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function PromptForm({ onSubmit, loading, placeholder = 'e.g. Introduction to Machine Learning' }) {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (topic.trim()) onSubmit(topic.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex gap-2 flex-col sm:flex-row">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-300 bg-white text-text shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
          disabled={loading}
        />
        <motion.button
          type="submit"
          disabled={loading || !topic.trim()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-3 rounded-xl bg-primary-600 text-white font-medium shadow-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {loading ? 'Generating…' : 'Generate'}
        </motion.button>
      </div>
    </form>
  );
}
