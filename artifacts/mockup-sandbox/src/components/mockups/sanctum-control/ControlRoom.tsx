import React from "react";
import "./_group.css";

export function ControlRoom() {
  return (
    <div className="min-h-screen bg-[#050514] text-white overflow-hidden relative font-mono selection:bg-[#00D4FF] selection:text-[#050514]">
      {/* Background Grids & Lines */}
      <div className="absolute inset-0 bg-dot-grid opacity-50 z-0"></div>
      <div className="absolute inset-0 radial-lines opacity-50 z-0 mix-blend-screen"></div>

      {/* Top HUD */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-2 border-b border-[#00D4FF]/20 bg-[#050514]/80 backdrop-blur-sm text-xs">
        <div className="text-[#00D4FF]">SANCTUM MONITORING SYSTEM v2.0</div>
        <div className="text-gray-400">TIMELINE: <span className="text-white">616-A</span> | STATUS: <span className="text-[#00D4FF]">ACTIVE</span> | THREAT LEVEL: <span className="text-green-400">NONE</span></div>
        <div className="flex items-center gap-2 text-[#00D4FF]">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-blink shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
          SYSTEM ONLINE
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-24 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Hero Title */}
        <div className="text-center mb-16 relative">
          <h1 className="font-space text-6xl md:text-8xl font-bold text-[#00D4FF] cyber-glow tracking-tighter mb-4">
            MULTIVERSE HQ
          </h1>
          <p className="text-[#00D4FF]/70 tracking-[0.2em] text-sm md:text-base">
            PERSONAL ARCHIVES — CLASSIFIED LEVEL 5
          </p>
          
          {/* Spidey Signal Decorative */}
          <div className="absolute -top-8 -right-12 md:-right-24 flex flex-col items-center opacity-40">
            <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[20px] border-l-transparent border-r-transparent border-b-[#E63946] mb-1"></div>
            <div className="text-[10px] text-[#E63946] tracking-widest">SPIDER-SIGNAL<br/>ACTIVE</div>
          </div>
        </div>

        {/* Monitors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          
          {/* Monitor 1: Hobbies */}
          <div className="monitor-border rounded-xl bg-[#0a0a14] p-1 flex flex-col group relative">
            <div className="flex-1 monitor-bg rounded-lg p-6 scanlines relative overflow-hidden flex flex-col">
              <div className="text-xs text-[#00D4FF]/50 mb-4 border-b border-[#00D4FF]/20 pb-2">ACTIVITY LOG</div>
              
              <ul className="space-y-4 flex-1">
                <li className="flex items-center gap-3">
                  <span className="text-[#00D4FF]">▸</span>
                  <span>Photography</span>
                  <span className="ml-auto text-[10px] bg-[#E63946]/20 text-[#E63946] px-2 py-0.5 rounded">OPTICS</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#00D4FF]">▸</span>
                  <span>Gaming</span>
                  <span className="ml-auto text-[10px] bg-[#FFE500]/20 text-[#FFE500] px-2 py-0.5 rounded">SIM</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#00D4FF]">▸</span>
                  <span>Travelling</span>
                  <span className="ml-auto text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded">TERRA</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#00D4FF]">▸</span>
                  <span>Sketching</span>
                  <span className="ml-auto text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded">DRAFT</span>
                </li>
              </ul>
            </div>
            <div className="px-4 py-2 flex items-center justify-between text-[10px] text-[#00D4FF]/60">
              <span>[ONLINE]</span>
              <div className="flex gap-1">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`w-1 h-3 ${Math.random() > 0.3 ? 'bg-[#00D4FF]/60' : 'bg-[#00D4FF]/10'}`}></div>
                ))}
              </div>
            </div>
          </div>

          {/* Monitor 2: Movies */}
          <div className="monitor-border rounded-xl bg-[#0a0a14] p-1 flex flex-col group relative md:translate-y-8">
            <div className="flex-1 monitor-bg rounded-lg p-6 scanlines relative overflow-hidden flex flex-col">
              <div className="text-xs text-[#00D4FF]/50 mb-4 border-b border-[#00D4FF]/20 pb-2">MEDIA DATABASE</div>
              
              <ul className="space-y-3 flex-1 text-sm">
                <li className="flex flex-col">
                  <div className="flex justify-between items-center">
                    <span className="text-white">Spider-Man</span>
                    <span className="text-[10px] text-[#E63946]">MARVEL-616</span>
                  </div>
                  <span className="text-xs text-gray-500 italic">"With great power..."</span>
                </li>
                <li className="flex flex-col">
                  <div className="flex justify-between items-center">
                    <span className="text-white">Iron Man</span>
                    <span className="text-[10px] text-[#E63946]">MARVEL-616</span>
                  </div>
                  <span className="text-xs text-gray-500 italic">"I am Iron Man."</span>
                </li>
                <li className="flex flex-col">
                  <div className="flex justify-between items-center">
                    <span className="text-white">Naruto</span>
                    <span className="text-[10px] text-orange-400">SHINOBI-1</span>
                  </div>
                  <span className="text-xs text-gray-500 italic">"Believe it!"</span>
                </li>
                <li className="flex flex-col">
                  <div className="flex justify-between items-center">
                    <span className="text-white">One Piece</span>
                    <span className="text-[10px] text-blue-400">GRAND-LINE</span>
                  </div>
                  <span className="text-xs text-gray-500 italic">"The One Piece is real!"</span>
                </li>
                <li className="flex flex-col">
                  <div className="flex justify-between items-center">
                    <span className="text-white">GOT</span>
                    <span className="text-[10px] text-gray-300">WESTEROS</span>
                  </div>
                  <span className="text-xs text-gray-500 italic">"Winter is coming."</span>
                </li>
                <li className="flex flex-col">
                  <div className="flex justify-between items-center">
                    <span className="text-white">God of War</span>
                    <span className="text-[10px] text-[#E63946]">SPARTA</span>
                  </div>
                  <span className="text-xs text-gray-500 italic">"Boy."</span>
                </li>
              </ul>
            </div>
            <div className="px-4 py-2 flex items-center justify-between text-[10px] text-[#00D4FF]/60">
              <span>[ONLINE]</span>
              <div className="flex gap-1">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`w-1 h-3 ${Math.random() > 0.4 ? 'bg-[#00D4FF]/60' : 'bg-[#00D4FF]/10'}`}></div>
                ))}
              </div>
            </div>
          </div>

          {/* Monitor 3: Rift Runner */}
          <div className="monitor-border rounded-xl bg-[#0a0a14] p-1 flex flex-col group relative">
            <div className="flex-1 monitor-bg rounded-lg p-6 scanlines relative overflow-hidden flex flex-col items-center justify-center text-center">
              <div className="w-full text-left text-xs text-[#00D4FF]/50 mb-8 border-b border-[#00D4FF]/20 pb-2 absolute top-6 left-6 right-6">
                SIMULATION: RIFT RUNNER
              </div>
              
              <div className="mt-8">
                <button className="bg-transparent border border-[#E63946] text-[#E63946] px-6 py-3 font-space font-bold tracking-widest hover:bg-[#E63946] hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(230,57,70,0.3)] hover:shadow-[0_0_25px_rgba(230,57,70,0.6)] group-hover:scale-105">
                  LAUNCH SIMULATION
                </button>
              </div>

              <div className="mt-12 w-full grid grid-cols-2 gap-4 text-xs">
                <div className="bg-[#00D4FF]/5 p-3 border border-[#00D4FF]/10 rounded">
                  <div className="text-gray-500 mb-1">HIGH SCORE</div>
                  <div className="text-[#00D4FF] text-lg">9,420</div>
                </div>
                <div className="bg-[#00D4FF]/5 p-3 border border-[#00D4FF]/10 rounded">
                  <div className="text-gray-500 mb-1">UNIVERSES CROSSED</div>
                  <div className="text-[#FFE500] text-lg">42</div>
                </div>
              </div>
            </div>
            <div className="px-4 py-2 flex items-center justify-between text-[10px] text-[#00D4FF]/60">
              <span>[STANDBY]</span>
              <div className="flex gap-1">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`w-1 h-3 ${i % 2 === 0 ? 'bg-[#00D4FF]/60' : 'bg-[#00D4FF]/10'}`}></div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Subtle Noise Overlay */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>
    </div>
  );
}
