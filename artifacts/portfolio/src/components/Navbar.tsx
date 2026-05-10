import { useState } from "react";
import { Link } from "wouter";
import { PasswordModal } from "./PasswordModal";
import { Settings } from "lucide-react";
import { MarqueeStrip } from "./MarqueeStrip";

export function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-40" data-testid="navbar">
        <div className="bg-[#0A0A0A]/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="font-serif text-4xl font-black text-white" data-testid="link-home">
              S.
            </Link>
            
            <div className="flex items-center gap-6">
              <button 
                onClick={() => scrollTo("projects")}
                className="font-sans font-bold text-white hover:text-[#E63946] transition-colors uppercase tracking-widest text-sm"
                data-testid="link-work"
              >
                WORK
              </button>
              <span className="text-[#E63946] text-xs">✦</span>
              <button 
                onClick={() => scrollTo("contact")}
                className="font-sans font-bold text-white hover:text-[#00D4FF] transition-colors uppercase tracking-widest text-sm"
                data-testid="link-contact"
              >
                CONTACT
              </button>
              
              <button 
                onClick={() => setIsModalOpen(true)}
                className="ml-4 opacity-25 hover:opacity-60 transition-opacity"
                data-testid="button-sanctum-access"
              >
                <Settings size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div>
        
        <MarqueeStrip 
          text={["GRAPHIC DESIGNER", "VISUAL STORYTELLER", "FIGMA", "FRAMER", "BLENDER", "CANVA", "GOOGLE ADS", "META ADS"]}
          bgColor="#E63946"
          textColor="white"
        />
      </nav>

      {isModalOpen && <PasswordModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
