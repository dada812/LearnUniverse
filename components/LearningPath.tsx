import React, { useState, useEffect, useRef } from 'react';
import { type Topic } from '../types';
import Module from './Module';
import Icon from './Icon';

interface LearningPathProps {
  topic: Topic;
  onBack: () => void;
  completedModules: Set<string>;
  onModuleComplete: (moduleId: string) => void;
}

const LearningPath: React.FC<LearningPathProps> = ({ topic, onBack, completedModules, onModuleComplete }) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const pathRef = useRef<HTMLDivElement>(null);
  const activeNodeRef = useRef<HTMLButtonElement>(null);

  const activeModuleIndex = topic.modules.findIndex(m => !completedModules.has(m.id));
  const selectedModule = topic.modules.find(m => m.id === selectedModuleId);

  useEffect(() => {
    if (activeNodeRef.current && pathRef.current) {
        const path = pathRef.current;
        const node = activeNodeRef.current;
        const pathRect = path.getBoundingClientRect();
        const nodeRect = node.getBoundingClientRect();
        const scrollOffset = (nodeRect.left - pathRect.left) - (path.clientWidth / 2) + (node.clientWidth / 2);
        path.scrollTo({ left: path.scrollLeft + scrollOffset, behavior: 'smooth' });
    }
  }, [activeModuleIndex]);
  
  useEffect(() => {
    if (activeModuleIndex !== -1) {
      setSelectedModuleId(topic.modules[activeModuleIndex].id);
    } else if (topic.modules.length > 0) {
      setSelectedModuleId(topic.modules[0].id);
    }
  }, [topic.id, activeModuleIndex, topic.modules]);

  if (!topic) return null;

  return (
    <div className="animate-fade-in">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-semibold mb-6">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to Discover
      </button>

      <div className="text-center mb-12">
        <div className={`w-20 h-20 rounded-full ${topic.color} inline-flex items-center justify-center mb-4 shadow-lg`}>
            <Icon name={topic.icon} className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-4xl font-bold text-slate-800 dark:text-slate-100">{topic.title}</h2>
        <p className="text-lg text-slate-500 dark:text-slate-400 mt-2 max-w-2xl mx-auto">{topic.description}</p>
      </div>
      
      <div className="relative mb-8">
        <div ref={pathRef} className="flex items-center space-x-8 lg:space-x-12 overflow-x-auto pb-8 pt-4 -mx-4 px-4 snap-x snap-mandatory" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {topic.modules.map((module, index) => {
                const isCompleted = completedModules.has(module.id);
                const isActive = index === activeModuleIndex;
                const isLocked = index > activeModuleIndex && activeModuleIndex !== -1;
                const isSelected = selectedModuleId === module.id;

                return (
                <div key={module.id} className="relative flex-shrink-0 snap-center flex flex-col items-center group">
                    {index < topic.modules.length - 1 && (
                      <div className={`absolute top-1/2 left-full w-8 lg:w-12 h-1 ${isCompleted ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-700'}`} />
                    )}
                    <button
                    ref={isActive ? activeNodeRef : null}
                    onClick={() => !isLocked && setSelectedModuleId(module.id)}
                    disabled={isLocked}
                    className={`w-24 h-24 rounded-full flex flex-col items-center justify-center p-2 text-center transition-all duration-300 transform border-4 ${
                        isSelected
                        ? 'border-indigo-500 scale-110'
                        : isCompleted
                        ? 'border-green-500 bg-green-50'
                        : isLocked
                        ? 'border-slate-300 dark:border-slate-700 bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                    }`}
                    >
                    {isLocked ? <Icon name="lock" className="w-8 h-8 text-slate-400" /> :
                     isCompleted ? <Icon name="check" className="w-8 h-8 text-green-500" /> :
                     <div className={`w-4 h-4 rounded-full transition-colors ${isSelected ? 'bg-indigo-500' : 'bg-slate-400'}`} />}
                    </button>
                    <p className={`mt-3 text-xs w-28 text-center font-semibold transition-colors ${isSelected ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'}`}>
                      {module.title}
                    </p>
                </div>
                );
            })}
        </div>
      </div>
      
      {selectedModule && (
        <div className="mt-8">
            <Module 
            module={selectedModule} 
            isCompleted={completedModules.has(selectedModule.id)}
            onComplete={() => onModuleComplete(selectedModule.id)}
            />
        </div>
      )}
    </div>
  );
};

export default LearningPath;