

import React, { useState } from 'react';
import { type Homework } from '../types';

interface HomeworkItemProps {
  item: Homework;
  isSubmitted: boolean;
  onSubmit: (answer: string) => void;
  onAskTutor: (question: string) => void;
}

const HomeworkItem: React.FC<HomeworkItemProps> = ({ item, isSubmitted, onSubmit, onAskTutor }) => {
    const [answer, setAnswer] = useState('');

    const handleAskFriend = () => {
        alert("A notification has been sent to your friends! They'll help you out soon.");
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!answer.trim()) return;
        onSubmit(answer);
    }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border dark:border-slate-700">
      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-1">{item.subject}</p>
      <p className="text-lg text-slate-800 dark:text-slate-100 mb-4">{item.question}</p>
      
      {isSubmitted ? (
        <div className="bg-green-100 dark:bg-green-900/50 border-l-4 border-green-500 text-green-700 dark:text-green-300 p-4 rounded-md">
            <p className="font-bold">Completed!</p>
            <p>You've submitted your answer for this assignment.</p>
        </div>
      ) : (
        <>
            <form onSubmit={handleSubmit} className="space-y-4 mb-4">
                <textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    className="w-full p-3 h-24 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:text-white"
                    required
                />
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-indigo-300 dark:disabled:bg-slate-600"
                    disabled={!answer.trim()}
                >
                    Submit Answer
                </button>
            </form>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                <button 
                onClick={handleAskFriend}
                className="w-full bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors"
                >
                Help from a Friend
                </button>
                <button
                onClick={() => onAskTutor(item.question)}
                className="w-full bg-emerald-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors"
                >
                Ask AI Tutor
                </button>
            </div>
        </>
      )}
    </div>
  );
};

export default HomeworkItem;