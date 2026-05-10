import { useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

type SkillProps = {
  title: string;
  type: 'canva' | 'figma' | 'framer' | 'blender' | 'google-ads' | 'meta-ads';
};

export function SkillCard({ title, type }: SkillProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollReveal(ref);

  const getCssArt = () => {
    switch (type) {
      case 'canva':
        return (
          <div className="relative w-16 h-16 mx-auto mb-6">
            <div className="absolute inset-0 bg-pink-500 rounded transform -rotate-12 opacity-80" />
            <div className="absolute inset-0 bg-purple-500 rounded transform rotate-6 opacity-80" />
            <div className="absolute inset-0 bg-yellow-500 rounded transform rotate-12 opacity-80" />
            <div className="absolute inset-0 border-2 border-white/20 bg-[#1a1a1a]/50 backdrop-blur-sm rounded flex items-center justify-center font-serif text-2xl font-bold">C</div>
          </div>
        );
      case 'figma':
        return (
          <div className="relative w-16 h-16 mx-auto mb-6 flex flex-col items-center justify-center gap-1">
            <div className="flex gap-1">
              <div className="w-5 h-5 rounded-tl-full rounded-bl-full bg-[#f24e1e] opacity-80" />
              <div className="w-5 h-5 rounded-full bg-[#ff7262] opacity-80" />
            </div>
            <div className="flex gap-1">
              <div className="w-5 h-5 rounded-tl-full rounded-bl-full bg-[#a259ff] opacity-80" />
              <div className="w-5 h-5 rounded-full bg-[#1abcfe] opacity-80" />
            </div>
            <div className="flex gap-1">
              <div className="w-5 h-5 rounded-tl-full rounded-bl-full rounded-br-full bg-[#0acf83] opacity-80" />
              <div className="w-5 h-5" />
            </div>
          </div>
        );
      case 'framer':
        return (
          <div className="relative w-16 h-16 mx-auto mb-6 flex items-center justify-center overflow-hidden bg-black/50 rounded-lg border border-white/10">
            <div className="absolute inset-[-50%] bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] animate-[spin_3s_linear_infinite]" />
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-primary border-b-[10px] border-b-transparent ml-1 z-10" />
          </div>
        );
      case 'blender':
        return (
          <div className="relative w-16 h-16 mx-auto mb-6 flex items-center justify-center">
            <div className="absolute w-14 h-14 rounded-full border border-white/20" />
            <div className="absolute w-14 h-4 rounded-[100%] border border-white/20 transform rotate-45" />
            <div className="absolute w-14 h-4 rounded-[100%] border border-white/20 transform -rotate-45" />
            <div className="w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(230,57,70,0.8)] z-10" />
          </div>
        );
      case 'google-ads':
        return (
          <div className="relative w-16 h-16 mx-auto mb-6 flex items-end justify-center gap-1.5 pb-2">
            <div className="w-2.5 h-6 bg-primary/40 rounded-t-sm" />
            <div className="w-2.5 h-10 bg-primary/60 rounded-t-sm" />
            <div className="w-2.5 h-4 bg-primary/30 rounded-t-sm" />
            <div className="w-2.5 h-12 bg-primary/90 rounded-t-sm" />
            <div className="absolute top-0 right-0 w-4 h-4 rounded-full border-2 border-primary/50 flex items-center justify-center">
              <div className="w-1 h-1 bg-primary rounded-full" />
            </div>
          </div>
        );
      case 'meta-ads':
        return (
          <div className="relative w-16 h-16 mx-auto mb-6 bg-white/5 rounded p-2 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-white/20" />
              <div className="flex-1 space-y-1">
                <div className="h-1 bg-white/20 rounded w-full" />
                <div className="h-1 bg-white/10 rounded w-2/3" />
              </div>
            </div>
            <div className="flex-1 bg-white/10 rounded-sm" />
            <div className="flex items-center justify-between px-1">
              <div className="w-2 h-2 rounded-full bg-primary/60" />
              <div className="w-2 h-2 rounded bg-white/20" />
              <div className="w-2 h-2 rounded-full bg-white/20" />
            </div>
          </div>
        );
    }
  };

  return (
    <div 
      ref={ref}
      className={`bg-[#1a1a1a] rounded-lg p-8 border border-white/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(230,57,70,0.15)] text-center reveal ${isVisible ? 'visible' : ''}`}
      data-testid={`skill-card-${type}`}
    >
      {getCssArt()}
      <h3 className="font-serif text-xl tracking-wide text-foreground">{title}</h3>
    </div>
  );
}
