import React, { useState } from 'react';
import Scene from './components/Scene';
import GreetingCard from './components/GreetingCard';

const App: React.FC = () => {
  const [isCardOpen, setIsCardOpen] = useState(false);

  return (
    <div className="relative w-full h-screen bg-[#FDFBF7]">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 z-10 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="text-3xl md:text-5xl font-display text-emerald-900 tracking-wider">Seasons Greetings</h1>
          <p className="text-gold-700 font-serif italic text-sm md:text-base mt-1">Arix Signature Collection</p>
        </div>
      </div>

      {/* 3D Scene */}
      <div className="w-full h-full">
        <Scene onOpenCard={() => setIsCardOpen(true)} />
      </div>

      {/* Greeting Modal */}
      <GreetingCard isOpen={isCardOpen} onClose={() => setIsCardOpen(false)} />

      {/* Footer Hint */}
      {!isCardOpen && (
        <div className="absolute bottom-8 left-0 w-full text-center pointer-events-none animate-pulse">
          <p className="text-emerald-900/60 font-serif text-sm">
            Find the floating letter to unlock your message
          </p>
        </div>
      )}
    </div>
  );
};

export default App;