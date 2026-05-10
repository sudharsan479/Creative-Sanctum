import { useEffect, useState } from "react";

export function SanctumLoader({ onComplete }: { onComplete: () => void }) {
  const [isFading, setIsFading] = useState(false);
  const [isExpanding, setIsExpanding] = useState(false);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("sanctum_entered");
    if (hasLoaded) {
      onComplete();
      return;
    }

    const timer1 = setTimeout(() => {
      setIsExpanding(true);
    }, 2500);

    const timer2 = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        sessionStorage.setItem("sanctum_entered", "true");
        onComplete();
      }, 500);
    }, 3200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-500 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className={`relative flex items-center justify-center transition-transform duration-700 ease-in-out ${isExpanding ? 'scale-[50] opacity-0' : 'scale-1'}`}>
        {/* Rings */}
        <div className="absolute w-64 h-64 rounded-full border-2 border-primary border-t-transparent border-l-transparent animate-[spin_3s_linear_infinite]" />
        <div className="absolute w-48 h-48 rounded-full border-2 border-blue-900 border-b-transparent border-r-transparent animate-[spin_4s_linear_infinite_reverse]" />
        
        {/* Text */}
        <div className="font-serif text-muted-foreground tracking-widest text-sm animate-pulse">
          ENTERING THE SANCTUM...
        </div>

        {/* Orbiting particles */}
        <div className="absolute w-64 h-64 animate-[spin_6s_linear_infinite]">
          <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="absolute w-48 h-48 animate-[spin_5s_linear_infinite_reverse]">
          <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full transform -translate-x-1/2 translate-y-1/2" />
        </div>
      </div>
      
      {/* White flash overlay */}
      <div className={`absolute inset-0 bg-white pointer-events-none transition-opacity duration-300 ${isExpanding ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  );
}
