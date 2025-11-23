import React, { useState, useEffect } from 'react';
import RiverCanvas from './components/RiverCanvas';
import DetailModal from './components/DetailModal';
import { HistoricalEvent } from './types';

const App: React.FC = () => {
  const isBrowser = typeof window !== 'undefined'
  const [dimensions, setDimensions] = useState({ width: isBrowser ? window.innerWidth : 1024, height: isBrowser ? window.innerHeight : 768 });
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!isBrowser) return
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize()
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
      <div className="absolute top-0 left-0 w-full px-6 py-3 z-10 pointer-events-none bg-gradient-to-b from-stone-50 via-stone-50/60 to-transparent">
        <div className="flex items-baseline gap-3">
          <h1 className="text-5xl md:text-6xl font-title text-stone-800 drop-shadow-sm tracking-wider">
            <span className="text-amber-700">历史</span>长河
          </h1>
          <p className="text-stone-600 font-serif italic text-xs md:text-sm">
            中华文明五千年，岁月如歌，逝者如斯夫。
          </p>
        </div>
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