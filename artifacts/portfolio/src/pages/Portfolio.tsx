import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { SketchPortrait } from "@/components/SketchPortrait";
import { SkillCard } from "@/components/SkillCard";
import { ProjectCard } from "@/components/ProjectCard";
import { MovingCharacter } from "@/components/MovingCharacter";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import { ArrowDown } from "lucide-react";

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

  return (
    <div className={`min-h-screen ${isSpiderverseMode ? 'spiderverse-mode' : ''}`}>
      <Navbar />
      <MovingCharacter />

      {isSpiderverseMode && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-white border-4 border-black p-4 z-50 transform -rotate-3 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
          <p className="font-sans font-black text-black text-xl tracking-tighter">YOU FOUND IT! 🕷️</p>
        </div>
      )}

      {/* Hero Section */}
      <section className="min-h-[100dvh] pt-20 flex flex-col md:flex-row items-center justify-center px-6 md:px-12 relative overflow-hidden bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)]">
        <div className="w-full md:w-1/2 flex justify-center order-2 md:order-1 mt-10 md:mt-0">
          <SketchPortrait onClick={handlePortraitClick} />
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left order-1 md:order-2 z-10">
          <p className="font-sans text-muted-foreground tracking-[0.3em] text-xs font-medium mb-6 uppercase">Graphic Designer & Visual Storyteller</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black text-foreground mb-6 flex flex-wrap justify-center md:justify-start">
            {Array.from("Sudharsan").map((letter, i) => (
              <span 
                key={i} 
                className="opacity-0 translate-y-4"
                style={{
                  animation: `fadeUp 0.5s ease forwards ${0.5 + i * 0.05}s`
                }}
              >
                {letter}
              </span>
            ))}
          </h1>
          <p className="font-sans text-lg md:text-xl text-foreground max-w-md font-light leading-relaxed mb-10 opacity-0 translate-y-4" style={{ animation: `fadeUp 0.8s ease forwards 1s` }}>
            Crafting visual identities that leave a mark.
          </p>
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 border border-primary text-primary font-sans font-medium tracking-wide hover:bg-primary hover:text-primary-foreground transition-all duration-300 opacity-0 translate-y-4"
            style={{ animation: `fadeUp 0.8s ease forwards 1.2s` }}
          >
            View My Work
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <ArrowDown size={24} className="text-muted-foreground" />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">The Arsenal</h2>
          <p className="font-sans text-muted-foreground text-lg">Tools of the craft.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkillCard title="Canva" type="canva" />
          <SkillCard title="Figma" type="figma" />
          <SkillCard title="Framer" type="framer" />
          <SkillCard title="Blender" type="blender" />
          <SkillCard title="Google Ads" type="google-ads" />
          <SkillCard title="Meta Ads" type="meta-ads" />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">The Reel</h2>
          <p className="font-sans text-muted-foreground text-lg">Selected works — each frame tells a story.</p>
        </div>

        <div className="flex flex-col gap-12 md:gap-24">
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

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 md:px-12 border-t border-white/5 bg-[#0a0a0a] relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center z-10 relative">
          <h2 className="font-serif text-3xl font-bold text-muted-foreground mb-8">Roll Credits</h2>
          <p className="font-sans text-3xl md:text-5xl font-light text-foreground mb-12">Let's make something unforgettable.</p>
          
          <a href="mailto:hello@sudharsan.design" className="inline-block font-serif text-3xl md:text-6xl text-primary font-bold mb-16 relative group">
            hello@sudharsan.design
            <span className="absolute -bottom-2 left-0 w-0 h-1 bg-primary transition-all duration-300 group-hover:w-full" />
          </a>

          <div className="flex justify-center gap-8 mb-24">
            {['Dribbble', 'Behance', 'LinkedIn', 'Instagram'].map(social => (
              <a key={social} href="#" className="text-muted-foreground hover:text-foreground font-sans uppercase tracking-widest text-sm relative group">
                {social}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <p className="text-muted-foreground text-sm font-sans tracking-wide">© Sudharsan 2025</p>
        </div>

        {/* Kratos Easter Egg */}
        <div className="absolute bottom-4 right-4 opacity-[0.08] pointer-events-none">
          <svg width="40" height="60" viewBox="0 0 40 60" fill="currentColor">
            <path d="M20 10 C25 10 25 20 20 20 C15 20 15 10 20 10" />
            <path d="M15 20 L25 20 L30 40 L10 40 Z" />
            <path d="M30 25 L40 15 M40 10 L40 20 M35 15 L45 15" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
