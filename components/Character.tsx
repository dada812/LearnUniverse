import React from 'react';

const Character: React.FC = () => {
  return (
    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-10">
      <div className="w-16 h-24 relative">
        {/* Head */}
        <div className="w-12 h-12 bg-amber-200 rounded-full absolute top-0 left-2"></div>
        {/* Hair */}
        <div className="w-14 h-10 bg-stone-700 rounded-t-full absolute -top-1 left-1"></div>
        {/* Eyes */}
        <div className="w-2 h-2 bg-black rounded-full absolute top-5 left-5"></div>
        <div className="w-2 h-2 bg-black rounded-full absolute top-5 right-5"></div>
        {/* Body */}
        <div className="w-10 h-14 bg-indigo-500 rounded-t-lg absolute bottom-0 left-3"></div>
        {/* Arms */}
        <div className="w-3 h-10 bg-indigo-400 absolute top-12 left-0 rounded-l-full"></div>
        <div className="w-3 h-10 bg-indigo-400 absolute top-12 right-0 rounded-r-full"></div>
      </div>
    </div>
  );
};

export default Character;
