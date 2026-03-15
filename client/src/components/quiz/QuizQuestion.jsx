import React, { useState } from 'react';
import { QuizOption } from './QuizOption';
import { QuizResultPanel } from './QuizResultPanel';

export function QuizQuestion({ question, options, correctIndex, explanation, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const correct = selected === correctIndex;

  const handleSelect = (index) => {
    if (revealed) return;
    setSelected(index);
    setRevealed(true);
    onComplete?.({ selected: index, correctIndex, correct: index === correctIndex, total: 1, correctCount: index === correctIndex ? 1 : 0 });
  };

  return (
    <div>
      <p className="font-medium text-text-dark mb-3">{question}</p>
      <ul className="space-y-2">
        {options.map((opt, i) => (
          <QuizOption
            key={i}
            text={opt}
            index={i}
            selected={selected === i}
            correct={correctIndex === i}
            revealed={revealed}
            onSelect={() => handleSelect(i)}
          />
        ))}
      </ul>
      {revealed && <QuizResultPanel correct={correct} explanation={explanation} />}
    </div>
  );
}
