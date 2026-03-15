import React, { useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-jsx';

export function CodeBlock({ block }) {
  const code = block?.text || '';
  const lang = block?.language || 'javascript';

  useEffect(() => {
    Prism.highlightAll();
  }, [code, lang]);

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <pre className="!m-0 !rounded-none">
        <code className={`language-${lang}`}>{code}</code>
      </pre>
    </div>
  );
}
