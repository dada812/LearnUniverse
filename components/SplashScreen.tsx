import React, { useEffect } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); // Display for 2.5 seconds

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [onFinish]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col justify-center items-center p-4 animate-fade-in">
      <h1 className="text-6xl md:text-8xl font-bold text-indigo-600 dark:text-indigo-400 animate-pulse">
        Learniverse
      </h1>
    </div>
  );
};

export default SplashScreen;
