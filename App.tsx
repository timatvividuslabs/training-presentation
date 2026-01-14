
import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES, THEME } from './constants';
import { SlideData } from './types';
import { VisualBeats } from './components/VisualBeats';
import { 
  ChevronRight, 
  ChevronLeft, 
  Mic, 
  Layout, 
  Navigation,
  Eye,
  EyeOff
} from 'lucide-react';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [presenterMode, setPresenterMode] = useState(false);
  const [showProgress, setShowProgress] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentSlide: SlideData = SLIDES[currentSlideIndex];

  // The elegant transition wrapper
  const triggerTransition = useCallback((targetIndex: number) => {
    if (isTransitioning || targetIndex === currentSlideIndex) return;
    
    setIsTransitioning(true);

    // Wait for fade out animation to finish (roughly 350ms)
    setTimeout(() => {
      setCurrentSlideIndex(targetIndex);
      setIsTransitioning(false);
    }, 350);
  }, [currentSlideIndex, isTransitioning]);

  const nextSlide = useCallback(() => {
    const nextIdx = Math.min(currentSlideIndex + 1, SLIDES.length - 1);
    triggerTransition(nextIdx);
  }, [currentSlideIndex, triggerTransition]);

  const prevSlide = useCallback(() => {
    const prevIdx = Math.max(currentSlideIndex - 1, 0);
    triggerTransition(prevIdx);
  }, [currentSlideIndex, triggerTransition]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') {
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        prevSlide();
      } else if (e.key === 'p') {
        setPresenterMode(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className={`w-screen h-screen flex transition-all duration-700 bg-[#1e3a8a] overflow-hidden`}>
      {/* Main Slide Viewer */}
      <div 
        className={`relative flex-grow h-full flex items-center justify-center p-20 transition-all duration-500 ${presenterMode ? 'w-2/3' : 'w-full'}`}
      >
        {/* Invisible Click Zones for Navigation */}
        <div 
          onClick={prevSlide}
          className={`absolute left-0 top-0 bottom-0 w-[15%] z-40 cursor-[w-resize] group flex items-center justify-start pl-8 transition-all hover:bg-white/[0.02] ${currentSlideIndex === 0 ? 'hidden' : ''}`}
        >
          <div className="opacity-0 group-hover:opacity-20 transition-all duration-500 bg-white/10 p-4 rounded-full scale-75 group-hover:scale-100">
            <ChevronLeft size={48} strokeWidth={1} />
          </div>
        </div>

        <div 
          onClick={nextSlide}
          className={`absolute right-0 top-0 bottom-0 w-[15%] z-40 cursor-[e-resize] group flex items-center justify-end pr-8 transition-all hover:bg-white/[0.02] ${currentSlideIndex === SLIDES.length - 1 ? 'hidden' : ''}`}
        >
          <div className="opacity-0 group-hover:opacity-20 transition-all duration-500 bg-white/10 p-4 rounded-full scale-75 group-hover:scale-100">
            <ChevronRight size={48} strokeWidth={1} />
          </div>
        </div>

        {/* Slide Content Container */}
        <div 
          key={currentSlide.id} 
          className={`w-full h-full flex items-center justify-center z-0 ${isTransitioning ? 'animate-slide-out' : 'animate-slide-in'}`}
        >
          <VisualBeats slide={currentSlide} />
        </div>

        {/* HUD Elements - Changed to absolute to stay inside viewer bounds */}
        {showProgress && !presenterMode && (
           <div className="absolute top-10 right-10 flex gap-4 items-center z-50">
             <div className="px-4 py-2 font-mono text-sm tracking-widest bg-black/20 backdrop-blur-md rounded-lg border border-white/10 opacity-70">
                {currentSlideIndex + 1} / {SLIDES.length}
             </div>
             <button 
                onClick={() => setPresenterMode(!presenterMode)}
                className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/15 transition-all text-white/80"
                title="Open Presenter Mode (P)"
             >
               <Eye size={18} />
             </button>
           </div>
        )}

        {/* Progress Bar */}
        <div className="fixed bottom-0 left-0 right-0 h-[2px] bg-white/5 z-50">
          <div 
            className="h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,186,4,0.5)]"
            style={{ 
              width: `${((currentSlideIndex + 1) / SLIDES.length) * 100}%`,
              backgroundColor: THEME.highlight2
            }}
          />
        </div>
      </div>

      {/* Presenter Panel */}
      {presenterMode && (
        <div className="w-1/3 h-full bg-[#121212] border-l border-white/10 flex flex-col overflow-hidden animate-in slide-in-from-right duration-500 z-50 shadow-2xl">
          {/* Presenter Header/Controls */}
          <div className="p-8 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
            <div className="flex items-center gap-4 text-highlight2" style={{ color: THEME.highlight2 }}>
              <Mic size={24} />
              <span className="text-sm font-black uppercase tracking-[0.2em]">Presenter Mode</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="px-3 py-1.5 font-mono text-sm tracking-tighter bg-white/5 rounded-lg border border-white/10 text-white/60">
                SLIDE {currentSlideIndex + 1} / {SLIDES.length}
              </div>
              <button 
                onClick={() => setPresenterMode(false)}
                className="p-3 bg-highlight1/10 border border-highlight1/20 rounded-xl hover:bg-highlight1/20 transition-all text-highlight1"
                title="Close Presenter Mode (P)"
                style={{ color: THEME.highlight1 }}
              >
                <EyeOff size={18} />
              </button>
            </div>
          </div>

          <div className="flex-grow overflow-y-auto no-scrollbar p-12 flex flex-col gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
                <Navigation size={12} /> Speaker Intent
              </div>
              <p className="text-xl font-medium text-white leading-relaxed italic border-l-4 border-highlight1 pl-6 py-2" style={{ borderLeftColor: THEME.highlight1 }}>
                {currentSlide.speakerIntent}
              </p>
            </div>

            <div className="space-y-4 flex-grow">
              <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">
                <Layout size={12} /> Script
              </div>
              <div className="text-2xl font-light text-white/90 leading-[1.7] bg-white/[0.03] p-10 rounded-[2rem] border border-white/5 whitespace-pre-wrap shadow-inner">
                {currentSlide.script}
              </div>
            </div>

            {/* Next Slide Hint */}
            {currentSlideIndex < SLIDES.length - 1 && (
              <div className="pt-8 border-t border-white/5 opacity-40">
                <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest block mb-4">Up Next</span>
                <div className="text-lg font-bold truncate block text-white/80">{SLIDES[currentSlideIndex + 1].title}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
