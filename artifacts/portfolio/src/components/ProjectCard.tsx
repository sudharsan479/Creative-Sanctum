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
          <div className="w-full h-full min-h-[300px] bg-[#050510] relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(60,20,100,0.4)_0%,transparent_70%)]" />
            <div className="w-48 h-48 rounded-full blur-2xl bg-purple-600/30 animate-pulse" />
            <div className="absolute w-32 h-32 rounded-full blur-xl bg-blue-500/20 top-1/4 left-1/4" />
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.1 }} />
            <div className="absolute bottom-4 flex gap-2">
              <div className="w-8 h-8 rounded-full bg-[#050510] border border-white/20" />
              <div className="w-8 h-8 rounded-full bg-purple-600 border border-white/20" />
              <div className="w-8 h-8 rounded-full bg-blue-500 border border-white/20" />
            </div>
            <div className="absolute font-serif text-6xl text-white/5 tracking-widest font-bold rotate-[-10deg]">NEBULA</div>
          </div>
        );
      case 'vertigo':
        return (
          <div className="w-full h-full min-h-[300px] bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 border-[20px] border-[#0a0a0a] z-10 mix-blend-overlay" />
            <div className="w-[150%] h-[15px] bg-[#00ffcc] absolute rotate-45 blur-[2px] opacity-40" />
            <div className="w-[150%] h-[15px] bg-[#bf00ff] absolute -rotate-45 blur-[2px] opacity-40 top-1/3" />
            <div className="absolute flex gap-1 transform -skew-x-12">
              <div className="w-4 h-32 bg-white/80" />
              <div className="w-4 h-32 bg-white/40" />
              <div className="w-8 h-32 bg-white/10" />
              <div className="w-1 h-32 bg-[#00ffcc]" />
            </div>
            <div className="absolute font-sans text-4xl text-white font-black italic tracking-tighter mix-blend-difference drop-shadow-[0_0_10px_rgba(0,255,204,0.8)]">VERTIGO</div>
          </div>
        );
      case 'silhouette':
        return (
          <div className="w-full h-full min-h-[300px] bg-white relative overflow-hidden flex items-center justify-center">
            <div className="absolute w-2/3 h-full bg-black right-0 skew-x-12 transform origin-bottom" />
            <div className="absolute w-32 h-48 border-4 border-primary z-10 mix-blend-difference" />
            <div className="absolute font-serif text-5xl text-black mix-blend-difference font-black tracking-[0.2em] -rotate-90 origin-center left-12">SILHOUETTE</div>
          </div>
        );
      case 'abyss':
        return (
          <div className="w-full h-full min-h-[300px] bg-[#050505] relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(20,30,40,0.8)_0%,transparent_60%)]" />
            <div className="w-40 h-40 rounded-full border border-white/30 relative flex items-center justify-center shadow-[0_0_30px_rgba(20,30,40,0.5)]">
              <div className="w-32 h-32 rounded-full border border-white/10" />
              <div className="absolute w-1 h-16 bg-white/80 rounded-full bottom-20 origin-bottom transform rotate-45" />
              <div className="absolute w-1 h-12 bg-white/50 rounded-full bottom-20 origin-bottom transform -rotate-12" />
              <div className="w-2 h-2 rounded-full bg-primary z-10" />
            </div>
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,white_1px,transparent_2px)] bg-[size:20px_20px]" />
          </div>
        );
    }
  };

  return (
    <div 
      ref={ref}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} w-full bg-[#1a1a1a] rounded-xl overflow-hidden border border-white/5 reveal ${isVisible ? 'visible' : ''}`}
      data-testid={`project-card-${type}`}
    >
      <div className="w-full md:w-[55%] relative group cursor-pointer overflow-hidden">
        <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
          {getCssArt()}
        </div>
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500 pointer-events-none" />
      </div>
      
      <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
        <div className="inline-block bg-primary/20 border border-primary/30 text-primary text-xs font-bold tracking-widest px-3 py-1 rounded-full mb-6 w-fit">
          {category}
        </div>
        <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">{title}</h3>
        <p className="text-muted-foreground font-sans leading-relaxed mb-8">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tools.map(tool => (
            <span key={tool} className="text-xs font-medium border border-white/10 text-muted-foreground px-3 py-1.5 rounded-full bg-black/20">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
