import { useRef, useState } from 'react';

type MovieProps = {
  title: string;
  quote: string;
  theme: 'spiderverse' | 'ironman' | 'naruto' | 'onepiece' | 'got' | 'gow';
};

export function MovieCard({ title, quote, theme }: MovieProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(500px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setTransform(`perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(500px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  const getThemeContent = () => {
    switch(theme) {
      case 'spiderverse':
        return (
          <>
            <div className="absolute inset-0 bg-red-600 mix-blend-multiply opacity-20" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.8)_2px,transparent_2px)] bg-[size:8px_8px] opacity-40" />
            <div className="absolute -bottom-10 -right-10 text-[120px] font-black italic text-white/5 tracking-tighter">SPIDER</div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-red-500" />
          </>
        );
      case 'ironman':
        return (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-[#1a0a0a] to-yellow-900/50" />
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,transparent_49%,rgba(255,215,0,0.5)_50%,transparent_51%),linear-gradient(0deg,transparent_49%,rgba(255,215,0,0.5)_50%,transparent_51%)] bg-[size:40px_40px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-4 border-cyan-400/30 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.2)]">
              <div className="w-16 h-16 rounded-full bg-cyan-400/10 blur-[2px]" />
            </div>
          </>
        );
      case 'naruto':
        return (
          <>
            <div className="absolute inset-0 bg-orange-950" />
            <div className="absolute top-0 left-0 w-full h-full opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full text-orange-500" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10" strokeDasharray="5,15" />
                <path d="M50,20 C65,20 80,35 80,50 C80,65 65,80 50,80 C35,80 20,65 20,50 C20,35 35,20 50,20" strokeDasharray="10,20" />
              </svg>
            </div>
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-orange-600 blur-3xl opacity-20 rounded-full" />
          </>
        );
      case 'onepiece':
        return (
          <>
            <div className="absolute inset-0 bg-[#051120]" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-blue-900/20 rounded-t-[100%]" />
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-blue-800/30 rounded-t-[100%]" />
            <div className="absolute top-4 left-4 w-8 h-1 bg-red-600 transform rotate-45" />
            <div className="absolute top-4 left-4 w-8 h-1 bg-red-600 transform -rotate-45" />
          </>
        );
      case 'got':
        return (
          <>
            <div className="absolute inset-0 bg-[#111]" />
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.1)_75%,rgba(255,255,255,0.1)_100%)] bg-[size:10px_10px]" />
            <div className="absolute inset-4 border border-yellow-700/30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-gray-400 to-transparent shadow-[0_0_10px_white]" />
          </>
        );
      case 'gow':
        return (
          <>
            <div className="absolute inset-0 bg-[#1a1a1a]" />
            <div className="absolute top-0 right-0 w-32 h-full bg-red-900/10 skew-x-[-20deg]" />
            <div className="absolute inset-0 border-[8px] border-transparent border-t-red-900/20 border-b-red-900/20" />
            <div className="absolute left-4 top-4 text-red-700/40 font-mono text-2xl tracking-widest rotate-90 origin-top-left">ᛟ ᚱ ᛗ</div>
          </>
        );
    }
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-64 md:h-80 rounded-lg cursor-pointer transition-all duration-200 ease-out"
      style={{ transform, transformStyle: 'preserve-3d' }}
      data-testid={`movie-card-${theme}`}
    >
      {/* Base card with border effect */}
      <div className="absolute inset-0 bg-[#0d0d0d] rounded-lg overflow-hidden border border-white/10 group-hover:border-white/30 transition-colors">
        {getThemeContent()}
        
        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent">
          <h3 className="font-serif text-2xl font-bold text-white mb-2" style={{ transform: 'translateZ(30px)' }}>{title}</h3>
          <p className="font-sans italic text-sm text-gray-400" style={{ transform: 'translateZ(20px)' }}>"{quote}"</p>
        </div>
      </div>
    </div>
  );
}
