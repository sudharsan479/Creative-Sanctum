import { useEffect, useState } from "react";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("portfolio_loaded");
    if (hasLoaded) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        sessionStorage.setItem("portfolio_loaded", "true");
        onComplete();
      }, 300);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const colors = ["#E63946", "#FFE500", "#00D4FF", "#FF6B35"];
  const name = "SUDHARSAN".split("");

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0D0D] transition-opacity duration-300 overflow-hidden ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Web animation from top-left corner */}
      <div 
        className="absolute top-0 left-0 w-64 h-64 border-r-4 border-b-4 border-white/20 rounded-br-full"
        style={{ animation: 'spinIn 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards', transformOrigin: 'top left' }}
      >
        <div className="absolute top-0 left-0 w-48 h-48 border-r-2 border-b-2 border-white/20 rounded-br-full" />
        <div className="absolute top-0 left-0 w-32 h-32 border-r border-b border-white/20 rounded-br-full" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20 rotate-45 origin-top-left" />
        <div className="absolute top-0 left-0 w-[1px] h-full bg-white/20 -rotate-45 origin-top-left" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-serif text-6xl md:text-8xl font-black mb-4 flex gap-1 md:gap-2">
          {name.map((letter, i) => (
            <span
              key={i}
              className="opacity-0"
              style={{
                color: colors[i % colors.length],
                animation: `bounceIn 0.5s ease-out forwards ${i * 0.1}s`,
                textShadow: '4px 4px 0px rgba(0,0,0,1)'
              }}
            >
              {letter}
            </span>
          ))}
        </h1>
        
        <div 
          className="font-sans font-bold text-white text-xl tracking-[0.5em] opacity-0"
          style={{ animation: 'fadeUp 0.5s ease-out forwards 1.2s' }}
        >
          PORTFOLIO
        </div>
      </div>

      {/* Decorative sparks */}
      <div className="absolute top-1/4 right-1/4 text-[#FFE500] text-4xl opacity-0" style={{ animation: 'spinIn 0.5s ease-out forwards 0.8s' }}>* * *</div>
      <div className="absolute bottom-1/4 left-1/4 text-[#E63946] text-3xl opacity-0" style={{ animation: 'spinIn 0.5s ease-out forwards 1.4s' }}>♦ ♦ ♦</div>
    </div>
  );
}
