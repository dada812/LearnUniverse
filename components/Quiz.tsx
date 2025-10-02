import React, { useState } from 'react';
import { type Question } from '../types';

interface QuizProps {
  questions: Question[];
  onComplete: (passed: boolean) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | ''>('');
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const passingScore = Math.ceil(questions.length * 0.7);

  const handleAnswerSelect = (index: number) => {
    if (feedback) return;
    setSelectedAnswer(index);
    if (index === currentQuestion.correctAnswerIndex) {
      setFeedback('correct');
      setScore(score + 1);
    } else {
      setFeedback('incorrect');
    }
  };

  const handleNext = () => {
    setFeedback('');
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const getButtonClass = (index: number) => {
    if (!feedback) {
      return 'bg-white dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200';
    }
    if (index === currentQuestion.correctAnswerIndex) {
      return 'bg-green-100 dark:bg-green-900/50 border-green-500 text-green-700 dark:text-green-300 font-semibold';
    }
    if (index === selectedAnswer) {
      return 'bg-red-100 dark:bg-red-900/50 border-red-500 text-red-700 dark:text-red-300';
    }
    return 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400';
  };

  if (showResults) {
    const passed = score >= passingScore;
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md text-center">
        <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">Quiz Complete!</h2>
        <p className={`text-xl font-semibold mb-4 ${passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          You scored {score} out of {questions.length}
        </p>
        <button
          onClick={() => onComplete(passed)}
          className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {passed ? 'Continue Learning' : 'Try Again'}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
        Question {currentQuestionIndex + 1} of {questions.length}
      </p>
      <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">{currentQuestion.questionText}</h3>
      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(index)}
            disabled={!!feedback}
            className={`w-full text-left p-4 rounded-lg border-2 dark:border-slate-600 transition-all duration-200 ${getButtonClass(index)}`}
          >
            {option}
          </button>
        ))}
      </div>
      {feedback && (
        <div className="mt-6 text-center">
            <p className={`font-bold text-lg ${feedback === 'correct' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {feedback === 'correct' ? 'Correct!' : 'Not quite!'}
            </p>
          <button
            onClick={handleNext}
            className="mt-2 bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Show Results'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
