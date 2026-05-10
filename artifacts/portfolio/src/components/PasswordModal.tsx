import { useState } from "react";
import { useLocation } from "wouter";

export function PasswordModal({ onClose }: { onClose: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "4796") {
      sessionStorage.setItem("sanctum_auth", "true");
      onClose();
      setLocation("/sanctum");
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setPassword("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(230,57,70,0.2)_2px,transparent_2px)] bg-[size:10px_10px] pointer-events-none" />
      
      <div className="bg-[#0A0A14] w-full max-w-sm relative border-4 border-black shadow-[12px_12px_0px_black] group" onClick={e => e.stopPropagation()}>
        {/* Web corners */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white/30" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white/30" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white/30" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white/30" />

        <div className="bg-[#E63946] border-b-4 border-black p-4 text-center">
          <h2 className="font-sans font-black text-white text-xl tracking-widest uppercase">ACCESS REQUIRED</h2>
        </div>
        
        <div className="p-8">
          <h3 className="font-serif text-3xl mb-6 text-center text-[#E63946] font-bold">ACCESS CODE</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`bg-black border-4 ${error ? 'border-[#E63946] animate-[comicShake_0.2s_ease-in-out_2]' : 'border-white/20'} text-white text-center text-3xl tracking-[0.5em] p-4 focus:outline-none focus:border-[#E63946] font-mono w-full`}
              placeholder="••••"
              autoFocus
              data-testid="input-password"
            />
            {error && <p className="text-[#E63946] text-center font-bold font-sans uppercase tracking-widest text-sm">ACCESS DENIED</p>}
            <button
              type="submit"
              className="bg-[#E63946] text-white font-sans font-black text-xl uppercase tracking-widest py-4 border-4 border-black shadow-[6px_6px_0px_#FFE500] hover:-translate-y-1 transition-transform w-full"
              data-testid="button-submit-password"
            >
              ENTER
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
