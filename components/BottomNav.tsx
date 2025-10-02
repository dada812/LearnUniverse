import React from 'react';
import { View } from '../types';
import Icon from './Icon';

interface BottomNavProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const NavItem: React.FC<{
  view: View;
  currentView: View;
  onNavigate: (view: View) => void;
  icon: string;
  label: string;
}> = ({ view, currentView, onNavigate, icon, label }) => {
  const isActive = currentView === view;
  return (
    <button
      onClick={() => onNavigate(view)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
        isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400'
      }`}
    >
      <Icon name={icon} className="w-6 h-6 mb-1" />
      <span className="text-xs font-bold">{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800 z-10 md:hidden">
      <div className="container mx-auto h-full">
        <div className="flex justify-around items-center h-full">
          <NavItem view={View.Dashboard} currentView={currentView} onNavigate={onNavigate} icon="dashboard" label="Home" />
          <NavItem view={View.Discover} currentView={currentView} onNavigate={onNavigate} icon="discover" label="Discover" />
          <NavItem view={View.Leaderboard} currentView={currentView} onNavigate={onNavigate} icon="leaderboard" label="Ranks" />
          <NavItem view={View.Tutor} currentView={currentView} onNavigate={onNavigate} icon="tutor" label="Tutor" />
          <NavItem view={View.Achievements} currentView={currentView} onNavigate={onNavigate} icon="trophy" label="Awards" />
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;