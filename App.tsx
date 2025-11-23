import React, { useState, useEffect } from 'react';
import RiverCanvas from './components/RiverCanvas';
import DetailModal from './components/DetailModal';
import { HistoricalEvent } from './types';

const App: React.FC = () => {
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleEventSelect = (event: HistoricalEvent | null, year: number) => {
    setSelectedEvent(event);
    setSelectedYear(year);
    setModalOpen(true);
  };

  return (
    <div className="relative w-screen h-screen bg-stone-50 text-stone-900 overflow-hidden">
      
      {/* UI Header / Title */}
      <div className="absolute top-0 left-0 w-full p-6 z-10 pointer-events-none bg-gradient-to-b from-stone-50 via-stone-50/80 to-transparent">
        <h1 className="text-4xl md:text-5xl font-title text-stone-800 drop-shadow-sm tracking-wider">
          <span className="text-amber-700">历史</span>长河
        </h1>
        <p className="text-stone-600 mt-2 font-serif italic text-sm md:text-base max-w-xl">
          中华文明五千年，岁月如歌，逝者如斯夫。
        </p>
      </div>

      <RiverCanvas 
        width={dimensions.width} 
        height={dimensions.height} 
        onEventSelect={handleEventSelect}
      />


      {/* Detail Modal */}
      {modalOpen && selectedYear !== null && (
        <DetailModal 
          year={selectedYear} 
          event={selectedEvent} 
          onClose={() => setModalOpen(false)} 
        />
      )}

      
    </div>
  );
};

export default App;