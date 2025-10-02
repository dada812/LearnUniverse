import React, { useState, useEffect } from 'react';
import { type ModuleData } from '../types';
import Quiz from './Quiz';
import Icon from './Icon';

interface ModuleProps {
  module: ModuleData;
  isCompleted: boolean;
  onComplete: () => void;
}

const Module: React.FC<ModuleProps> = ({ module, isCompleted, onComplete }) => {
  const [showQuiz, setShowQuiz] = useState(false);
  
  // Reset quiz view when module changes
  useEffect(() => {
    setShowQuiz(false);
  }, [module.id]);


  const handleQuizComplete = (passed: boolean) => {
    if (passed) {
      onComplete();
      setShowQuiz(false);
    } else {
      // Allow retry by just hiding the quiz
      setShowQuiz(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg transition-all duration-300 p-6 border dark:border-slate-700">
      <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">{module.title}</h3>
      
      {isCompleted && !showQuiz && (
         <div className="bg-green-100 dark:bg-green-900/50 border-l-4 border-green-500 text-green-700 dark:text-green-300 p-4 mb-6 rounded-md" role="alert">
           <p className="font-bold">Completed!</p>
           <p>You've successfully passed the quiz for this module.</p>
         </div>
      )}

      {!showQuiz ? (
        <>
          <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed mb-6">{module.content}</p>
          {!isCompleted && (
             <button
                onClick={() => setShowQuiz(true)}
                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Start Quiz
              </button>
          )}
        </>
      ) : (
        <Quiz questions={module.quiz} onComplete={handleQuizComplete} />
      )}
    </div>
  );
};

export default Module;
