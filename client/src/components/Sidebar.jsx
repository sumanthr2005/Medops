import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { to: '/', label: 'Home' },
  { to: '/generate', label: 'Generate Course' },
  { to: '/courses', label: 'My Courses' },
  { to: '/roadmap', label: 'Learning Roadmap' },
  { to: '/tutor', label: 'AI Tutor' },
];

export function Sidebar() {
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1">
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `px-4 py-2.5 rounded-xl text-left font-medium transition ${
              isActive ? 'bg-primary-100 text-primary-700' : 'text-text hover:bg-gray-200'
            }`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-md border border-gray-200"
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="fixed inset-0 z-40 lg:hidden bg-black/20"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
      <aside
        className={`
          fixed top-0 left-0 z-40 h-full w-60 bg-surface border-r border-gray-200 shadow-card
          transform transition-transform duration-200 ease-out
          lg:translate-x-0
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="pt-16 lg:pt-6 px-4 pb-6">
          <h2 className="text-lg font-bold text-primary-700 mb-4 px-2">TEXT-TO-LEARN</h2>
          {nav}
        </div>
      </aside>
    </>
  );
}
