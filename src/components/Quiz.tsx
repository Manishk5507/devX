import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
      <motion.div className="space-y-2 text-sm" aria-live="polite" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
        <p className="font-semibold">Quiz Complete!</p>
        <p>Your score: {score} / {total}</p>
      </motion.div>
    );
  }
  return (
    <div className="space-y-4 text-sm" aria-label="Quiz" aria-describedby="quiz-progress">
      <div className="space-y-2">
        <div className="h-1.5 bg-gray-800 rounded overflow-hidden" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={index + 1}>
          <motion.div className="h-full bg-brand-600" initial={false} animate={{ width: `${((index + 1) / total) * 100}%` }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} />
        </div>
        <p id="quiz-progress" className="text-xs text-gray-400">Question {index + 1} of {total}</p>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={current.question} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          <p className="font-medium mb-2">{current.question}</p>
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
        </motion.div>
      </AnimatePresence>
      <Button onClick={submit} disabled={selected === null}>
        {index + 1 === total ? 'Finish' : 'Next'}
      </Button>
    </div>
  );
};

export default Quiz;
