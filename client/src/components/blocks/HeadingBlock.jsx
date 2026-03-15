import React from 'react';

export function HeadingBlock({ block }) {
  const text = block?.text || '';
  return <h2 className="text-xl font-semibold text-text-dark mt-6 mb-2">{text}</h2>;
}
