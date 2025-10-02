import React from 'react';
import { type Achievement } from '../types';
import Icon from './Icon';

interface ToastProps {
  achievement: Achievement;
}

const Toast: React.FC<ToastProps> = ({ achievement }) => {
  return (
    <div className="fixed bottom-20 md:bottom-5 right-5 z-50 animate-toast-in-out">
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-2xl border dark:border-slate-700 flex items-center space-x-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-amber-400">
            <Icon name="trophy" className="w-7 h-7 text-white" />
        </div>
        <div>
            <p className="font-bold text-sm text-slate-500 dark:text-slate-400">Achievement Unlocked!</p>
            <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">
                {achievement.title}
            </h3>
        </div>
      </div>
       <style>{`
        @keyframes toast-in-out {
            0% { transform: translateX(120%); opacity: 0; }
            20% { transform: translateX(0); opacity: 1; }
            80% { transform: translateX(0); opacity: 1; }
            100% { transform: translateX(120%); opacity: 0; }
        }
        .animate-toast-in-out {
            animation: toast-in-out 5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Toast;
