import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { SanctumLoader } from "@/components/SanctumLoader";
import { MovingCharacter } from "@/components/MovingCharacter";
import { HobbyCard } from "@/components/HobbyCard";
import { MovieCard } from "@/components/MovieCard";
import { RiftRunner } from "@/components/RiftRunner";
import { FloatingSticker } from "@/components/FloatingSticker";
import { useParallax } from "@/hooks/useParallax";
import { ArrowLeft } from "lucide-react";

import luffyImg from "@assets/image_1778438583035.png";
import spideyComicImg from "@assets/image_1778438621259.png";
import spideyHeadphonesImg from "@assets/image_1778438639964.png";
import spideyStampImg from "@assets/image_1778438668148.png";
import gamingControllerImg from "@assets/image_1778438351304.png";

export default function Sanctum() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const scrollY = useParallax();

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
    <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden">
      <MovingCharacter />
      
      {/* Background Parallax Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(circle,rgba(230,57,70,0.15)_2px,transparent_2px)] bg-[size:16px_16px] pointer-events-none opacity-50 z-0" />
      
      <div 
        className="fixed top-10 left-10 opacity-30 pointer-events-none transition-transform duration-75 ease-out z-0"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <svg width="300" height="300" viewBox="0 0 100 100" stroke="#00D4FF" fill="none" strokeWidth="1">
          <circle cx="50" cy="50" r="10" />
          <circle cx="50" cy="50" r="20" />
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="40" />
          <path d="M50 0 L50 100 M0 50 L100 50 M15 15 L85 85 M15 85 L85 15" />
        </svg>
      </div>

      <FloatingSticker 
        src={luffyImg} 
        alt="Luffy" 
        size={350} 
        rotate={10} 
        className="fixed right-[-50px] top-1/4 opacity-90 z-0"
      />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-40 bg-black/80 backdrop-blur-md border-b-4 border-[#E63946] p-6">
        <Link href="/" className="inline-flex items-center gap-2 text-white hover:text-[#FFE500] transition-colors font-sans font-black uppercase tracking-widest text-lg">
          <ArrowLeft size={24} strokeWidth={3} />
          <span>Exit Sanctum</span>
        </Link>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center relative z-10">
        <div className="relative inline-block group">
          <div className="absolute inset-0 bg-[radial-gradient(circle,black_2px,transparent_2px)] bg-[size:8px_8px] mix-blend-overlay opacity-50 z-10 pointer-events-none" />
          <h1 className="font-serif text-6xl md:text-[10rem] font-black mb-6 leading-none tracking-tighter" style={{ textShadow: '8px 8px 0px #E63946, 16px 16px 0px #00D4FF' }}>
            <span className="text-[#FFE500]">THE</span><br/>SANCTUM
          </h1>
        </div>
        <p className="font-sans text-2xl md:text-3xl text-white font-bold tracking-[0.3em] mb-12 bg-black px-6 py-2 border-4 border-white inline-block uppercase shadow-[8px_8px_0px_#FF6B35]">
          Sudharsan's Personal Universe
        </p>
        
        <div className="h-10 mb-24 overflow-hidden bg-[#E63946] border-4 border-black px-8 py-2 shadow-[8px_8px_0px_#FFE500] transform -rotate-2">
          <p className="font-sans font-black text-white text-xl uppercase animate-[typewriter_3s_steps(40,end)_infinite_alternate] whitespace-nowrap overflow-hidden">
            MULTIVERSE EXPLORER BY NIGHT.
          </p>
        </div>

        {/* Category Nav Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
          <button onClick={() => scrollTo('hobbies')} className="bg-[#E63946] p-8 border-4 border-black hover:-translate-y-2 transition-transform text-left relative overflow-hidden group shadow-[8px_8px_0px_black] hover:shadow-[12px_12px_0px_black]">
            <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0iTTAgMGwyMCAyME0yMCAwbC0yMCAyMCIgc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+')] bg-repeat" />
            <h3 className="font-sans text-3xl font-black mb-2 text-white uppercase relative z-10" style={{ textShadow: '2px 2px 0px black' }}>Hobbies</h3>
            <p className="text-white font-bold tracking-widest text-sm relative z-10 uppercase">The offline quests.</p>
          </button>
          
          <button onClick={() => scrollTo('movies')} className="bg-gradient-to-br from-[#3b0066] to-[#E63946] p-8 border-4 border-black hover:-translate-y-2 transition-transform text-left relative overflow-hidden group shadow-[8px_8px_0px_black] hover:shadow-[12px_12px_0px_black]">
            <div className="absolute top-0 bottom-0 left-2 w-6 flex flex-col justify-between py-2 border-r-4 border-black">
              {[...Array(6)].map((_, i) => <div key={i} className="w-full h-4 bg-black" />)}
            </div>
            <div className="pl-10 relative z-10">
              <h3 className="font-sans text-3xl font-black mb-2 text-white uppercase" style={{ textShadow: '2px 2px 0px black' }}>Movies</h3>
              <p className="text-white font-bold tracking-widest text-sm uppercase">Visual inspiration.</p>
            </div>
          </button>

          <button onClick={() => scrollTo('game')} className="bg-[#FFE500] p-8 border-4 border-black hover:-translate-y-2 transition-transform text-left relative overflow-hidden group shadow-[8px_8px_0px_black] hover:shadow-[12px_12px_0px_black]">
            <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 text-[100px] opacity-20 pointer-events-none text-black font-black italic">!</div>
            <h3 className="font-sans text-3xl font-black mb-2 text-black uppercase">Rift Runner</h3>
            <p className="text-black font-bold tracking-widest text-sm uppercase">Mini-game.</p>
          </button>
        </div>
      </section>

      {/* Hobbies */}
      <section id="hobbies" className="py-32 px-6 max-w-5xl mx-auto relative z-10 border-t-8 border-[#E63946] mt-20">
        <h2 className="font-serif text-6xl md:text-8xl font-black mb-16 text-center text-white uppercase" style={{ textShadow: '6px 6px 0px #00D4FF' }}>Hobbies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
      <section id="movies" className="py-32 px-6 max-w-6xl mx-auto relative z-10 border-t-8 border-[#00D4FF] mt-20">
        <FloatingSticker 
          src={spideyComicImg} 
          alt="Spider-Man Comic" 
          size={200} 
          rotate={-15} 
          className="absolute -top-24 right-10"
        />
        <h2 className="font-serif text-5xl md:text-7xl font-black mb-16 text-center text-white uppercase" style={{ textShadow: '6px 6px 0px #FF6B35' }}>Cinematic Influences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <MovieCard title="Spider-Man: Into the Spider-Verse" quote="Anyone can wear the mask." theme="spiderverse" />
          <MovieCard title="Iron Man" quote="I am Iron Man." theme="ironman" />
          <MovieCard title="Naruto Shippuden" quote="I never go back on my word." theme="naruto" />
          <MovieCard title="One Piece Film: Red" quote="I'm gonna be King of the Pirates!" theme="onepiece" />
          <MovieCard title="Game of Thrones" quote="When you play the game of thrones, you win or you die." theme="got" />
          <MovieCard title="God of War" quote="We must be better." theme="gow" />
        </div>
      </section>

      {/* Game */}
      <section id="game" className="py-32 px-6 w-full relative z-10 flex flex-col items-center border-t-8 border-[#FFE500] mt-20 bg-[#FFE500]">
        <FloatingSticker 
          src={spideyHeadphonesImg} 
          alt="Spider-Man Headphones" 
          size={160} 
          rotate={20} 
          className="absolute -top-20 left-10"
        />
        <div className="text-center mb-12">
          <h2 className="font-serif text-6xl md:text-8xl font-black mb-4 text-black uppercase" style={{ textShadow: '4px 4px 0px white' }}>Rift Runner</h2>
          <p className="font-sans text-black font-black tracking-widest text-xl uppercase bg-white border-4 border-black px-6 py-2 inline-block shadow-[4px_4px_0px_black]">Across the multiverse. How far can you go?</p>
        </div>
        <div className="border-8 border-black shadow-[16px_16px_0px_black] bg-black p-2 max-w-4xl w-full">
          <RiftRunner />
        </div>
      </section>

    </div>
  );
}
