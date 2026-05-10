import { useRef, useState } from 'react';

type MovieProps = {
  title: string;
  quote: string;
  theme: 'spiderverse' | 'ironman' | 'naruto' | 'onepiece' | 'got' | 'gow';
};

export function MovieCard({ title, quote, theme }: MovieProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  const getThemeContent = () => {
    switch(theme) {
      case 'spiderverse':
        return (
          <>
            <div className="absolute inset-0 bg-[#E63946] opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,black_3px,transparent_3px)] bg-[size:12px_12px] opacity-40 mix-blend-overlay" />
            <div className="absolute -bottom-10 -right-5 text-[150px] font-black italic text-black opacity-20 tracking-tighter">SPIDER</div>
            <div className="absolute top-4 left-0 w-full h-8 bg-[#00D4FF] transform -skew-y-6 mix-blend-screen" />
          </>
        );
      case 'ironman':
        return (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#E63946] to-red-900" />
            <div className="absolute inset-0 opacity-30 bg-[linear-gradient(90deg,transparent_49%,#FFE500_50%,transparent_51%),linear-gradient(0deg,transparent_49%,#FFE500_50%,transparent_51%)] bg-[size:60px_60px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-8 border-[#00D4FF] flex items-center justify-center shadow-[0_0_40px_#00D4FF] bg-black/50">
              <div className="w-20 h-20 rounded-full bg-[#00D4FF] blur-[4px] opacity-80" />
            </div>
          </>
        );
      case 'naruto':
        return (
          <>
            <div className="absolute inset-0 bg-[#FF6B35]" />
            <div className="absolute top-0 left-0 w-full h-full opacity-30">
              <svg viewBox="0 0 100 100" className="w-full h-full text-black" stroke="currentColor" strokeWidth="4" fill="none">
                <path d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10" strokeDasharray="10,20" />
              </svg>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 bg-[#FFE500] blur-2xl opacity-60 rounded-full" />
          </>
        );
      case 'onepiece':
        return (
          <>
            <div className="absolute inset-0 bg-[#00D4FF]" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#E63946] rounded-t-[50%] border-t-8 border-black" />
            <div className="absolute top-6 left-6 w-12 h-2 bg-[#FFE500] transform rotate-45 border-2 border-black" />
            <div className="absolute top-6 left-6 w-12 h-2 bg-[#FFE500] transform -rotate-45 border-2 border-black" />
          </>
        );
      case 'got':
        return (
          <>
            <div className="absolute inset-0 bg-black" />
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[linear-gradient(45deg,transparent_25%,white_25%,white_50%,transparent_50%,transparent_75%,white_75%,white_100%)] bg-[size:20px_20px]" />
            <div className="absolute inset-6 border-4 border-[#FFE500]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-[2px] bg-[#00D4FF] shadow-[0_0_15px_#00D4FF]" />
          </>
        );
      case 'gow':
        return (
          <>
            <div className="absolute inset-0 bg-[#F5F0EB]" />
            <div className="absolute top-0 right-10 w-48 h-full bg-[#E63946] skew-x-[-25deg] border-x-8 border-black" />
            <div className="absolute inset-0 border-[12px] border-transparent border-t-black border-b-black" />
            <div className="absolute left-6 top-6 text-black font-black text-5xl tracking-widest rotate-90 origin-top-left">ᛟ ᚱ ᛗ</div>
          </>
        );
    }
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-72 md:h-96 rounded-xl cursor-pointer transition-all duration-200 ease-out z-10"
      style={{ transform, transformStyle: 'preserve-3d' }}
      data-testid={`movie-card-${theme}`}
    >
      <div className="absolute inset-0 bg-black rounded-xl overflow-hidden border-4 border-black shadow-[12px_12px_0_black]">
        {getThemeContent()}
        
        <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black via-black/60 to-transparent">
          <h3 className="font-serif text-3xl font-black text-white mb-3 uppercase leading-tight" style={{ transform: 'translateZ(50px)', textShadow: '2px 2px 0px black' }}>{title}</h3>
          <p className="font-sans font-bold text-lg text-[#FFE500] uppercase tracking-wide bg-black/50 p-2 inline-block border-l-4 border-[#FFE500]" style={{ transform: 'translateZ(30px)' }}>"{quote}"</p>
        </div>
      </div>
    </div>
  );
}
