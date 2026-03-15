import React from 'react';
import ReactMarkdown from 'react-markdown';

export function ParagraphBlock({ block }) {
  const text = block?.text || '';
  return (
    <div className="prose prose-gray max-w-none">
      <ReactMarkdown>{text}</ReactMarkdown>
    </div>
  );
}
