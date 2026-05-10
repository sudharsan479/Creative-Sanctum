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
    
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  const getThemeContent = () => {
    switch(theme) {
      case 'spiderverse':
        return {
          bg: "bg-[radial-gradient(circle,rgba(230,57,70,0.8)_2px,transparent_2px)] bg-[size:10px_10px] bg-[#003DA5]",
          textColor: "text-white",
          shadowColor: "#E63946"
        };
      case 'ironman':
        return {
          bg: "bg-gradient-to-br from-[#800000] to-black",
          decor: <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-4 border-[#00D4FF] shadow-[0_0_20px_#00D4FF] opacity-30" />,
          textColor: "text-white",
          shadowColor: "#FFE500"
        };
      case 'naruto':
        return {
          bg: "bg-gradient-to-t from-[#0A0A14] to-[#FF6B35]",
          decor: (
            <svg viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 opacity-10" fill="none" stroke="black" strokeWidth="4">
               <path d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10" />
               <path d="M50,20 C80,20 80,80 50,80" />
            </svg>
          ),
          textColor: "text-white",
          shadowColor: "#0A0A14"
        };
      case 'onepiece':
        return {
          bg: "bg-[#00D4FF]",
          decor: (
             <div className="absolute bottom-0 left-0 w-full h-1/3 bg-[#003DA5] rounded-t-[100%] opacity-50 border-t-8 border-white" />
          ),
          textColor: "text-black",
          shadowColor: "#E63946"
        };
      case 'got':
        return {
          bg: "bg-[#2A2A2A] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMzMzIj48L3JlY3Q+CjxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMzMzMiPjwvcmVjdD4KPC9zdmc+')] bg-repeat",
          textColor: "text-white",
          shadowColor: "#1A1A1A"
        };
      case 'gow':
        return {
          bg: "bg-[#F5F0EB]",
          decor: (
            <div className="absolute inset-0 border-[16px] border-transparent border-t-[#E63946] border-b-[#E63946] opacity-80" />
          ),
          textColor: "text-black",
          shadowColor: "#E63946"
        };
    }
  };

  const style = getThemeContent();

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-80 rounded-sm cursor-pointer transition-all duration-200 ease-out z-10"
      style={{ transform, transformStyle: 'preserve-3d' }}
      data-testid={`movie-card-${theme}`}
    >
      <div 
        className={`absolute inset-0 ${style.bg} border-4 border-black overflow-hidden flex flex-col justify-between p-8`}
        style={{ boxShadow: `4px 4px 0px ${style.shadowColor}` }}
      >
        {style.decor}
        
        <h3 className={`font-serif text-3xl font-black ${style.textColor} uppercase leading-tight relative z-10`} style={{ transform: 'translateZ(30px)' }}>{title}</h3>
        
        <div className="relative z-10 mt-auto" style={{ transform: 'translateZ(40px)' }}>
          <p className={`font-sans font-medium text-lg italic ${style.textColor === 'text-black' ? 'text-black' : 'text-[#F5F0EB]'} tracking-wide bg-black/10 p-4 border-l-4 ${style.textColor === 'text-black' ? 'border-black' : 'border-[#FFE500]'}`}>
            "{quote}"
          </p>
        </div>
      </div>
    </div>
  );
}
