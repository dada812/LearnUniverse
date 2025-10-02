import React from 'react';
import { type UserState, View } from '../types';
import { TOPICS } from '../constants';
import Icon from './Icon';

interface DashboardProps {
  userState: UserState;
  progress: Record<string, Set<string>>;
  onNavigate: (view: View) => void;
}

const StatCard: React.FC<{ title: string; value: string | number; icon: string; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg flex items-center space-x-4 border dark:border-slate-700">
    <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center`}>
      <Icon name={icon} className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ userState, progress, onNavigate }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard title="Experience Points" value={userState.xp} icon="star" color="bg-amber-500" />
        <StatCard title="Daily Streak" value={`${userState.streak} Days`} icon="footprint" color="bg-rose-500" />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Continue Learning</h2>
        <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg border dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-300">
            You're making great progress! Keep the momentum going by jumping back into your lessons.
          </p>
          <button
            onClick={() => onNavigate(View.Discover)}
            className="mt-4 bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Explore Topics
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;