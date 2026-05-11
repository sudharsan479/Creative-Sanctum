import React, { useState, useEffect } from 'react';
import './_group.css';

const ISSUES = [
  {
    id: 1,
    reel: "ORIGINS",
    title: "WHO IS THIS DESIGNER?",
    content: (
      <div className="space-y-6">
        <div className="border-b-2 border-[#39FF14] pb-4 mb-6 text-center">
          <h1 className="text-4xl font-bold tracking-widest uppercase mb-2">The Daily Bugle</h1>
          <p className="text-xs uppercase tracking-widest">Vol 1. No. 001 • Authorized Personnel Only • Confidential</p>
        </div>
        
        <h2 className="text-2xl font-bold border-l-4 border-[#39FF14] pl-4 mb-4">SUBJECT IDENTIFIED: SUDHARSAN</h2>
        
        <div className="grid grid-cols-2 gap-8 text-sm leading-relaxed">
          <div>
            <p className="mb-4">
              <span className="font-bold text-lg float-left mr-2 mt-1">L</span>atest reports indicate a new creative force emerging in the design sector. Subject, known to associates as "Sudharsan", has been observed manipulating pixels and vectors with extraordinary precision.
            </p>
            <p>
              Sources confirm the subject specializes in crafting digital experiences that blur the line between utility and art. Surveillance footage reveals hours spent obsessing over typography, spacing, and interaction paradigms.
            </p>
          </div>
          <div>
            <div className="border border-[#39FF14] p-4 mb-4">
              <h3 className="font-bold uppercase mb-2 border-b border-[#39FF14] pb-2">Classified Stats</h3>
              <ul className="space-y-2">
                <li><span className="opacity-70">ROLE:</span> Graphic / UI Designer</li>
                <li><span className="opacity-70">LOCATION:</span> Unknown (The Sanctum)</li>
                <li><span className="opacity-70">STATUS:</span> Highly Active</li>
                <li><span className="opacity-70">THREAT LEVEL:</span> Creative Genius</li>
              </ul>
            </div>
            <p className="italic opacity-80 text-xs">
              "We've never seen anyone align elements quite like this before. It's almost... supernatural." — Anonymous Source
            </p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 2,
    reel: "ACTIVITIES",
    title: "SUBJECT OBSERVED IN MULTIPLE LOCATIONS",
    content: (
      <div className="space-y-6">
        <div className="border-b-2 border-[#39FF14] pb-2 mb-6 flex justify-between items-end">
          <h2 className="text-2xl font-bold">RECREATIONAL PROFILING</h2>
          <span className="text-xs">DOC-REF: HBY-8842</span>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="border border-[#39FF14] p-4 relative">
            <div className="absolute top-0 right-0 bg-[#39FF14] text-[#071207] px-2 text-xs font-bold">EVIDENCE A</div>
            <h3 className="font-bold text-xl mb-2 uppercase">Photography</h3>
            <p className="text-sm opacity-80 mb-2">Subject frequently seen capturing light and shadow. Equipment specs unknown, but results indicate high-level composition skills.</p>
            <div className="h-24 border border-dashed border-[#39FF14] opacity-50 flex items-center justify-center text-xs">
              [IMAGE REDACTED]
            </div>
          </div>
          
          <div className="border border-[#39FF14] p-4 relative">
            <div className="absolute top-0 right-0 bg-[#39FF14] text-[#071207] px-2 text-xs font-bold">EVIDENCE B</div>
            <h3 className="font-bold text-xl mb-2 uppercase">Gaming</h3>
            <p className="text-sm opacity-80 mb-2">Extended periods of digital simulation observed. Strategic thinking and reflex testing appear to be the primary objectives.</p>
            <div className="h-24 border border-dashed border-[#39FF14] opacity-50 flex items-center justify-center text-xs">
              [TELEMETRY DATA UNAVAILABLE]
            </div>
          </div>
          
          <div className="border border-[#39FF14] p-4 relative">
            <div className="absolute top-0 right-0 bg-[#39FF14] text-[#071207] px-2 text-xs font-bold">EVIDENCE C</div>
            <h3 className="font-bold text-xl mb-2 uppercase">Travelling</h3>
            <p className="text-sm opacity-80 mb-2">Subject regularly changes coordinates. Motive appears to be gathering visual inspiration from diverse environments.</p>
            <div className="w-full bg-[#39FF14] h-1 mt-4 opacity-30"></div>
          </div>
          
          <div className="border border-[#39FF14] p-4 relative">
            <div className="absolute top-0 right-0 bg-[#39FF14] text-[#071207] px-2 text-xs font-bold">EVIDENCE D</div>
            <h3 className="font-bold text-xl mb-2 uppercase">Sketching</h3>
            <p className="text-sm opacity-80 mb-2">Analog ideation process documented. Translates mental concepts to physical medium before digital execution.</p>
            <div className="w-full bg-[#39FF14] h-1 mt-4 opacity-30"></div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 3,
    reel: "MEDIA DOSSIER",
    title: "ENTERTAINMENT HABITS CATALOGUED",
    content: (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold uppercase tracking-wider text-center border-y-2 border-[#39FF14] py-2 mb-8">Cultural Intake Log</h2>
        
        <div className="space-y-4 max-w-2xl mx-auto">
          {[
            { id: "M-01", title: "SPIDER-MAN", type: "Film/Comics", note: "Hero complex noted. Affinity for agility and responsibility." },
            { id: "M-02", title: "IRON MAN", type: "Film", note: "Interest in advanced tech UI and engineering aesthetics." },
            { id: "M-03", title: "NARUTO", type: "Anime", note: "Extended narrative consumption. Focus on perseverance themes." },
            { id: "M-04", title: "ONE PIECE", type: "Anime", note: "Extreme long-term commitment. World-building appreciation." },
            { id: "M-05", title: "GAME OF THRONES", type: "Series", note: "Political strategy and complex narrative mapping." },
            { id: "M-06", title: "GOD OF WAR", type: "Interactive", note: "Mythological interest. Combat strategy profiling." }
          ].map((item) => (
            <div key={item.id} className="flex border-b border-[#39FF14] border-opacity-30 pb-2">
              <div className="w-16 font-bold opacity-70">{item.id}</div>
              <div className="w-48 font-bold">{item.title}</div>
              <div className="w-32 opacity-80 text-sm">[{item.type}]</div>
              <div className="flex-1 text-sm italic opacity-90">{item.note}</div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center text-xs opacity-50 uppercase tracking-widest">
          End of Dossier • Awaiting Further Data
        </div>
      </div>
    )
  },
  {
    id: 4,
    reel: "SIMULATION ACCESS",
    title: "CLASSIFIED SUB-ROUTINE DETECTED",
    content: (
      <div className="h-full flex flex-col items-center justify-center space-y-8 relative">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-dashed border-[#39FF14] opacity-20 pointer-events-none"></div>
        
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold uppercase tracking-widest text-red-500 animate-pulse" style={{ textShadow: '0 0 10px rgba(239, 68, 68, 0.8)'}}>WARNING</h2>
          <p className="text-xl uppercase tracking-wider">RESTRICTED SIMULATION FILE ACCESSED</p>
          <div className="font-mono text-sm opacity-70">
            DECRYPTING... [||||||||||||||||||||] 100%
          </div>
        </div>
        
        <div className="border-2 border-[#39FF14] p-8 max-w-md w-full bg-[#071207] relative z-10">
          <div className="text-center mb-6">
            <p className="text-xs uppercase opacity-70 mb-1">Access Code:</p>
            <h3 className="text-3xl font-bold tracking-widest">RIFT RUNNER</h3>
          </div>
          
          <div className="space-y-4 text-sm mb-8 opacity-80">
            <p>&gt; Executable found in Sector 7G</p>
            <p>&gt; Neural interface ready</p>
            <p>&gt; Awaiting user initialization</p>
          </div>
          
          <button className="w-full py-4 border-2 border-[#39FF14] font-bold text-xl uppercase tracking-widest hover:bg-[#39FF14] hover:text-[#071207] transition-colors phosphor-glow">
            Initialize
          </button>
        </div>
      </div>
    )
  }
];

export function Microfiche() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [displayIndex, setDisplayIndex] = useState(0);

  const handlePrev = () => {
    if (currentIndex > 0 && !isFading) {
      triggerTransition(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < ISSUES.length - 1 && !isFading) {
      triggerTransition(currentIndex + 1);
    }
  };

  const triggerTransition = (newIndex: number) => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setDisplayIndex(newIndex);
      setTimeout(() => {
        setIsFading(false);
      }, 50);
    }, 300);
  };

  const currentIssue = ISSUES[displayIndex];

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-8 microfiche-container">
      {/* Outer Machine Housing */}
      <div className="w-full max-w-6xl bg-[#2a3020] rounded-xl shadow-2xl overflow-hidden border-8 border-[#1e2215] flex flex-col relative" style={{ height: '80vh' }}>
        
        {/* Top Label Plate */}
        <div className="bg-[#1e2215] py-3 px-6 flex justify-between items-center border-b-4 border-[#15180f]">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-900 shadow-inner"></div>
            <div className="w-3 h-3 rounded-full bg-red-900 shadow-inner"></div>
          </div>
          <div className="text-[#a0a590] font-mono text-sm tracking-widest font-bold bg-[#15180f] px-4 py-1 rounded shadow-inner border border-[#3a422d]">
            DAILY BUGLE ARCHIVE TERMINAL — MODEL DB-1962 — AUTHORIZED USE ONLY
          </div>
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-900 shadow-inner"></div>
            <div className="w-3 h-3 rounded-full bg-red-900 shadow-inner"></div>
          </div>
        </div>

        {/* Main Viewing Area */}
        <div className="flex-1 p-8 bg-[#22271a] flex flex-col items-center justify-center relative shadow-inner">
          
          {/* Screen Bezel */}
          <div className="w-full max-w-4xl h-full bg-[#15180f] p-4 rounded-lg shadow-2xl relative flex flex-col">
            
            {/* Film Frame Markers */}
            <div className="flex justify-between px-8 mb-2">
              {ISSUES.map((_, idx) => (
                <div key={idx} className="w-8 h-2 bg-[#071207] relative overflow-hidden">
                  <div className={`absolute inset-0 bg-[#39FF14] transition-opacity duration-300 ${currentIndex === idx ? 'opacity-80 phosphor-glow' : 'opacity-10'}`}></div>
                </div>
              ))}
            </div>

            {/* The Actual Screen */}
            <div className="flex-1 microfiche-screen rounded overflow-hidden relative">
              <div className="noise-overlay"></div>
              
              <div className={`absolute inset-0 p-8 phosphor-text screen-content transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
                {currentIssue.content}
              </div>
            </div>
            
            {/* Screen Bottom Frame details */}
            <div className="flex justify-between px-8 mt-2 opacity-50">
              <div className="w-8 h-2 bg-[#071207]"></div>
              <div className="w-8 h-2 bg-[#071207]"></div>
              <div className="w-8 h-2 bg-[#071207]"></div>
              <div className="w-8 h-2 bg-[#071207]"></div>
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="bg-[#1e2215] h-32 border-t-4 border-[#15180f] px-12 py-4 flex items-center justify-between shadow-inner z-20 relative">
          
          {/* Decorative vents */}
          <div className="flex space-x-2 opacity-30">
            {[1,2,3,4,5].map(i => <div key={i} className="w-2 h-16 bg-black rounded-full"></div>)}
          </div>

          <div className="flex items-center space-x-12">
            <button 
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="machine-button bg-[#3a422d] hover:bg-[#4a5439] text-[#e0e5d0] font-mono font-bold py-4 px-6 rounded border-2 border-[#15180f] active:bg-[#2a3020]"
            >
              ◀ PREV ISSUE
            </button>

            {/* Digital Display */}
            <div className="bg-[#0a0f0a] border-4 border-[#15180f] p-3 rounded shadow-inner w-80 text-center">
              <div className="text-[#39FF14] font-mono text-sm tracking-widest phosphor-text opacity-90" style={{ textShadow: '0 0 5px rgba(57, 255, 20, 0.5)' }}>
                REEL: 0{currentIndex + 1} OF 0{ISSUES.length}
              </div>
              <div className="text-[#39FF14] font-mono text-xs mt-1 truncate phosphor-text opacity-70">
                FRAME: {currentIssue.reel}
              </div>
            </div>

            <button 
              onClick={handleNext}
              disabled={currentIndex === ISSUES.length - 1}
              className="machine-button bg-[#3a422d] hover:bg-[#4a5439] text-[#e0e5d0] font-mono font-bold py-4 px-6 rounded border-2 border-[#15180f] active:bg-[#2a3020]"
            >
              NEXT ISSUE ▶
            </button>
          </div>

          {/* Eject Button */}
          <div className="flex flex-col items-center">
            <button className="w-12 h-12 rounded-full bg-red-700 hover:bg-red-600 border-4 border-red-900 machine-button flex items-center justify-center shadow-inner">
              <div className="w-4 h-4 bg-red-900 rounded-full opacity-50"></div>
            </button>
            <span className="text-[10px] text-[#808570] mt-2 font-mono font-bold tracking-widest">EJECT</span>
          </div>

        </div>
      </div>
    </div>
  );
}
