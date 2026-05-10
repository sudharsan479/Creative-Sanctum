import React, { useState } from 'react';
import './_group.css';
import { ArrowLeft, Camera, Gamepad2, Compass, PenTool, Tv, Clapperboard, MonitorPlay } from 'lucide-react';

export function SplashPage() {
  const [activePanel, setActivePanel] = useState<string | null>(null);

  const handlePanelClick = (panel: string) => {
    setActivePanel(panel);
  };

  const closePanel = () => {
    setActivePanel(null);
  };

  if (activePanel) {
    return (
      <div className="comic-bg">
        <div className="w-full h-full bg-white p-8 relative overflow-y-auto" style={{ border: '8px solid black', margin: '20px' }}>
          <button 
            onClick={closePanel}
            className="fixed top-8 left-8 z-50 bg-yellow-400 border-4 border-black px-4 py-2 font-bold flex items-center gap-2 hover:bg-yellow-300 shadow-[4px_4px_0_0_#000]"
          >
            <ArrowLeft size={24} /> BACK TO SPLASH
          </button>
          
          <div className="mt-16 max-w-4xl mx-auto">
            {activePanel === 'title' && (
              <div>
                <h1 className="panel-title text-6xl text-red-500 mb-8 tracking-wider">THE SANCTUM</h1>
                <p className="text-2xl font-bold border-l-8 border-red-500 pl-4">SUDHARSAN — DESIGNER, EXPLORER, GAMER</p>
                <div className="mt-8 halftone-red h-64 border-4 border-black flex items-center justify-center text-white font-bold text-4xl panel-title shadow-[8px_8px_0_0_#000]">WELCOME TO MY WORLD</div>
              </div>
            )}
            
            {activePanel === 'hobbies' && (
              <div>
                <h1 className="panel-title text-5xl text-blue-500 mb-8">EPISODE 1: THE ARSENAL OF LIFE</h1>
                <div className="grid grid-cols-2 gap-8">
                  <div className="border-4 border-black p-6 bg-blue-100 shadow-[8px_8px_0_0_#000] hover:scale-105 transition-transform cursor-pointer">
                    <Camera size={48} className="mb-4 text-blue-600" />
                    <h2 className="text-2xl font-black mb-2 uppercase">Photography</h2>
                    <p className="font-medium">Capturing moments in time, freezing action in the frame.</p>
                  </div>
                  <div className="border-4 border-black p-6 bg-green-100 shadow-[8px_8px_0_0_#000] hover:scale-105 transition-transform cursor-pointer">
                    <Gamepad2 size={48} className="mb-4 text-green-600" />
                    <h2 className="text-2xl font-black mb-2 uppercase">Gaming</h2>
                    <p className="font-medium">Exploring new dimensions and fighting the good fight.</p>
                  </div>
                  <div className="border-4 border-black p-6 bg-yellow-100 shadow-[8px_8px_0_0_#000] hover:scale-105 transition-transform cursor-pointer">
                    <Compass size={48} className="mb-4 text-yellow-600" />
                    <h2 className="text-2xl font-black mb-2 uppercase">Travelling</h2>
                    <p className="font-medium">Wandering off the map into the unknown.</p>
                  </div>
                  <div className="border-4 border-black p-6 bg-red-100 shadow-[8px_8px_0_0_#000] hover:scale-105 transition-transform cursor-pointer">
                    <PenTool size={48} className="mb-4 text-red-600" />
                    <h2 className="text-2xl font-black mb-2 uppercase">Sketching</h2>
                    <p className="font-medium">Bringing ideas from mind to paper with a single stroke.</p>
                  </div>
                </div>
              </div>
            )}
            
            {activePanel === 'movies' && (
              <div>
                <h1 className="panel-title text-5xl text-yellow-500 mb-8">EPISODE 2: THE CINEMATIC UNIVERSE</h1>
                <div className="space-y-6">
                  {['Spider-Man', 'Iron Man', 'Naruto', 'One Piece', 'Game of Thrones', 'God of War'].map((show, i) => (
                    <div key={show} className="border-4 border-black p-4 flex items-center gap-4 bg-white shadow-[4px_4px_0_0_#000] hover:-translate-y-1 transition-transform cursor-pointer">
                      <div className="bg-black text-white p-2 w-12 h-12 flex items-center justify-center text-xl font-bold rounded-full">{i+1}</div>
                      <div>
                        <h3 className="text-xl font-black uppercase">{show}</h3>
                        <p className="italic text-gray-600">"A classic masterpiece..."</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activePanel === 'game' && (
              <div>
                <h1 className="panel-title text-5xl text-green-500 mb-8">EPISODE 3: RIFT RUNNER</h1>
                <div className="border-4 border-black bg-black text-green-400 p-8 font-mono shadow-[8px_8px_0_0_#38a169]">
                  <div className="text-center mb-8">
                    <p className="text-2xl mb-4">/// SYSTEM ONLINE ///</p>
                    <button className="bg-green-500 text-black px-8 py-4 text-2xl font-bold hover:bg-green-400 border-2 border-green-500 animate-pulse">
                      INSERT COIN TO PLAY
                    </button>
                  </div>
                  <div className="h-64 border-2 border-green-400 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none z-10"></div>
                    <p className="text-2xl animate-bounce">[ RIFT RUNNER CANVAS ]</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="comic-bg p-4 md:p-8">
      <div className="relative w-full max-w-6xl h-[80vh] md:h-[90vh] mx-auto grid grid-cols-12 grid-rows-12 gap-2 md:gap-4">
        
        {/* THWIP! Bubble */}
        <div className="speech-bubble top-1/4 left-1/4 md:left-1/3 text-red-500">THWIP!</div>
        
        {/* POW! Bubble */}
        <div className="speech-bubble bottom-1/4 right-1/4 text-yellow-500 rotate-[15deg] z-30">POW!</div>

        {/* Panel 1: The Title Panel */}
        <div 
          onClick={() => handlePanelClick('title')}
          className="panel col-span-12 md:col-span-7 row-span-4 md:row-span-7 halftone-red flex flex-col justify-center items-center rotate-[-2deg] p-6 hover:rotate-0 origin-bottom-left"
        >
          <div className="action-lines"></div>
          <div className="relative z-10 text-center bg-white border-4 border-black p-4 md:p-6 rotate-[2deg] shadow-[4px_4px_0_0_#000]">
            <h1 className="panel-title text-5xl md:text-7xl mb-2 text-red-600">THE SANCTUM</h1>
            <p className="font-bold text-sm md:text-xl uppercase border-t-4 border-black pt-2">Sudharsan — Designer, Explorer, Gamer</p>
          </div>
        </div>

        {/* Panel 2: The Hobbies Panel */}
        <div 
          onClick={() => handlePanelClick('hobbies')}
          className="panel col-span-6 md:col-span-5 row-span-4 md:row-span-8 halftone-blue rotate-[2deg] hover:rotate-0 flex flex-col p-4 origin-top-right"
        >
          <div className="bg-white border-4 border-black p-1 md:p-2 mb-2 md:mb-4">
            <h2 className="font-black uppercase text-xs md:text-lg text-center">EP. 1: THE ARSENAL OF LIFE</h2>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-2 bg-white border-4 border-black p-2">
            <div className="flex justify-center items-center border-2 border-dashed border-gray-300 bg-blue-50"><Camera className="w-6 h-6 md:w-8 md:h-8 text-blue-500" /></div>
            <div className="flex justify-center items-center border-2 border-dashed border-gray-300 bg-green-50"><Gamepad2 className="w-6 h-6 md:w-8 md:h-8 text-green-500" /></div>
            <div className="flex justify-center items-center border-2 border-dashed border-gray-300 bg-yellow-50"><Compass className="w-6 h-6 md:w-8 md:h-8 text-yellow-500" /></div>
            <div className="flex justify-center items-center border-2 border-dashed border-gray-300 bg-red-50"><PenTool className="w-6 h-6 md:w-8 md:h-8 text-red-500" /></div>
          </div>
        </div>

        {/* Panel 3: The Movies Panel */}
        <div 
          onClick={() => handlePanelClick('movies')}
          className="panel col-span-12 md:col-span-8 row-span-4 md:row-span-5 halftone-yellow rotate-[-1deg] hover:rotate-0 flex flex-col md:flex-row p-4 items-center justify-around origin-center"
        >
           <div className="md:absolute md:top-2 md:left-2 bg-white border-2 border-black px-2 py-1 z-10 mb-2 md:mb-0">
            <h2 className="font-black uppercase text-xs md:text-sm">EP. 2: CINEMATIC UNIVERSE</h2>
          </div>
          <div className="flex gap-4">
            <div className="w-16 h-12 md:w-24 md:h-16 bg-black border-4 border-white flex items-center justify-center rotate-[-5deg] shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]"><Clapperboard color="white"/></div>
            <div className="w-16 h-12 md:w-24 md:h-16 bg-black border-4 border-white flex items-center justify-center rotate-[3deg] shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]"><Tv color="white"/></div>
            <div className="w-16 h-12 md:w-24 md:h-16 bg-black border-4 border-white flex items-center justify-center rotate-[-2deg] shadow-[2px_2px_0_0_rgba(0,0,0,0.5)]"><MonitorPlay color="white"/></div>
          </div>
        </div>

        {/* Panel 4: The Game Panel */}
        <div 
          onClick={() => handlePanelClick('game')}
          className="panel col-span-6 md:col-span-4 row-span-4 md:row-span-4 halftone-green rotate-[3deg] hover:rotate-0 flex flex-col items-center justify-center p-2 md:p-4 bg-black origin-bottom-right"
        >
          <div className="bg-white border-4 border-black p-1 md:p-2 mb-2 w-full text-center">
             <h2 className="font-black uppercase text-xs md:text-sm">EP. 3: RIFT RUNNER</h2>
          </div>
          <div className="flex-1 w-full bg-green-500 border-4 border-black flex items-center justify-center flex-col">
            <div className="w-8 h-8 md:w-12 md:h-12 bg-black flex items-center justify-center mb-2 animate-bounce">
              <div className="w-3 h-3 md:w-4 md:h-4 bg-white"></div>
            </div>
            <p className="font-black bg-white border-2 border-black px-2 text-[10px] md:text-xs uppercase">PLAY NOW</p>
          </div>
        </div>

      </div>
    </div>
  );
}
