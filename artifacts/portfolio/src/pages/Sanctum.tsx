import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { SanctumLoader } from "@/components/SanctumLoader";
import { HobbyCard } from "@/components/HobbyCard";
import { MovieCard } from "@/components/MovieCard";
import { RiftRunner } from "@/components/RiftRunner";
import { ArrowLeft } from "lucide-react";

export default function Sanctum() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const isAuth = sessionStorage.getItem("sanctum_auth") === "true";
    if (!isAuth) {
      setLocation("/");
    }
  }, [setLocation]);

  if (isLoading) {
    return <SanctumLoader onComplete={() => setIsLoading(false)} />;
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0A0A14] text-white relative overflow-hidden">
      
      {/* Background Web Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute top-0 left-0 w-[800px] h-[800px]">
          <svg viewBox="0 0 100 100" fill="none" stroke="#C0C0C0" strokeWidth="0.5">
            <circle cx="0" cy="0" r="20" />
            <circle cx="0" cy="0" r="40" />
            <circle cx="0" cy="0" r="60" />
            <circle cx="0" cy="0" r="80" />
            <circle cx="0" cy="0" r="100" />
            <path d="M0 0 L100 0" />
            <path d="M0 0 L100 20" />
            <path d="M0 0 L100 40" />
            <path d="M0 0 L100 60" />
            <path d="M0 0 L100 80" />
            <path d="M0 0 L100 100" />
            <path d="M0 0 L80 100" />
            <path d="M0 0 L60 100" />
            <path d="M0 0 L40 100" />
            <path d="M0 0 L20 100" />
            <path d="M0 0 L0 100" />
          </svg>
        </div>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-40 bg-[#0A0A14]/90 backdrop-blur-md border-b-4 border-[#E63946] p-6 flex justify-between items-center">
        <Link href="/" className="inline-flex items-center gap-2 text-white hover:text-[#FFE500] transition-colors font-sans font-black uppercase tracking-widest text-lg">
          <ArrowLeft size={24} strokeWidth={3} />
          <span>RETURN</span>
        </Link>
        <span className="font-sans font-black text-[#E63946] tracking-widest uppercase text-xl">THE SANCTUM</span>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center pt-32 px-6 text-center relative z-10">
        <div className="relative border-4 border-black p-12 bg-gradient-to-b from-[#E63946] to-[#0A0A14] w-full max-w-5xl overflow-hidden shadow-[12px_12px_0px_#FFE500]">
          {/* Action lines */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.4)_100%)] z-10" />
          <div className="absolute inset-0 z-0">
             <div className="w-[200%] h-[200%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[repeating-conic-gradient(from_0deg,transparent_0deg_10deg,rgba(0,0,0,0.1)_10deg_20deg)] animate-[spin_60s_linear_infinite]" />
          </div>

          {/* Web Corners */}
          <div className="absolute top-0 left-0 w-24 h-24 border-t-8 border-l-8 border-white/20 z-20" />
          <div className="absolute top-0 right-0 w-24 h-24 border-t-8 border-r-8 border-white/20 z-20" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b-8 border-l-8 border-white/20 z-20" />
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b-8 border-r-8 border-white/20 z-20" />

          {/* Top Banner */}
          <div className="absolute top-0 left-0 w-full bg-black text-[#FFE500] flex justify-between px-4 py-1 border-b-4 border-black z-20 font-sans font-bold text-xs tracking-widest">
            <span>#0001</span>
            <span>COLLECTOR'S EDITION</span>
          </div>

          <h1 className="font-serif text-[10vw] md:text-[8rem] font-black mb-6 leading-none tracking-tighter relative z-20 mt-8" style={{ textShadow: '6px 6px 0px black' }}>
            <span className="text-white">THE</span><br/><span className="text-[#E63946]">SANCTUM</span>
          </h1>
          
          <div className="inline-block bg-black px-8 py-3 border-4 border-white transform -rotate-2 relative z-20 shadow-[6px_6px_0px_black]">
            <p className="font-sans font-black text-[#FFE500] text-xl uppercase animate-[typewriter_4s_steps(40,end)_infinite_alternate] whitespace-nowrap overflow-hidden">
              Multiverse explorer by night.
            </p>
          </div>
        </div>

        {/* Category Nav Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full mt-24">
          <button onClick={() => scrollTo('hobbies')} className="bg-[#E63946] p-8 border-4 border-black hover:-translate-y-2 hover:rotate-1 transition-transform text-left relative overflow-hidden group shadow-[8px_8px_0px_black] hover:shadow-[12px_12px_0px_black]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.2)_100%)] mix-blend-overlay" />
            <h3 className="font-sans text-3xl font-black mb-2 text-white uppercase relative z-10" style={{ textShadow: '2px 2px 0px black' }}>HOBBIES</h3>
            <p className="text-white font-bold tracking-widest text-xl relative z-10 uppercase text-right mt-10">→</p>
          </button>
          
          <button onClick={() => scrollTo('movies')} className="bg-[#003DA5] p-8 border-4 border-black hover:-translate-y-2 hover:-rotate-1 transition-transform text-left relative overflow-hidden group shadow-[8px_8px_0px_black] hover:shadow-[12px_12px_0px_black]">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_2px,transparent_2px)] bg-[size:10px_10px] mix-blend-overlay" />
            <h3 className="font-sans text-3xl font-black mb-2 text-white uppercase relative z-10" style={{ textShadow: '2px 2px 0px black' }}>MOVIES & SHOWS</h3>
            <p className="text-[#FFE500] font-bold tracking-widest text-xl relative z-10 uppercase text-right mt-10">→</p>
          </button>

          <button onClick={() => scrollTo('game')} className="bg-[#FFE500] p-8 border-4 border-black hover:-translate-y-2 hover:rotate-1 transition-transform text-left relative overflow-hidden group shadow-[8px_8px_0px_black] hover:shadow-[12px_12px_0px_black]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49%,rgba(0,0,0,0.1)_50%,transparent_51%),linear-gradient(0deg,transparent_49%,rgba(0,0,0,0.1)_50%,transparent_51%)] bg-[size:20px_20px]" />
            <h3 className="font-sans text-3xl font-black mb-2 text-black uppercase relative z-10">RIFT RUNNER</h3>
            <p className="text-[#E63946] font-bold tracking-widest text-xl relative z-10 uppercase text-right mt-10">→</p>
          </button>
        </div>
      </section>

      {/* Hobbies */}
      <section id="hobbies" className="py-32 px-6 max-w-5xl mx-auto relative z-10 mt-20">
        <div className="border-b-8 border-[#E63946] mb-16 inline-block">
          <h2 className="font-serif text-6xl md:text-8xl font-black text-white uppercase tracking-tighter">HOBBIES</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <HobbyCard 
            title="Photography" 
            theme="spiderman" 
            description="Capturing moments from behind the lens — a different kind of visual storytelling."
          />
          <HobbyCard 
            title="Gaming" 
            theme="minecraft" 
            description="Building worlds, one block at a time. Strategy, execution, and pure escapism."
          />
          <HobbyCard 
            title="Travelling" 
            theme="onepiece" 
            description="The Grand Line of experiences. Every destination is a new arc waiting to be discovered."
          />
          <HobbyCard 
            title="Sketching" 
            theme="naruto" 
            description="Where ideas take form — ink, paper, and intention before touching any digital tool."
          />
        </div>
      </section>

      {/* Movies */}
      <section id="movies" className="py-32 px-6 max-w-6xl mx-auto relative z-10 mt-20">
        <h2 className="font-serif text-5xl md:text-7xl font-black mb-16 text-center text-white uppercase tracking-tighter" style={{ textShadow: '4px 4px 0px #003DA5' }}>CINEMATIC UNIVERSE</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <MovieCard title="Spider-Man: Into the Spider-Verse" quote="Anyone can wear the mask." theme="spiderverse" />
          <MovieCard title="Iron Man" quote="I am Iron Man." theme="ironman" />
          <MovieCard title="Naruto Shippuden" quote="I never go back on my word." theme="naruto" />
          <MovieCard title="One Piece" quote="I'm gonna be King of the Pirates!" theme="onepiece" />
          <MovieCard title="Game of Thrones" quote="When you play the game of thrones, you win or you die." theme="got" />
          <MovieCard title="God of War" quote="We must be better." theme="gow" />
        </div>
      </section>

      {/* Game */}
      <section id="game" className="py-32 px-6 w-full relative z-10 flex flex-col items-center mt-20 bg-[#FFE500] border-t-8 border-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.1)_2px,transparent_2px)] bg-[size:10px_10px]" />
        
        <div className="text-center mb-16 relative z-10">
          <h2 className="font-serif text-6xl md:text-[6rem] font-black mb-6 text-[#E63946] uppercase tracking-tighter" style={{ textShadow: '4px 4px 0px black' }}>RIFT RUNNER</h2>
          <p className="font-sans text-black font-black tracking-widest text-xl uppercase bg-white border-4 border-black px-6 py-2 inline-block shadow-[6px_6px_0px_black]">Across the multiverse. How far can you go?</p>
        </div>
        
        <div className="border-[12px] border-black shadow-[20px_20px_0px_black] bg-[#0A0A14] p-2 max-w-4xl w-full relative z-10 transform -rotate-1">
          <RiftRunner />
        </div>
      </section>
    </div>
  );
}
