import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { SkillCard } from "@/components/SkillCard";
import { ProjectCard } from "@/components/ProjectCard";
import { MovingCharacter } from "@/components/MovingCharacter";
import { FloatingSticker } from "@/components/FloatingSticker";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import { ArrowDown } from "lucide-react";

import avatarImg from "@assets/image_1778438455430.png";
import spideyComicImg from "@assets/image_1778438621259.png";
import comicCardImg from "@assets/image_1778438655524.png";
import spideyHeadphonesImg from "@assets/image_1778438639964.png";
import luffyImg from "@assets/image_1778438583035.png";
import beanieManImg from "@assets/image_1778438541527.png";

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const [konamiSuccess] = useKonamiCode();
  const [portraitClicks, setPortraitClicks] = useState(0);
  const [lastClickTime, setLastClickTime] = useState(0);
  
  const isSpiderverseMode = konamiSuccess || portraitClicks >= 3;

  const handlePortraitClick = () => {
    const now = Date.now();
    if (now - lastClickTime < 1500) {
      const newClicks = portraitClicks + 1;
      setPortraitClicks(newClicks);
      if (newClicks >= 3) {
        setTimeout(() => setPortraitClicks(0), 5000);
      }
    } else {
      setPortraitClicks(1);
    }
    setLastClickTime(now);
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  const nameLetters = [
    { char: 'S', color: '#E63946' },
    { char: 'U', color: '#F5F0EB' },
    { char: 'D', color: '#FFE500' },
    { char: 'H', color: '#F5F0EB' },
    { char: 'A', color: '#E63946' },
    { char: 'R', color: '#00D4FF' },
    { char: 'S', color: '#F5F0EB' },
    { char: 'A', color: '#FFE500' },
    { char: 'N', color: '#E63946' }
  ];

  return (
    <div className={`min-h-screen bg-[#0D0D0D] overflow-x-hidden ${isSpiderverseMode ? 'spiderverse-mode' : ''}`}>
      <Navbar />
      <MovingCharacter />

      {isSpiderverseMode && (
        <div className="fixed top-32 left-1/2 -translate-x-1/2 bg-[#FFE500] border-4 border-black p-4 z-50 transform -rotate-3 shadow-[8px_8px_0_0_#E63946]">
          <p className="font-sans font-black text-black text-2xl tracking-tighter uppercase">Alright let's do this one last time! 🕷️</p>
        </div>
      )}

      {/* Hero Section */}
      <section className="min-h-[100dvh] pt-32 pb-20 flex flex-col md:flex-row items-center justify-center px-6 md:px-12 relative overflow-hidden bg-[#0D0D0D]">
        
        {/* Background Decorative Web */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] opacity-15 pointer-events-none">
          <svg viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="0.5">
            <circle cx="100" cy="0" r="20" />
            <circle cx="100" cy="0" r="40" />
            <circle cx="100" cy="0" r="60" />
            <circle cx="100" cy="0" r="80" />
            <circle cx="100" cy="0" r="100" />
            <path d="M100 0 L0 100" />
            <path d="M100 0 L20 100" />
            <path d="M100 0 L40 100" />
            <path d="M100 0 L60 100" />
            <path d="M100 0 L80 100" />
            <path d="M100 0 L100 100" />
          </svg>
        </div>

        {/* Floating Stars */}
        <div className="absolute top-1/4 left-1/4 text-[#FFE500] text-3xl z-0" style={{ animation: 'twinkle 2s infinite alternate' }}>✦</div>
        <div className="absolute bottom-1/3 right-1/3 text-[#00D4FF] text-2xl z-0" style={{ animation: 'twinkle 2.5s infinite alternate-reverse' }}>✦</div>
        <div className="absolute top-1/2 right-1/4 text-[#E63946] text-4xl z-0" style={{ animation: 'twinkle 1.5s infinite alternate' }}>✦</div>

        {/* Floating Stickers */}
        <FloatingSticker 
          src={spideyComicImg} 
          alt="Spider-Man Comic Art" 
          size={250} 
          rotate={8} 
          className="hidden md:block right-10 top-1/4"
        />
        
        <FloatingSticker 
          src={comicCardImg} 
          alt="Comic Card" 
          size={180} 
          rotate={-12} 
          className="hidden md:block left-10 bottom-20"
          animationDelay="1s"
        />

        <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1 mt-12 md:mt-0 relative z-10">
          <div 
            onClick={handlePortraitClick}
            className="cursor-pointer transition-transform hover:scale-105 active:scale-95"
            style={{ 
              width: '320px', height: '320px',
              borderRadius: '50%',
              border: '6px solid #E63946',
              overflow: 'hidden',
              transform: 'rotate(-5deg)',
              boxShadow: '8px 8px 0px #FFE500',
              backgroundColor: '#E63946'
            }}
          >
            <img src={avatarImg} alt="Sudharsan Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left order-1 md:order-2 z-10">
          <p className="font-sans text-[#8A8A8A] tracking-[0.3em] text-sm font-bold mb-4 uppercase">
            Designed By
          </p>
          <h1 className="font-serif text-6xl md:text-7xl lg:text-[7rem] font-black mb-6 flex flex-wrap justify-center md:justify-start leading-none">
            {nameLetters.map((l, i) => (
              <span 
                key={i} 
                className="inline-block"
                style={{
                  color: l.color,
                  animation: `bounceIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) both ${i * 0.04}s`,
                  textShadow: '3px 3px 0px rgba(0,0,0,0.6)',
                }}
              >
                {l.char}
              </span>
            ))}
          </h1>
          <p 
            className="font-sans text-xl md:text-2xl text-[#F5F0EB] max-w-md font-medium leading-relaxed mb-10" 
            style={{ animation: `fadeUp 0.7s ease both 0.7s` }}
          >
            Crafting visual identities that leave a mark.
          </p>
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-10 py-4 bg-[#E63946] text-white font-sans font-black text-xl tracking-widest uppercase border-4 border-black transition-all duration-300 hover:-translate-y-2 hover:bg-[#FF6B35]"
            style={{ 
              animation: `fadeUp 0.7s ease both 0.9s`,
              boxShadow: '8px 8px 0px #FFE500'
            }}
          >
            View My Work
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-80 z-20">
          <ArrowDown size={32} className="text-[#FFE500]" />
        </div>
      </section>

      <MarqueeStrip 
        text={["THE ARSENAL", "TOOLS OF THE CRAFT", "THE ARSENAL", "TOOLS OF THE CRAFT", "THE ARSENAL"]}
        bgColor="#FFE500"
        textColor="black"
        direction="reverse"
      />

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative">
        <FloatingSticker 
          src={beanieManImg} 
          alt="Beanie Man Sticker" 
          size={140} 
          rotate={15} 
          className="hidden lg:block -right-10 top-20"
          animationDelay="0.5s"
        />

        <div className="text-center mb-20 relative z-10">
          <h2 className="font-serif text-5xl md:text-7xl font-black mb-6 text-white uppercase" style={{ textShadow: '4px 4px 0px #E63946' }}>The Arsenal</h2>
          <p className="font-sans text-[#FFE500] text-xl font-bold tracking-widest uppercase">Tools of the craft.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          <SkillCard title="Canva" type="canva" description="Quick, colorful, massive impact." />
          <SkillCard title="Figma" type="figma" description="Pixel-perfect layout and systems." />
          <SkillCard title="Framer" type="framer" description="Motion and digital experiences." />
          <SkillCard title="Blender" type="blender" description="3D modeling and hyper-realism." />
          <SkillCard title="Google Ads" type="google-ads" description="Data-driven conversion design." />
          <SkillCard title="Meta Ads" type="meta-ads" description="Scroll-stopping social creative." />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative bg-[#0D0D0D]">
        
        <FloatingSticker 
          src={spideyHeadphonesImg} 
          alt="Spider-Man Headphones" 
          size={180} 
          rotate={-20} 
          className="hidden lg:block -left-20 top-[40%]"
          animationDelay="1.5s"
        />

        <div className="text-center mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] md:text-[250px] font-black text-[#E63946] opacity-5 pointer-events-none w-full text-center tracking-tighter">01</div>
          <h2 className="font-serif text-5xl md:text-7xl font-black mb-6 text-white uppercase relative z-10" style={{ textShadow: '4px 4px 0px #00D4FF' }}>The Reel</h2>
          <p className="font-sans text-[#00D4FF] text-xl font-bold tracking-widest uppercase relative z-10">Selected works — each frame tells a story.</p>
        </div>

        <div className="flex flex-col gap-24 relative z-10">
          <ProjectCard 
            title="NEBULA"
            category="BRANDING / VISUAL IDENTITY"
            description="A complete brand identity system for a space-exploration startup. Logo, typography system, color palette, brand guidelines, and a 60-page pitch deck in Figma. The logo mark — an abstract nebula swirl — became the centerpiece of all brand collateral."
            tools={["Figma", "Canva"]}
            type="nebula"
          />
          <ProjectCard 
            title="VERTIGO"
            category="MOTION GRAPHICS / ADVERTISING"
            description="High-energy digital ad campaign for an energy drink. 15+ animated ad variants in Framer and Blender — from 6-second bumper ads to 30-second motion spots. Neon-cyberpunk aesthetic, 2.3M impressions across Meta and Google Ads."
            tools={["Blender", "Framer", "Meta Ads", "Google Ads"]}
            type="vertigo"
            reverse
          />
          <ProjectCard 
            title="SILHOUETTE"
            category="EDITORIAL DESIGN / SOCIAL MEDIA"
            description="Seasonal fashion lookbook for a streetwear brand. 40-page editorial PDF in Canva + Instagram carousel campaign. High-contrast black-and-white with aggressive red typography, inspired by avant-garde fashion editorials."
            tools={["Canva", "Figma", "Meta Ads"]}
            type="silhouette"
          />
          <ProjectCard 
            title="ABYSS"
            category="3D DESIGN / PRODUCT RENDERING"
            description="Hyper-realistic 3D product renders for a luxury watch brand. Modeled, textured, and lit entirely in Blender using Cycles renderer. Each render: underwater, in smoke, and under studio lights — for web, print, and outdoor advertising."
            tools={["Blender", "Framer"]}
            type="abyss"
            reverse
          />
        </div>
      </section>

      <MarqueeStrip 
        text={["LET'S WORK", "MAKE IT POP", "LET'S WORK", "MAKE IT POP", "LET'S WORK"]}
        bgColor="#FF6B35"
        textColor="white"
      />

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 md:px-12 bg-[#E63946] border-y-8 border-black relative overflow-hidden">
        
        {/* Massive Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <h2 className="font-serif text-[150px] md:text-[250px] font-black text-white opacity-10 whitespace-nowrap tracking-tighter">LET'S WORK</h2>
        </div>

        {/* Decorative pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.2)_3px,transparent_3px)] bg-[size:15px_15px] pointer-events-none mix-blend-multiply opacity-50" />

        <FloatingSticker 
          src={luffyImg} 
          alt="Luffy" 
          size={280} 
          rotate={-15} 
          className="absolute -bottom-10 -right-10 opacity-80"
          style={{ mixBlendMode: 'normal' }}
        />

        <div className="max-w-4xl mx-auto text-center z-10 relative">
          <div className="inline-block bg-black text-white px-6 py-2 border-2 border-white rounded-full font-sans font-bold tracking-widest uppercase mb-12 shadow-[4px_4px_0px_white]">
            Roll Credits
          </div>
          
          <p className="font-sans text-4xl md:text-6xl font-black text-white mb-16 uppercase leading-tight tracking-tight">Let's make something<br/><span className="text-[#FFE500] drop-shadow-[4px_4px_0px_black]">unforgettable.</span></p>
          
          <a href="mailto:hello@sudharsan.design" className="inline-block font-sans text-3xl md:text-5xl lg:text-7xl text-black font-black mb-20 relative group uppercase">
            hello@sudharsan.design
            <span className="absolute -bottom-4 left-0 w-0 h-2 md:h-4 bg-white transition-all duration-500 group-hover:w-full" />
          </a>

          <div className="flex flex-wrap justify-center gap-6 mb-24">
            {['Dribbble', 'Behance', 'LinkedIn', 'Instagram'].map(social => (
              <a key={social} href="#" className="px-6 py-3 border-4 border-black bg-white text-black font-sans font-black uppercase tracking-widest text-sm relative group hover:-translate-y-2 transition-transform shadow-[4px_4px_0px_black] hover:shadow-[8px_8px_0px_black]">
                {social}
              </a>
            ))}
          </div>

          <p className="text-black font-bold text-lg font-sans tracking-widest uppercase">© Sudharsan 2025</p>
        </div>
      </section>
    </div>
  );
}
