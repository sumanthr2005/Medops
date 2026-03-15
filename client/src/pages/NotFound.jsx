import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6"
    >
      <h1 className="text-4xl font-bold text-text-dark">404</h1>
      <p className="text-gray-600 mt-2">Page not found.</p>
      <Link
        to="/"
        className="mt-6 px-6 py-3 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700"
      >
        Go home
      </Link>
    </motion.div>
  );
}
