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
        <div className="bg-[#0D0D0D]/85 backdrop-blur-md border-b border-white/10 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="font-serif text-5xl font-black text-[#E63946] relative group" data-testid="link-home">
              S
              <span className="absolute -top-1 -right-4 text-[#FFE500] text-sm animate-spin [animation-duration:3s]" style={{ animation: 'twinkle 2s infinite alternate' }}>✦</span>
            </Link>
            
            <div className="flex items-center gap-8">
              <button 
                onClick={() => scrollTo("projects")}
                className="text-sm font-bold text-white hover:text-[#FFE500] transition-colors uppercase tracking-widest"
                data-testid="link-work"
              >
                Work
              </button>
              <button 
                onClick={() => scrollTo("contact")}
                className="text-sm font-bold text-white hover:text-[#00D4FF] transition-colors uppercase tracking-widest"
                data-testid="link-contact"
              >
                Contact
              </button>
              
              <button 
                onClick={() => setIsModalOpen(true)}
                className="ml-4 opacity-50 hover:opacity-100 hover:text-[#FF6B35] transition-all transform hover:rotate-90"
                data-testid="button-sanctum-access"
              >
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <MarqueeStrip 
          text={["GRAPHIC DESIGNER", "VISUAL STORYTELLER", "CANVA", "FIGMA", "FRAMER", "BLENDER", "GOOGLE ADS", "META ADS"]}
          bgColor="#E63946"
          textColor="white"
        />
      </nav>

      {isModalOpen && <PasswordModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
