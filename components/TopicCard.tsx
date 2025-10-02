import React from 'react';
import { type Topic } from '../types';
import Icon from './Icon';

interface TopicCardProps {
  topic: Topic;
  onSelect: () => void;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic, onSelect }) => {
  return (
    <button
      onClick={onSelect}
      className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl dark:shadow-2xl dark:hover:shadow-indigo-500/20 hover:-translate-y-1 transition-all duration-300 text-left w-full h-full flex flex-col"
    >
      <div className={`w-12 h-12 rounded-lg ${topic.color} flex items-center justify-center mb-4`}>
        <Icon name={topic.icon} className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{topic.title}</h3>
      <p className="text-slate-500 dark:text-slate-400 flex-grow">{topic.description}</p>
    </button>
  );
};

export default TopicCard;
