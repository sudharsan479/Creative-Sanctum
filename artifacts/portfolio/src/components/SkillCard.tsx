import { useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

type SkillProps = {
  title: string;
  description?: string;
  type: 'canva' | 'figma' | 'framer' | 'blender' | 'google-ads' | 'meta-ads';
};

export function SkillCard({ title, description, type }: SkillProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useScrollReveal(ref);

  const getTheme = () => {
    switch (type) {
      case 'canva':
        return {
          bg: 'bg-gradient-to-br from-[#FF6B35] to-[#FF2D7E]',
          glow: 'rgba(255,107,53,0.5)',
          titleColor: 'text-white',
          art: (
            <div className="relative w-full h-32 mb-8 flex items-center justify-center">
              <div className="absolute w-24 h-24 bg-[#00D4FF] transform -rotate-12 border-4 border-white translate-x-4 shadow-lg mix-blend-screen" />
              <div className="absolute w-24 h-24 bg-[#FFE500] transform rotate-12 border-4 border-white -translate-x-4 shadow-lg mix-blend-screen" />
              <div className="absolute w-20 h-20 bg-white transform -rotate-3 border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_black] z-10">
                <span className="font-serif text-5xl font-black text-black">C</span>
              </div>
            </div>
          )
        };
      case 'figma':
        return {
          bg: 'bg-[#1a1a1a]',
          glow: 'rgba(26,188,254,0.5)',
          titleColor: 'text-[#0acf83]',
          art: (
            <div className="relative w-full h-32 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_2px,transparent_2px)] bg-[size:10px_10px]" />
              <div className="relative flex flex-col items-center justify-center gap-2 z-10 transform scale-150 drop-shadow-xl">
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-tl-full rounded-bl-full bg-[#f24e1e] border-2 border-black" />
                  <div className="w-8 h-8 rounded-full bg-[#ff7262] border-2 border-black" />
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-tl-full rounded-bl-full bg-[#a259ff] border-2 border-black" />
                  <div className="w-8 h-8 rounded-full bg-[#1abcfe] border-2 border-black" />
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-tl-full rounded-bl-full rounded-br-full bg-[#0acf83] border-2 border-black" />
                  <div className="w-8 h-8" />
                </div>
              </div>
            </div>
          )
        };
      case 'framer':
        return {
          bg: 'bg-gradient-to-br from-[#3b0066] to-[#0D0D0D]',
          glow: 'rgba(0,212,255,0.5)',
          titleColor: 'text-white',
          art: (
            <div className="relative w-full h-32 mb-8 flex items-center justify-center overflow-hidden border-4 border-black bg-black">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[150%] h-1 bg-[#00D4FF] absolute transform rotate-45 opacity-50 blur-[2px]" />
                <div className="w-[150%] h-1 bg-[#FF2D7E] absolute transform -rotate-45 opacity-50 blur-[2px]" />
                <div className="w-[150%] h-1 bg-[#FFE500] absolute transform rotate-90 opacity-50 blur-[2px]" />
              </div>
              <div className="w-0 h-0 border-t-[20px] border-t-transparent border-l-[30px] border-l-[#00D4FF] border-b-[20px] border-b-transparent ml-2 z-10 drop-shadow-[0_0_10px_#00D4FF]" />
            </div>
          )
        };
      case 'blender':
        return {
          bg: 'bg-[#0D0D0D]',
          glow: 'rgba(255,107,53,0.5)',
          titleColor: 'text-[#FF6B35]',
          art: (
            <div className="relative w-full h-32 mb-8 flex items-center justify-center group-hover:animate-spin">
              <div className="absolute w-24 h-24 rounded-full border-4 border-[#FF6B35] shadow-[0_0_15px_#FF6B35]" />
              <div className="absolute w-24 h-8 rounded-[100%] border-4 border-[#FF6B35] transform rotate-45" />
              <div className="absolute w-24 h-8 rounded-[100%] border-4 border-[#FF6B35] transform -rotate-45" />
              <div className="w-6 h-6 bg-[#00D4FF] rounded-full border-4 border-black z-10" />
            </div>
          )
        };
      case 'google-ads':
        return {
          bg: 'bg-[#1a1a1a]',
          glow: 'rgba(255,229,0,0.5)',
          titleColor: 'text-white',
          art: (
            <div className="relative w-full h-32 mb-8 flex items-end justify-center gap-3 pb-2 border-b-4 border-white">
              <div className="w-6 h-12 bg-[#E63946] border-2 border-black rounded-t-sm shadow-[2px_2px_0_white]" />
              <div className="w-6 h-20 bg-[#FFE500] border-2 border-black rounded-t-sm shadow-[2px_2px_0_white]" />
              <div className="w-6 h-10 bg-[#00D4FF] border-2 border-black rounded-t-sm shadow-[2px_2px_0_white]" />
              <div className="w-6 h-24 bg-[#A8FF3E] border-2 border-black rounded-t-sm shadow-[2px_2px_0_white]" />
            </div>
          )
        };
      case 'meta-ads':
        return {
          bg: 'bg-gradient-to-br from-[#0037a5] to-[#1a1a1a]',
          glow: 'rgba(0,212,255,0.5)',
          titleColor: 'text-[#00D4FF]',
          art: (
            <div className="relative w-full h-32 mb-8 bg-white border-4 border-black p-3 flex flex-col gap-3 shadow-[8px_8px_0_#00D4FF]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-black" />
                <div className="flex-1 space-y-2">
                  <div className="h-2 bg-gray-300 rounded w-full" />
                  <div className="h-2 bg-gray-200 rounded w-2/3" />
                </div>
              </div>
              <div className="flex-1 bg-gray-100 rounded-sm border-2 border-black overflow-hidden flex items-center justify-center bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZGRkIj48L3JlY3Q+CjxyZWN0IHg9IjQiIHk9IjQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNkZGQiPjwvcmVjdD4KPC9zdmc+')]">
                <span className="text-2xl animate-bounce">👍</span>
                <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>❤️</span>
              </div>
            </div>
          )
        };
    }
  };

  const theme = getTheme();

  return (
    <div 
      ref={ref}
      className={`${theme.bg} rounded-xl p-8 border-4 border-black transition-all duration-300 hover:-translate-y-3 hover:rotate-1 group reveal ${isVisible ? 'visible' : ''}`}
      style={{ boxShadow: `8px 8px 0px black` }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `12px 12px 0px ${theme.glow.replace('0.5', '1')}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `8px 8px 0px black`;
      }}
      data-testid={`skill-card-${type}`}
    >
      {theme.art}
      <h3 className={`font-serif text-3xl font-black mb-2 uppercase ${theme.titleColor} group-hover:scale-105 transition-transform`}>{title}</h3>
      {description && <p className="font-sans text-white font-medium text-sm border-t-2 border-white/20 pt-4 mt-2 tracking-wide">{description}</p>}
    </div>
  );
}
