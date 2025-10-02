import React from 'react';
import { View } from '../types';
import { AVATARS } from '../constants';

interface TopBarProps {
  currentView: View;
  onNavigate: (view: View) => void;
  avatarId: string;
}

const NavLink: React.FC<{
    view: View;
    currentView: View;
    onNavigate: (view: View) => void;
    label: string;
}> = ({ view, currentView, onNavigate, label }) => {
    let isActive = currentView === view;
    // Highlight 'Discover' when viewing a learning path as it's a sub-view
    if (currentView === View.LearningPath && view === View.Discover) {
        isActive = true;
    }

    return (
        <button
            onClick={() => onNavigate(view)}
            className={`px-3 py-2 rounded-md text-sm font-bold transition-colors ${
                isActive 
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300' 
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
        >
            {label}
        </button>
    );
}

const TopBar: React.FC<TopBarProps> = ({ currentView, onNavigate, avatarId }) => {
  const getTitle = () => {
    switch (currentView) {
      case View.Dashboard: return 'Dashboard';
      case View.Discover: return 'Discover';
      case View.LearningPath: return 'Learning Path';
      case View.Homework: return 'Homework';
      case View.Tutor: return 'AI Tutor';
      case View.Achievements: return 'Achievements';
      case View.Leaderboard: return 'Leaderboard';
      case View.Profile: return 'Profile';
      default: return 'Learniverse';
    }
  };

  const selectedAvatar = AVATARS.find(a => a.id === avatarId) || AVATARS[0];

  return (
    <header className="bg-white/70 dark:bg-slate-900/70 dark:border-b dark:border-slate-800 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
             <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                <span className="md:hidden">{getTitle()}</span>
                <span 
                  className="hidden md:inline text-indigo-600 dark:text-indigo-400 cursor-pointer" 
                  onClick={() => onNavigate(View.Dashboard)}
                >
                  Learniverse
                </span>
             </h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
              <NavLink view={View.Dashboard} currentView={currentView} onNavigate={onNavigate} label="Home" />
              <NavLink view={View.Discover} currentView={currentView} onNavigate={onNavigate} label="Discover" />
              <NavLink view={View.Homework} currentView={currentView} onNavigate={onNavigate} label="Homework" />
              <NavLink view={View.Leaderboard} currentView={currentView} onNavigate={onNavigate} label="Leaderboard" />
              <NavLink view={View.Tutor} currentView={currentView} onNavigate={onNavigate} label="Tutor" />
              <NavLink view={View.Achievements} currentView={currentView} onNavigate={onNavigate} label="Awards" />
          </nav>

          <div className="flex items-center">
            <button
              onClick={() => onNavigate(View.Profile)}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${selectedAvatar.color} ring-2 ring-offset-2 dark:ring-offset-slate-900 ring-transparent hover:ring-indigo-500 transition-all`}
              title="Profile"
            >
              {selectedAvatar.emoji}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;