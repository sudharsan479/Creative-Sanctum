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
          bg: 'bg-gradient-to-br from-[#E63946] to-[#FF6B35]',
          art: (
            <div className="relative w-full h-32 mb-6 flex items-center justify-center">
              <div className="absolute w-24 h-24 bg-[#FFE500] transform -rotate-12 translate-x-4 mix-blend-overlay" />
              <div className="absolute w-24 h-24 bg-[#00D4FF] transform rotate-12 -translate-x-4 mix-blend-overlay" />
              <div className="absolute font-serif text-7xl font-black text-white z-10" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}>
                C
              </div>
            </div>
          )
        };
      case 'figma':
        return {
          bg: 'bg-[#1A1A1A] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_2px,transparent_2px)] bg-[size:16px_16px]',
          art: (
            <div className="relative w-full h-32 mb-6 flex items-center justify-center z-10">
              <div className="flex flex-col gap-1 transform scale-125">
                <div className="flex gap-1">
                  <div className="w-6 h-6 rounded-tl-full rounded-bl-full bg-[#E63946] border-2 border-black" />
                  <div className="w-6 h-6 rounded-full bg-[#FF6B35] border-2 border-black" />
                </div>
                <div className="flex gap-1">
                  <div className="w-6 h-6 rounded-tl-full rounded-bl-full bg-[#00D4FF] border-2 border-black" />
                  <div className="w-6 h-6 rounded-full bg-[#FFE500] border-2 border-black" />
                </div>
                <div className="flex gap-1">
                  <div className="w-6 h-6 rounded-tl-full rounded-bl-full rounded-br-full bg-[#1A1A1A] border-2 border-[#00D4FF]" />
                  <div className="w-6 h-6" />
                </div>
              </div>
            </div>
          )
        };
      case 'framer':
        return {
          bg: 'bg-gradient-to-br from-[#0D0D1A] to-black',
          art: (
            <div className="relative w-full h-32 mb-6 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex flex-col justify-around opacity-30">
                <div className="w-full h-2 bg-[#00D4FF] transform -skew-x-12 translate-x-10" />
                <div className="w-full h-2 bg-[#00D4FF] transform -skew-x-12 -translate-x-10" />
              </div>
              <div className="w-0 h-0 border-t-[20px] border-t-transparent border-l-[35px] border-l-[#00D4FF] border-b-[20px] border-b-transparent z-10 drop-shadow-[0_0_10px_#00D4FF]" />
            </div>
          )
        };
      case 'blender':
        return {
          bg: 'bg-black',
          art: (
            <div className="relative w-full h-32 mb-6 flex items-center justify-center group-hover:animate-pulse">
              <div className="absolute w-24 h-24 border-2 border-[#FF6B35] transform rotate-45" />
              <div className="absolute w-24 h-24 border-2 border-[#FF6B35] transform rotate-12" />
              <div className="absolute w-24 h-24 border-2 border-[#FF6B35] transform -rotate-12" />
              <div className="w-4 h-4 bg-[#FFE500] rounded-full z-10 shadow-[0_0_15px_#FFE500]" />
            </div>
          )
        };
      case 'google-ads':
        return {
          bg: 'bg-[#1A1A1A]',
          art: (
            <div className="relative w-full h-32 mb-6 flex items-end justify-center gap-2 pb-4">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-24 h-24 rounded-full border-4 border-white" />
                <div className="absolute w-4 h-4 rounded-full bg-white" />
              </div>
              <div className="w-6 h-10 bg-[#E63946] border-2 border-black rounded-t-sm z-10" />
              <div className="w-6 h-16 bg-[#FFE500] border-2 border-black rounded-t-sm z-10" />
              <div className="w-6 h-24 bg-[#00D4FF] border-2 border-black rounded-t-sm z-10" />
              <div className="w-6 h-14 bg-[#FF6B35] border-2 border-black rounded-t-sm z-10" />
            </div>
          )
        };
      case 'meta-ads':
        return {
          bg: 'bg-gradient-to-br from-[#003DA5] to-[#0A0A14]',
          art: (
            <div className="relative w-full h-32 mb-6 flex items-center justify-center">
              <div className="w-40 h-24 border-4 border-white rounded-[2rem] flex flex-col p-3 gap-2 bg-black/50">
                <div className="w-1/2 h-2 bg-white/50 rounded-full" />
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#00D4FF] flex-shrink-0" />
                  <div className="w-full space-y-1">
                    <div className="w-full h-1.5 bg-white/30 rounded-full" />
                    <div className="w-3/4 h-1.5 bg-white/30 rounded-full" />
                    <div className="w-1/2 h-1.5 bg-white/30 rounded-full" />
                  </div>
                </div>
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
      className={`${theme.bg} rounded-xl p-8 border-[3px] border-black transition-all duration-300 hover:-translate-y-2 group reveal ${isVisible ? 'visible' : ''}`}
      style={{ boxShadow: '6px 6px 0px black' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '8px 8px 0px black';
        e.currentTarget.style.transform = 'translateY(-8px) rotate(1deg)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '6px 6px 0px black';
        e.currentTarget.style.transform = 'translateY(0) rotate(0deg)';
      }}
      data-testid={`skill-card-${type}`}
    >
      {theme.art}
      <h3 className="font-serif text-3xl font-black mb-2 uppercase text-white tracking-wide">{title}</h3>
      {description && <p className="font-sans text-[#F5F0EB] font-medium text-sm pt-4 border-t border-white/20 tracking-wide">{description}</p>}
    </div>
  );
}
