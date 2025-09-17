import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import Button from './common/Button';

interface QuizProps {
  questions: QuizQuestion[];
  fieldId: string;
}

const Quiz: React.FC<QuizProps> = ({ questions, fieldId }) => {
  const storageKey = `quiz-${fieldId}`;
  const stored = typeof window !== 'undefined' ? localStorage.getItem(storageKey) : null;
  const initialIndex = stored ? JSON.parse(stored).index : 0;
  const initialScore = stored ? JSON.parse(stored).score : 0;

  const [index, setIndex] = useState(initialIndex);
  const [score, setScore] = useState(initialScore);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    localStorage.setItem(storageKey, JSON.stringify({ index, score }));
  }, [index, score, finished, storageKey]);

  const current = questions[index];
  const total = questions.length;

  const submit = () => {
    if (selected === null) return;
    if (selected === current.answerIndex) setScore((s: number) => s + 1);
    if (index + 1 < total) {
      setIndex((i: number) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      localStorage.setItem(storageKey, JSON.stringify({ index, score: score + (selected === current.answerIndex ? 1 : 0), finished: true }));
    }
  };

  if (finished) {
    return (
      <div className="space-y-2 text-sm" aria-live="polite">
        <p className="font-semibold">Quiz Complete!</p>
        <p>Your score: {score} / {total}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-sm" aria-label="Quiz" aria-describedby="quiz-progress">
      <p id="quiz-progress" className="text-xs text-gray-400">Question {index + 1} of {total}</p>
      <p className="font-medium">{current.question}</p>
      <ul className="space-y-2">
        {current.options.map((opt, i) => (
          <li key={opt}>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="quiz-option"
                value={i}
                checked={selected === i}
                onChange={() => setSelected(i)}
              />
              <span>{opt}</span>
            </label>
          </li>
        ))}
      </ul>
      <Button onClick={submit} disabled={selected === null}>
        {index + 1 === total ? 'Finish' : 'Next'}
      </Button>
    </div>
  );
};

export default Quiz;
