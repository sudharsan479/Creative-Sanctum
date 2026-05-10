import { useState } from "react";
import { Link } from "wouter";
import { PasswordModal } from "./PasswordModal";
import { Settings } from "lucide-react";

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
      <nav className="fixed top-0 w-full z-40 bg-[#0d0d0d]/85 backdrop-blur-md border-b border-white/5" data-testid="navbar">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="font-serif text-3xl font-bold text-primary" data-testid="link-home">
            S
          </Link>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={() => scrollTo("projects")}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              data-testid="link-work"
            >
              Work
            </button>
            <button 
              onClick={() => scrollTo("contact")}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              data-testid="link-contact"
            >
              Contact
            </button>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="ml-4 opacity-30 hover:opacity-60 transition-opacity"
              data-testid="button-sanctum-access"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </nav>

      {isModalOpen && <PasswordModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
