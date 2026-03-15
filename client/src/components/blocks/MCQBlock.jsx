import React from 'react';
import { QuizQuestion } from '../quiz/QuizQuestion';

export function MCQBlock({ block, onQuizComplete }) {
  const question = block?.question || 'Question';
  const options = block?.options || [];
  const answer = block?.answer ?? 0;
  const explanation = block?.explanation || '';

  return (
    <div className="rounded-xl border border-primary-200 bg-primary-50/30 p-4">
      <QuizQuestion
        question={question}
        options={options}
        correctIndex={answer}
        explanation={explanation}
        onComplete={onQuizComplete}
      />
    </div>
  );
}
