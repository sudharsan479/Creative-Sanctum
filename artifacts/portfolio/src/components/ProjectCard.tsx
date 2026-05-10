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
          <div className="w-full h-full min-h-[400px] bg-[#050510] relative overflow-hidden flex items-center justify-center border-4 border-black shadow-[8px_8px_0_#E63946]">
            {/* Stars */}
            <div className="absolute inset-0">
              {[...Array(50)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute bg-white rounded-full"
                  style={{
                    width: Math.random() * 3 + 'px',
                    height: Math.random() * 3 + 'px',
                    left: Math.random() * 100 + '%',
                    top: Math.random() * 100 + '%',
                    animation: `twinkle ${Math.random() * 3 + 1}s infinite alternate`
                  }}
                />
              ))}
            </div>
            <div className="w-64 h-64 rounded-full blur-[40px] bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 opacity-80 animate-pulse" />
            <div className="absolute font-serif text-[100px] md:text-[140px] text-[#E63946] opacity-90 tracking-tighter font-black rotate-[-5deg] mix-blend-screen" style={{ textShadow: '4px 4px 0px black' }}>NEBULA</div>
          </div>
        );
      case 'vertigo':
        return (
          <div className="w-full h-full min-h-[400px] bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center border-4 border-black shadow-[8px_8px_0_#00D4FF]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0a_20%,transparent_20%,transparent_80%,#0a0a0a_80%)] z-20 pointer-events-none" />
            <div className="w-full h-10 bg-[#00ffcc] absolute rotate-45 blur-[4px] opacity-80" />
            <div className="w-full h-10 bg-[#bf00ff] absolute -rotate-45 blur-[4px] opacity-80 top-1/3" />
            <div className="w-full h-5 bg-[#FFE500] absolute rotate-12 blur-[2px] opacity-80 bottom-1/3" />
            
            <div className="absolute font-sans text-6xl md:text-8xl text-transparent font-black italic tracking-tighter z-30" style={{ WebkitTextStroke: '2px #00ffcc', textShadow: '0 0 20px rgba(0,255,204,0.5)' }}>VERTIGO</div>
            <div className="absolute font-sans text-6xl md:text-8xl text-[#00ffcc] font-black italic tracking-tighter z-30 translate-x-2 translate-y-2 opacity-50 mix-blend-screen">VERTIGO</div>
          </div>
        );
      case 'silhouette':
        return (
          <div className="w-full h-full min-h-[400px] bg-black relative overflow-hidden flex items-center justify-center border-4 border-black shadow-[8px_8px_0_white]">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:10px_10px]" />
            <div className="absolute w-3/4 h-3/4 bg-white transform rotate-12 border-8 border-black flex items-center justify-center overflow-hidden">
              <div className="w-[120%] h-8 bg-[#E63946] absolute transform -rotate-12 shadow-lg" />
              <div className="w-8 h-[120%] bg-black absolute transform -rotate-12 shadow-lg" />
            </div>
            <div className="absolute font-serif text-6xl md:text-[5rem] text-white mix-blend-difference font-black tracking-widest bg-black px-4">SILHOUETTE</div>
            <div className="absolute bottom-10 left-10 w-48 h-8 bg-[#E63946] transform -skew-x-12 z-10" />
          </div>
        );
      case 'abyss':
        return (
          <div className="w-full h-full min-h-[400px] bg-[#050510] relative overflow-hidden flex items-center justify-center border-4 border-[#8A8A8A] shadow-[8px_8px_0_#8A8A8A]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,40,80,1)_0%,#000_80%)]" />
            
            {/* Water ripples */}
            <div className="absolute w-64 h-64 border border-[#00D4FF] rounded-full opacity-20 scale-150 animate-[ping_3s_infinite]" />
            <div className="absolute w-48 h-48 border border-[#00D4FF] rounded-full opacity-40 scale-110 animate-[ping_3s_infinite_1s]" />
            
            <div className="w-40 h-40 rounded-full border-8 border-gradient-to-r from-gray-300 to-gray-600 relative flex items-center justify-center shadow-[0_0_50px_rgba(0,212,255,0.5)] bg-black z-10">
              <div className="w-32 h-32 rounded-full border-2 border-gray-400" />
              <div className="absolute w-2 h-16 bg-white rounded-full bottom-20 origin-bottom transform rotate-45 shadow-[0_0_10px_white]" />
              <div className="absolute w-2 h-12 bg-gray-400 rounded-full bottom-20 origin-bottom transform -rotate-12" />
              <div className="w-4 h-4 rounded-full bg-[#E63946] z-10" />
            </div>
            
            <div className="absolute font-serif text-8xl text-transparent font-black tracking-widest z-20" style={{ WebkitTextStroke: '2px #F5F0EB' }}>ABYSS</div>
          </div>
        );
    }
  };

  return (
    <div 
      ref={ref}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} w-full bg-transparent items-center reveal ${isVisible ? 'visible' : ''} gap-8 md:gap-16 relative`}
      data-testid={`project-card-${type}`}
    >
      <div className="w-full md:w-[60%] relative group cursor-pointer">
        <div className="w-full h-full transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1">
          {getCssArt()}
        </div>
      </div>
      
      <div className="w-full md:w-[40%] flex flex-col justify-center bg-white p-8 md:p-10 border-4 border-black shadow-[8px_8px_0_black] z-10">
        <div className="inline-block bg-[#FFE500] border-2 border-black text-black text-sm font-black tracking-widest px-4 py-2 uppercase mb-8 w-fit shadow-[4px_4px_0_black]">
          {category}
        </div>
        <h3 className="font-serif text-4xl md:text-5xl font-black mb-6 text-black uppercase">{title}</h3>
        <p className="text-gray-800 font-sans font-medium text-lg leading-relaxed mb-8">
          {description}
        </p>
        <div className="flex flex-wrap gap-3">
          {tools.map(tool => (
            <span key={tool} className="text-sm font-bold border-2 border-black text-white px-4 py-2 bg-[#E63946] shadow-[2px_2px_0_black] uppercase">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
