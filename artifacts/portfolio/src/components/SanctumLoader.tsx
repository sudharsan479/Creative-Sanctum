import { useEffect, useState } from "react";

export function SanctumLoader({ onComplete }: { onComplete: () => void }) {
  const [isFading, setIsFading] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("sanctum_entered");
    if (hasLoaded) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setStep(2), 500);
    const t2 = setTimeout(() => setStep(3), 1000);
    const t3 = setTimeout(() => setStep(4), 1500);
    const t4 = setTimeout(() => setStep(5), 1800);
    const t5 = setTimeout(() => {
      setStep(6);
      setIsFading(true);
      setTimeout(() => {
        sessionStorage.setItem("sanctum_entered", "true");
        onComplete();
      }, 300);
    }, 2500);

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A14] transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
      {step >= 2 && (
        <div className="absolute top-0 left-0 w-[141%] h-[2px] bg-[#C0C0C0] origin-top-left rotate-45" style={{ animation: 'scaleX 0.7s ease-out forwards', scale: 0 }} />
      )}
      {step >= 3 && (
        <div className="absolute top-0 right-0 w-[141%] h-[2px] bg-[#C0C0C0] origin-top-right -rotate-45" style={{ animation: 'scaleX 0.8s ease-out forwards', scale: 0 }} />
      )}
      {step >= 4 && (
        <>
          <div className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-[#C0C0C0] -translate-x-1/2 -translate-y-1/2 animate-ping" />
          <div className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-[#C0C0C0] animate-ping" />
          <div className="absolute bottom-1/4 right-1/4 w-3 h-3 rounded-full bg-[#C0C0C0] animate-ping" />
        </>
      )}
      {step >= 5 && (
        <div className="relative z-10 flex flex-col items-center" style={{ animation: 'letterPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) both' }}>
          <h1 className="font-sans text-[120px] font-black text-[#E63946] italic leading-none tracking-tighter" style={{ textShadow: '6px 6px 0px black, 8px 8px 0px #FFE500' }}>THWIP!</h1>
          <p className="font-sans text-[#C0C0C0] font-bold tracking-widest text-lg uppercase bg-black px-4 py-1 border-2 border-[#C0C0C0] mt-4">ENTERING THE SANCTUM</p>
        </div>
      )}
      {step === 6 && (
        <div className="absolute inset-0 bg-white z-50 animate-pulse" />
      )}
      <style>{`
        @keyframes scaleX { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      `}</style>
    </div>
  );
}
