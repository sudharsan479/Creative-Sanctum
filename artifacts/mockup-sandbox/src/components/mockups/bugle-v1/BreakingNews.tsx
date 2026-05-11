import React, { useState, useEffect } from "react";
import "./_group.css";
import { Tv, PlayCircle, Radio, Clock, AlertTriangle, MonitorPlay } from "lucide-react";

const TICKER_TEXT = "BREAKING: Local designer prefers One Piece over Naruto ★ SOURCES SAY: Rift Runner has never been completed without dying ★ SPIDER-MAN SPOTTED: In designer's browser history ★ EXCLUSIVE: Subject seen sketching at 2am ★ ";

const HobbiesSegment = () => (
    <div className="flex flex-col h-full text-white p-8 relative">
        <div className="flex items-center gap-4 mb-8 border-b border-white/20 pb-4">
            <Radio className="text-[#E63946] w-8 h-8 animate-pulse-red" />
            <h2 className="text-3xl font-bold tracking-tighter uppercase">Subject Activities</h2>
        </div>
        <p className="font-mono text-lg mb-8 text-gray-300 max-w-2xl">
            Our correspondent reports on the subject's latest confirmed activities. Patterns indicate a high level of creative output...
        </p>
        <div className="grid grid-cols-2 gap-6">
            {[
                { name: "Photography", status: "CONFIRMED", color: "bg-[#003DA5]" },
                { name: "Gaming", status: "DEVELOPING", color: "bg-[#E63946]" },
                { name: "Travelling", status: "ONGOING", color: "bg-green-600" },
                { name: "Sketching", status: "RECENT", color: "bg-purple-600" }
            ].map(hobby => (
                <div key={hobby.name} className="flex flex-col border border-white/10 bg-white/5 p-4 rounded backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-xl uppercase tracking-wider">{hobby.name}</span>
                        <span className={`text-[10px] font-mono font-bold px-2 py-1 ${hobby.color}`}>{hobby.status}</span>
                    </div>
                    <div className="h-1 w-full bg-white/10 mt-2">
                        <div className="h-full bg-white/50 w-3/4"></div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const EntertainmentSegment = () => (
    <div className="flex flex-col h-full text-white p-8 relative">
        <div className="flex items-center gap-4 mb-8 border-b border-white/20 pb-4">
            <MonitorPlay className="text-[#003DA5] w-8 h-8" />
            <h2 className="text-3xl font-bold tracking-tighter uppercase">The Film Desk</h2>
        </div>
         <p className="font-mono text-lg mb-8 text-gray-300 max-w-2xl">
            Recommended viewings and franchise affiliations verified by our media analysis team.
        </p>
        <div className="space-y-4 max-w-2xl">
            {[
                { name: "Spider-Man", priority: "HIGH", color: "bg-[#E63946]" },
                { name: "Iron Man", priority: "HIGH", color: "bg-[#E63946]" },
                { name: "Naruto", priority: "MODERATE", color: "bg-orange-500" },
                { name: "One Piece", priority: "CRITICAL", color: "bg-[#FFE500] text-black" },
                { name: "Game of Thrones", priority: "ARCHIVED", color: "bg-gray-600" },
                { name: "God of War", priority: "ACTIVE", color: "bg-red-800" },
            ].map(show => (
                <div key={show.name} className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-bold text-2xl uppercase">{show.name}</span>
                     <span className={`text-xs font-mono font-bold px-3 py-1 ${show.color}`}>{show.priority}</span>
                </div>
            ))}
        </div>
    </div>
);

const RiftRunnerSegment = () => (
    <div className="flex flex-col items-center justify-center h-full text-white p-8 relative bg-red-900/40">
        <div className="absolute top-8 left-8 flex items-center gap-2 text-[#E63946] font-bold animate-pulse">
            <AlertTriangle />
            <span>GAME ALERT</span>
        </div>
        
        <div className="text-center space-y-8">
            <h2 className="text-6xl font-black tracking-tighter text-[#E63946] uppercase drop-shadow-[0_0_15px_rgba(230,57,70,0.8)]">
                Simulation Active
            </h2>
            <p className="font-mono text-xl max-w-md mx-auto text-red-200">
                Subject has initiated Rift Runner protocol. Survival rate remains statistically improbable.
            </p>
            
            <button className="mt-8 group relative inline-flex items-center justify-center">
                <div className="absolute inset-0 bg-[#E63946] blur-lg opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-black border-2 border-[#E63946] px-12 py-6 flex items-center gap-4 hover:bg-[#E63946] transition-colors">
                    <PlayCircle className="w-10 h-10" />
                    <span className="text-3xl font-bold uppercase tracking-widest">Enter Rift</span>
                </div>
            </button>
        </div>
    </div>
);

const AboutSegment = () => (
    <div className="flex flex-col h-full text-white p-8 relative">
        <div className="flex items-center gap-4 mb-8 border-b border-white/20 pb-4">
            <Clock className="text-white w-8 h-8" />
            <h2 className="text-3xl font-bold tracking-tighter uppercase">Special Report</h2>
        </div>
        
        <div className="max-w-2xl bg-black/40 p-8 border-l-4 border-[#FFE500]">
            <p className="font-mono text-xl leading-relaxed text-gray-200">
                "Our top story tonight: Sudharsan, a local graphic designer, continues to blur the lines between functional design and interactive experiences. 
                <br/><br/>
                Sources close to the subject report an unhealthy obsession with grid systems and a concerning tendency to build complete digital worlds just to house a portfolio.
                <br/><br/>
                We reached out for comment, but the subject was reportedly 'in the zone' and could not be disturbed."
            </p>
        </div>
    </div>
);

const SEGMENTS = {
    1: { component: HobbiesSegment, chyron: "SUBJECT ACTIVITIES CONFIRMED • LATEST UPDATES" },
    2: { component: EntertainmentSegment, chyron: "FILM DESK: RECOMMENDED VIEWINGS REVEALED" },
    3: { component: RiftRunnerSegment, chyron: "BREAKING: RIFT RUNNER PROTOCOL INITIATED" },
    4: { component: AboutSegment, chyron: "SPECIAL REPORT: THE DESIGNER BEHIND THE SCREENS" }
};

export function BreakingNews() {
    const [activeChannel, setActiveChannel] = useState<1|2|3|4>(1);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const handleChannelChange = (ch: 1|2|3|4) => {
        if (ch === activeChannel || isTransitioning) return;
        
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveChannel(ch);
        }, 150);
        
        setTimeout(() => {
            setIsTransitioning(false);
        }, 300);
    };

    const CurrentSegment = SEGMENTS[activeChannel].component;

    return (
        <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden" style={{ backgroundImage: 'linear-gradient(to bottom, #1a1a1a 0%, #0a0a0a 100%)' }}>
            {/* TV Bezel */}
            <div className="w-full max-w-6xl aspect-video bg-[#2a2a2a] rounded-3xl p-4 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(0,0,0,0.8)] relative border border-gray-800">
                
                {/* Screen Area */}
                <div className="w-full h-full bg-[#0d0d0d] rounded-xl overflow-hidden relative shadow-[inset_0_0_50px_rgba(0,0,0,0.9)] flex flex-col border-4 border-black">
                    
                    {/* Scanlines Overlay */}
                    <div className="absolute inset-0 scanlines pointer-events-none z-50 opacity-20"></div>

                    {/* Static Flash Overlay */}
                    {isTransitioning && (
                        <div className="absolute inset-0 z-[60] animate-static"></div>
                    )}

                    {/* Header Bar */}
                    <div className="h-12 bg-[#003DA5] flex items-center px-6 justify-between shrink-0 z-10">
                        <div className="flex items-center gap-3">
                            <Tv className="text-white w-6 h-6" />
                            <span className="text-white font-bold text-xl tracking-wider">BUGLE NEWS NETWORK</span>
                        </div>
                        <div className="flex items-center gap-2 bg-[#E63946] px-3 py-1 rounded text-white font-bold text-sm tracking-widest">
                            <div className="w-2 h-2 rounded-full bg-white animate-pulse-red"></div>
                            LIVE
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 flex overflow-hidden relative">
                        {/* Sidebar */}
                        <div className="w-48 bg-black/80 border-r border-white/10 p-4 flex flex-col gap-2 shrink-0 z-10">
                            <h3 className="text-gray-400 font-mono text-xs mb-4 border-b border-gray-700 pb-2">CHANNEL GUIDE</h3>
                            {[
                                { id: 1, label: "Hobbies" },
                                { id: 2, label: "Entertainment" },
                                { id: 3, label: "Rift Runner" },
                                { id: 4, label: "About" },
                            ].map((ch) => (
                                <button
                                    key={ch.id}
                                    onClick={() => handleChannelChange(ch.id as 1|2|3|4)}
                                    className={`text-left px-4 py-3 font-mono text-sm uppercase transition-all ${activeChannel === ch.id ? 'bg-[#FFE500] text-black font-bold' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}
                                >
                                    CH {ch.id}: <br/>
                                    <span className={activeChannel === ch.id ? 'text-black' : 'text-white'}>{ch.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Segment Display */}
                        <div className="flex-1 relative bg-gradient-to-br from-[#111] to-[#050505]">
                            <CurrentSegment />
                            
                            {/* Chyron (Lower Third) */}
                            <div className="absolute bottom-8 left-8 right-8 bg-black/80 border-l-8 border-[#FFE500] flex flex-col shadow-2xl z-20">
                                <div className="bg-[#FFE500] text-black font-black text-2xl sm:text-3xl p-3 px-6 uppercase tracking-tighter">
                                    {SEGMENTS[activeChannel].chyron}
                                </div>
                                <div className="p-2 px-6 font-mono text-sm text-gray-300 flex justify-between bg-black/90">
                                    <span>BUGLE EXCLUSIVE</span>
                                    <span>{new Date().toLocaleTimeString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Ticker */}
                    <div className="h-10 bg-[#E63946] text-white flex items-center overflow-hidden shrink-0 z-10 border-t-2 border-white/20">
                        <div className="bg-black text-white font-bold h-full flex items-center px-4 uppercase text-sm tracking-widest shrink-0 z-20 shadow-[10px_0_20px_rgba(0,0,0,0.5)] relative">
                            Breaking News
                            <div className="absolute -right-3 top-0 h-full w-4 bg-black skew-x-12"></div>
                        </div>
                        <div className="flex-1 overflow-hidden relative h-full flex items-center pl-6">
                             <div className="animate-ticker font-mono font-bold text-sm tracking-wider w-[200%]">
                                {TICKER_TEXT} {TICKER_TEXT} {TICKER_TEXT}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
