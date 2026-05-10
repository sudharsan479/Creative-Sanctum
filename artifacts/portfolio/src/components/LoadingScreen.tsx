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
    }, 2200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const nameLetters = [
    { char: 'S', color: '#E63946' },
    { char: 'U', color: '#FFE500' },
    { char: 'D', color: '#00D4FF' },
    { char: 'H', color: '#FF6B35' },
    { char: 'A', color: '#E63946' },
    { char: 'R', color: '#FFE500' },
    { char: 'S', color: '#00D4FF' },
    { char: 'A', color: '#FF6B35' },
    { char: 'N', color: '#E63946' }
  ];

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-300 ${isFading ? "opacity-0" : "opacity-100"}`}>
      <div className="absolute top-1/2 left-0 w-full h-1 bg-[#E63946] transform -translate-y-1/2 origin-left" style={{ animation: 'scaleX 0.8s ease-out forwards', scale: 0 }} />
      <div className="flex flex-col items-center relative z-10 bg-black px-8">
        <div className="flex gap-1">
          {nameLetters.map((l, i) => (
            <span
              key={i}
              className="font-serif text-[80px] font-black"
              style={{
                color: l.color,
                animation: `letterPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both ${i * 0.05}s`,
                textShadow: '4px 4px 0px black'
              }}
            >
              {l.char}
            </span>
          ))}
        </div>
        <p 
          className="font-sans text-[#8A8A8A] text-sm tracking-[0.3em] uppercase mt-4"
          style={{ animation: 'fadeUp 0.5s ease-out both 0.6s' }}
        >
          PORTFOLIO — 2025
        </p>
      </div>
      <style>{`
        @keyframes scaleX { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
