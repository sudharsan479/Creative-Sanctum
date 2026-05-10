import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { SanctumLoader } from "@/components/SanctumLoader";
import { MovingCharacter } from "@/components/MovingCharacter";
import { HobbyCard } from "@/components/HobbyCard";
import { MovieCard } from "@/components/MovieCard";
import { RiftRunner } from "@/components/RiftRunner";
import { useParallax } from "@/hooks/useParallax";
import { ArrowLeft } from "lucide-react";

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
      <div 
        className="fixed top-10 left-10 opacity-[0.05] pointer-events-none transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        <svg width="200" height="200" viewBox="0 0 100 100" stroke="white" fill="none">
          <circle cx="50" cy="50" r="10" />
          <circle cx="50" cy="50" r="20" />
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="40" />
          <path d="M50 0 L50 100 M0 50 L100 50 M15 15 L85 85 M15 85 L85 15" />
        </svg>
      </div>

      <div 
        className="fixed bottom-20 left-20 opacity-[0.08] pointer-events-none transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.1}px)` }}
      >
        <svg width="150" height="150" viewBox="0 0 100 100" stroke="cyan" fill="none" strokeWidth="2">
          <circle cx="50" cy="50" r="45" />
          <circle cx="50" cy="50" r="35" strokeDasharray="5 5" />
          <polygon points="50,20 80,80 20,80" />
          <circle cx="50" cy="50" r="15" fill="cyan" opacity="0.2" />
        </svg>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-40 bg-transparent p-6">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
          <ArrowLeft size={20} />
          <span className="font-sans text-sm tracking-widest uppercase">Return</span>
        </Link>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center relative z-10">
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-black mb-6 relative inline-block group">
          THE SANCTUM
          <span className="absolute bottom-0 left-0 w-full h-2 md:h-4 bg-primary" />
        </h1>
        <p className="font-sans text-xl md:text-2xl text-muted-foreground tracking-[0.2em] mb-8">SUDHARSAN'S PERSONAL UNIVERSE</p>
        
        <div className="h-8 mb-24 overflow-hidden">
          <p className="font-mono text-primary animate-[typewriter_3s_steps(40,end)_infinite_alternate] whitespace-nowrap overflow-hidden border-r-2 border-primary pr-2">
            Multiverse explorer by night.
          </p>
        </div>

        {/* Category Nav Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
          <button onClick={() => scrollTo('hobbies')} className="bg-[#111] p-8 border border-red-900/30 hover:border-red-600 transition-colors text-left relative overflow-hidden group rounded-lg">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,57,70,0.1),transparent)] opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="font-serif text-2xl font-bold mb-2 relative z-10 text-white">HOBBIES</h3>
            <p className="text-muted-foreground font-sans text-sm relative z-10">The offline quests.</p>
          </button>
          
          <button onClick={() => scrollTo('movies')} className="bg-[#111] p-8 border border-white/10 hover:border-white/40 transition-colors text-left relative overflow-hidden group rounded-lg">
            <div className="absolute top-0 bottom-0 left-4 w-4 flex flex-col justify-between py-2">
              {[...Array(6)].map((_, i) => <div key={i} className="w-full h-3 bg-white/10" />)}
            </div>
            <div className="pl-8 relative z-10">
              <h3 className="font-serif text-2xl font-bold mb-2 text-white">MOVIES & SHOWS</h3>
              <p className="text-muted-foreground font-sans text-sm">Visual inspiration.</p>
            </div>
          </button>

          <button onClick={() => scrollTo('game')} className="bg-[#111] p-8 border border-blue-900/30 hover:border-blue-500 transition-colors text-left relative overflow-hidden group rounded-lg">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-blue-500/20 group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
            <h3 className="font-serif text-2xl font-bold mb-2 relative z-10 text-white">RIFT RUNNER</h3>
            <p className="text-muted-foreground font-sans text-sm relative z-10">Mini-game.</p>
          </button>
        </div>
      </section>

      {/* Hobbies */}
      <section id="hobbies" className="py-32 px-6 max-w-5xl mx-auto relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-16 text-center text-white">Hobbies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
      <section id="movies" className="py-32 px-6 max-w-6xl mx-auto relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-16 text-center text-white">Cinematic Influences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <MovieCard title="Spider-Man: Into the Spider-Verse" quote="Anyone can wear the mask." theme="spiderverse" />
          <MovieCard title="Iron Man" quote="I am Iron Man." theme="ironman" />
          <MovieCard title="Naruto Shippuden" quote="I never go back on my word." theme="naruto" />
          <MovieCard title="One Piece Film: Red" quote="I'm gonna be King of the Pirates!" theme="onepiece" />
          <MovieCard title="Game of Thrones" quote="When you play the game of thrones, you win or you die." theme="got" />
          <MovieCard title="God of War" quote="We must be better." theme="gow" />
        </div>
      </section>

      {/* Game */}
      <section id="game" className="py-32 px-6 w-full relative z-10 flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-white">Rift Runner</h2>
          <p className="font-sans text-muted-foreground text-lg">Across the multiverse. How far can you go?</p>
        </div>
        <RiftRunner />
      </section>

    </div>
  );
}
