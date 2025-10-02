import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import Icon from './Icon';

interface AchievementsProps {
  unlockedAchievements: Set<string>;
}

const Achievements: React.FC<AchievementsProps> = ({ unlockedAchievements }) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6">Your Achievements</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map(ach => {
          const isUnlocked = unlockedAchievements.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`p-6 rounded-xl shadow-lg border transition-all duration-300 ${
                isUnlocked 
                ? 'bg-white dark:bg-slate-800 border-amber-500/50 dark:border-amber-400/50' 
                : 'bg-slate-100 dark:bg-slate-800/50 border-transparent'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${isUnlocked ? 'bg-amber-400' : 'bg-slate-300 dark:bg-slate-700'}`}>
                  <Icon name={ach.icon} className={`w-7 h-7 ${isUnlocked ? 'text-white' : 'text-slate-500'}`} />
                </div>
                <div>
                  <h3 className={`font-bold text-lg ${isUnlocked ? 'text-slate-800 dark:text-slate-100' : 'text-slate-500 dark:text-slate-400'}`}>
                    {ach.title}
                  </h3>
                  <p className={`text-sm ${isUnlocked ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400 dark:text-slate-500'}`}>
                    {ach.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Achievements;