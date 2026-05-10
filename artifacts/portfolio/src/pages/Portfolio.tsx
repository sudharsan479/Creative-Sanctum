import { useState } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { SkillCard } from "@/components/SkillCard";
import { ProjectCard } from "@/components/ProjectCard";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import { ArrowDown } from "lucide-react";

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const [konamiSuccess] = useKonamiCode();

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className={`min-h-screen bg-[#0A0A0A] overflow-x-hidden ${konamiSuccess ? 'spiderverse-mode' : ''}`}>
      <Navbar />

      {konamiSuccess && (
        <div className="fixed top-32 left-1/2 -translate-x-1/2 bg-[#FFE500] border-4 border-black p-4 z-50 transform -rotate-2 shadow-[8px_8px_0_0_black]">
          {/* Web corner */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-black" />
          <p className="font-sans font-black text-black text-2xl tracking-tighter uppercase">ANYONE CAN WEAR THE MASK</p>
        </div>
      )}

      {/* Hero Section */}
      <section className="min-h-[100dvh] pt-32 pb-20 flex flex-col items-center justify-center px-6 relative overflow-hidden bg-[#0A0A0A]">
        
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border-4 border-[#E63946] opacity-15 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 border-4 border-[#00D4FF] opacity-15 rotate-45 animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-[#FFE500] opacity-10 rounded-lg animate-[floatY_4s_ease-in-out_infinite]" />
          
          <div className="absolute top-[10%] right-[-5%] text-[25vw] font-serif font-black text-transparent leading-none" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.03)' }}>
            01
          </div>
        </div>

        <div className="flex flex-col items-center text-center z-10 w-full max-w-5xl">
          <div className="border-2 border-[#E63946] rounded-full px-6 py-2 mb-12">
            <span className="font-sans font-bold text-white text-xs tracking-widest uppercase">AVAILABLE FOR WORK ✦ 2025</span>
          </div>

          <h1 className="font-serif font-black text-white text-[12vw] md:text-[8vw] leading-[0.8] mb-8 flex flex-col items-center">
            <span className="tracking-tighter">CRAFTING</span>
            <span className="text-transparent" style={{ WebkitTextStroke: '3px white' }}>VISUAL</span>
            <span className="text-[#E63946] tracking-tighter">IDENTITIES</span>
          </h1>

          <p className="font-sans text-[#8A8A8A] text-lg md:text-xl font-medium tracking-wide mb-16">
            Sudharsan — Graphic Designer
          </p>

          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#E63946] text-white font-sans font-black text-xl px-12 py-5 uppercase tracking-widest border-4 border-black hover:-translate-y-1 transition-transform"
            style={{ boxShadow: '6px 6px 0px #FFE500' }}
          >
            VIEW WORK →
          </button>
        </div>

        <div className="absolute bottom-10 flex flex-col items-center opacity-50">
          <span className="font-sans font-bold text-white text-xs tracking-widest uppercase mb-4 origin-bottom" style={{ writingMode: 'vertical-rl' }}>SCROLL</span>
          <ArrowDown size={20} className="text-white" />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 max-w-7xl mx-auto relative bg-[#0A0A0A]">
        <div className="absolute top-10 left-10 text-[20vw] font-serif font-black text-transparent leading-none pointer-events-none z-0" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.03)' }}>
          02
        </div>

        <div className="relative z-10 mb-20">
          <h2 className="font-serif text-6xl md:text-[6rem] font-black text-white uppercase tracking-tighter">
            THE ARSENAL
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          <SkillCard title="Canva" type="canva" />
          <SkillCard title="Figma" type="figma" />
          <SkillCard title="Framer" type="framer" />
          <SkillCard title="Blender" type="blender" />
          <SkillCard title="Google Ads" type="google-ads" />
          <SkillCard title="Meta Ads" type="meta-ads" />
        </div>
      </section>

      <MarqueeStrip 
        text={["THE REEL", "SELECTED WORKS", "THE REEL", "SELECTED WORKS"]}
        bgColor="#FFE500"
        textColor="black"
        direction="reverse"
      />

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 max-w-6xl mx-auto relative bg-[#0A0A0A]">
        <div className="absolute top-10 right-10 text-[20vw] font-serif font-black text-transparent leading-none pointer-events-none z-0" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.03)' }}>
          03
        </div>

        <div className="relative z-10 mb-24">
          <h2 className="font-serif text-6xl md:text-[6rem] font-black text-white uppercase tracking-tighter">
            THE REEL
          </h2>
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

      {/* Contact Section */}
      <section id="contact" className="py-40 px-6 bg-black border-t-4 border-white/10 relative overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[30vw] font-serif font-black text-transparent leading-none pointer-events-none z-0" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.02)' }}>
          05
        </div>

        <div className="max-w-5xl mx-auto text-center z-10 relative">
          <h2 className="font-sans font-bold text-white text-sm tracking-widest uppercase mb-16 border-b-2 border-white/20 pb-4 inline-block">
            ROLL CREDITS
          </h2>
          
          <div className="mb-20">
            <p className="font-serif text-5xl md:text-7xl lg:text-[7rem] text-white font-black leading-tight tracking-tighter">
              Let's make something
            </p>
            <p className="font-serif text-5xl md:text-7xl lg:text-[7rem] text-[#E63946] font-black italic leading-tight tracking-tighter">
              unforgettable.
            </p>
          </div>
          
          <a href="mailto:hello@sudharsan.design" className="inline-block font-sans text-2xl md:text-5xl lg:text-[4rem] text-[#E63946] font-black mb-24 relative group uppercase tracking-tighter">
            hello@sudharsan.design
            <span className="absolute -bottom-4 left-0 w-0 h-2 bg-[#E63946] transition-all duration-500 group-hover:w-full" />
          </a>

          <div className="flex flex-wrap justify-center gap-8 mb-32">
            {['Dribbble', 'Behance', 'LinkedIn', 'Instagram'].map(social => (
              <a key={social} href="#" className="text-white font-sans font-bold uppercase tracking-widest text-sm relative group">
                {social}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <p className="text-[#8A8A8A] font-medium text-sm font-sans tracking-widest uppercase">© 2025 Sudharsan. Designed with intent.</p>
        </div>
      </section>
    </div>
  );
}
