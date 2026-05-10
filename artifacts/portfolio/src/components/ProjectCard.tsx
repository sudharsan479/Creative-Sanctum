import { useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

type ProjectProps = {
  title: string;
  category: string;
  description: string;
  tools: string[];
  type: 'nebula' | 'vertigo' | 'silhouette' | 'abyss';
  reverse?: boolean;
};

export function ProjectCard({ title, category, description, tools, type, reverse = false }: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollReveal(ref);

  const getCssArt = () => {
    switch (type) {
      case 'nebula':
        return (
          <div className="w-full h-full min-h-[380px] bg-[#050510] relative overflow-hidden flex items-center justify-center border-4 border-black">
            <div className="absolute inset-0">
              {[...Array(60)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute bg-white rounded-full"
                  style={{
                    width: Math.random() * 2 + 'px',
                    height: Math.random() * 2 + 'px',
                    left: Math.random() * 100 + '%',
                    top: Math.random() * 100 + '%',
                    animation: `twinkle ${Math.random() * 3 + 1}s infinite alternate`
                  }}
                />
              ))}
            </div>
            <div className="w-64 h-64 rounded-full blur-[50px] bg-gradient-to-r from-[#9b5de5] via-[#f15bb5] to-[#00bbf9] opacity-80 animate-pulse" />
            <div className="absolute font-serif text-[80px] md:text-[100px] text-[#E63946] opacity-90 tracking-tighter font-black mix-blend-screen" style={{ textShadow: '4px 4px 0px black' }}>NEBULA</div>
            <div className="absolute bottom-6 flex gap-3">
              <div className="w-4 h-4 rounded-full bg-[#9b5de5] border border-white" />
              <div className="w-4 h-4 rounded-full bg-[#f15bb5] border border-white" />
              <div className="w-4 h-4 rounded-full bg-[#00bbf9] border border-white" />
              <div className="w-4 h-4 rounded-full bg-[#E63946] border border-white" />
              <div className="w-4 h-4 rounded-full bg-[#050510] border border-white" />
            </div>
          </div>
        );
      case 'vertigo':
        return (
          <div className="w-full h-full min-h-[380px] bg-black relative overflow-hidden flex items-center justify-center border-4 border-black">
            <div className="w-full h-8 bg-[#00D4FF] absolute rotate-45 blur-[8px] opacity-80 z-10" />
            <div className="w-full h-12 bg-[#9b5de5] absolute -rotate-12 blur-[8px] opacity-80 z-10 top-1/4" />
            <div className="w-full h-6 bg-[#FFE500] absolute rotate-12 blur-[8px] opacity-80 z-10 bottom-1/4" />
            
            <div className="absolute font-sans text-5xl md:text-7xl text-transparent font-black italic tracking-tighter z-30" style={{ WebkitTextStroke: '2px white' }}>VERTIGO</div>
            <div className="absolute font-sans text-5xl md:text-7xl text-[#E63946] font-black italic tracking-tighter z-30 translate-x-1 mix-blend-screen">VERTIGO</div>
            <div className="absolute font-sans text-5xl md:text-7xl text-[#00D4FF] font-black italic tracking-tighter z-30 -translate-x-1 mix-blend-screen">VERTIGO</div>
            
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,black_100%)] z-40" />
          </div>
        );
      case 'silhouette':
        return (
          <div className="w-full h-full min-h-[380px] bg-black relative overflow-hidden flex flex-col items-center justify-center border-4 border-black">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:10px_10px]" />
            <div className="w-3/4 h-16 border-4 border-white transform -skew-x-12 absolute top-1/4 flex items-center justify-center">
               <div className="w-full h-2 bg-white" />
            </div>
            <div className="absolute font-serif text-5xl md:text-[5rem] text-white font-black tracking-widest bg-black px-6 z-20">SILHOUETTE</div>
            <div className="absolute bottom-1/4 w-full h-12 bg-[#E63946] mix-blend-difference z-30" />
          </div>
        );
      case 'abyss':
        return (
          <div className="w-full h-full min-h-[380px] bg-[radial-gradient(circle_at_50%_50%,#001020_0%,#000000_100%)] relative overflow-hidden flex items-center justify-center border-4 border-black">
            {/* Watch face */}
            <div className="w-48 h-48 rounded-full border-[12px] border-[#1A1A1A] relative flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.8)] z-20 bg-[#050505]">
              <div className="w-40 h-40 rounded-full border border-white/10 relative">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="absolute w-1 h-3 bg-white/40 left-1/2 -ml-0.5 origin-bottom" style={{ top: '2px', height: '18px', transform: `rotate(${i * 30}deg)`, transformOrigin: '50% 78px' }} />
                ))}
              </div>
              <div className="absolute w-1.5 h-16 bg-white rounded-full bottom-1/2 origin-bottom transform rotate-[35deg]" />
              <div className="absolute w-2 h-12 bg-[#8A8A8A] rounded-full bottom-1/2 origin-bottom transform rotate-[180deg]" />
              <div className="absolute w-1 h-20 bg-[#E63946] rounded-full bottom-1/2 origin-bottom transform rotate-[270deg]" />
              <div className="w-3 h-3 rounded-full bg-white z-10" />
            </div>
            
            <div className="absolute w-64 h-64 border-2 border-[#00D4FF] rounded-full opacity-20 scale-150 animate-[ping_4s_infinite]" />
            <div className="absolute w-64 h-64 border border-[#00D4FF] rounded-full opacity-10 scale-150 animate-[ping_4s_infinite_1.5s]" />
            <div className="absolute w-64 h-64 border border-[#00D4FF] rounded-full opacity-5 scale-150 animate-[ping_4s_infinite_3s]" />
            
            <div className="absolute font-serif text-6xl md:text-8xl text-transparent font-black tracking-widest z-30 pointer-events-none" style={{ WebkitTextStroke: '1px #C0C0C0' }}>ABYSS</div>
          </div>
        );
    }
  };

  return (
    <div 
      ref={ref}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} w-full items-stretch reveal ${isVisible ? 'visible' : ''} border-4 border-black shadow-[6px_6px_0_#E63946] relative bg-[#FFFFFF]`}
      data-testid={`project-card-${type}`}
    >
      <div className="w-full md:w-1/2 relative">
        {getCssArt()}
      </div>
      
      <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-12 relative z-10">
        <div className="inline-block bg-[#FFE500] border-2 border-black text-black text-xs font-black tracking-widest px-4 py-1.5 uppercase mb-6 w-fit">
          {category}
        </div>
        <h3 className="font-serif text-4xl md:text-5xl font-black mb-4 text-black uppercase tracking-tight">{title}</h3>
        <p className="text-[#1A1A1A] font-sans text-lg mb-8 leading-relaxed max-w-lg">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {tools.map(tool => (
            <span key={tool} className="text-xs font-bold border-2 border-[#E63946] text-[#E63946] px-3 py-1 bg-transparent uppercase tracking-wider rounded-full">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
