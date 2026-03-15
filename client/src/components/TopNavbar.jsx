import React from 'react';
import { Link } from 'react-router-dom';

export function TopNavbar() {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between h-14 px-4 lg:pl-64">
        <Link to="/" className="text-lg font-semibold text-primary-600 hover:text-primary-700">
          TEXT-TO-LEARN
        </Link>
        <span className="text-sm text-gray-500">AI Course Generator</span>
      </div>
    </header>
  );
}
