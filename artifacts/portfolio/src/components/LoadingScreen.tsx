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

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0D] transition-opacity duration-300 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-2xl px-8 flex flex-col items-center">
        <div 
          className="h-[1px] bg-primary w-full origin-left"
          style={{
            animation: "scaleX 1.5s ease-in-out forwards",
          }}
        />
        <style>{`
          @keyframes scaleX {
            from { transform: scaleX(0); }
            to { transform: scaleX(1); }
          }
        `}</style>
        <div className="mt-4 font-sans text-muted-foreground text-sm tracking-widest overflow-hidden whitespace-nowrap"
             style={{
               animation: "typewriter 1.5s steps(25, end) forwards",
             }}>
          FRAME 01 — SUDHARSAN
        </div>
      </div>
    </div>
  );
}
