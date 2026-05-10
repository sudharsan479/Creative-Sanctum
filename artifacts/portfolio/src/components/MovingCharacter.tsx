export function MovingCharacter() {
  return (
    <>
      <style>{`
        @keyframes swing {
          0% { transform: rotate(-30deg) translate(100px, -50px); }
          50% { transform: rotate(30deg) translate(150px, 50px); }
          100% { transform: rotate(-30deg) translate(100px, -50px); }
        }
        @keyframes fly {
          0% { transform: translate(-10vw, 110vh) scale(0.5); }
          100% { transform: translate(110vw, -10vh) scale(1); }
        }
        @keyframes dash {
          0% { transform: translateX(-10vw) skewX(-20deg); }
          10% { transform: translateX(110vw) skewX(-20deg); }
          100% { transform: translateX(110vw) skewX(-20deg); }
        }
        @keyframes walk {
          0% { transform: translateX(-5vw) translateY(0); }
          25% { transform: translateX(25vw) translateY(-5px); }
          50% { transform: translateX(55vw) translateY(0); }
          75% { transform: translateX(85vw) translateY(-5px); }
          100% { transform: translateX(105vw) translateY(0); }
        }
      `}</style>
      
      {/* Spider-Man */}
      <div className="fixed top-1/4 right-[10%] opacity-10 -z-10 pointer-events-none" style={{ animation: 'swing 10s ease-in-out infinite alternate', transformOrigin: 'top center' }}>
        <svg width="40" height="60" viewBox="0 0 40 60" fill="currentColor" className="text-foreground">
          <circle cx="20" cy="15" r="8" />
          <path d="M12 25 Q20 35 28 25 L32 40 L8 40 Z" />
          <path d="M12 25 L0 15 M28 25 L40 15" stroke="currentColor" strokeWidth="2" />
          <path d="M15 40 L10 60 M25 40 L30 60" stroke="currentColor" strokeWidth="2" />
          {/* Web line */}
          <line x1="20" y1="10" x2="20" y2="-200" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>

      {/* Iron Man */}
      <div className="fixed opacity-[0.08] -z-10 pointer-events-none" style={{ animation: 'fly 18s linear infinite' }}>
        <svg width="50" height="30" viewBox="0 0 50 30" fill="currentColor" className="text-foreground">
          <rect x="35" y="10" width="15" height="10" rx="3" />
          <path d="M15 10 L35 5 L35 25 L15 20 Z" />
          <circle cx="10" cy="15" r="4" />
          {/* Thruster blast */}
          <path d="M5 12 L-10 10 L-5 15 L-10 20 L5 18 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Naruto */}
      <div className="fixed top-[60%] opacity-10 -z-10 pointer-events-none" style={{ animation: 'dash 8s linear infinite' }}>
        <svg width="40" height="30" viewBox="0 0 40 30" fill="currentColor" className="text-foreground">
          <circle cx="30" cy="15" r="6" />
          <path d="M30 15 L10 15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          {/* Arms trailing back */}
          <path d="M25 15 L5 5 M25 15 L5 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {/* Headband tails */}
          <path d="M35 15 Q45 10 50 15 Q45 20 35 15" fill="currentColor" />
        </svg>
      </div>

      {/* Minecraft Steve */}
      <div className="fixed bottom-10 opacity-[0.12] -z-10 pointer-events-none" style={{ animation: 'walk 20s linear infinite' }}>
        <svg width="20" height="40" viewBox="0 0 20 40" fill="currentColor" className="text-foreground">
          <rect x="5" y="0" width="10" height="10" />
          <rect x="2" y="11" width="16" height="14" />
          <rect x="4" y="26" width="5" height="14" />
          <rect x="11" y="26" width="5" height="14" />
        </svg>
      </div>
    </>
  );
}
