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
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-[#1a1a1a] p-8 rounded-lg border border-white/10 w-full max-w-sm"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="font-serif text-2xl mb-6 text-center tracking-widest text-foreground">ACCESS CODE</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`bg-[#0d0d0d] border ${error ? 'border-primary animate-shake' : 'border-white/20'} rounded px-4 py-3 text-center text-xl tracking-widest focus:outline-none focus:border-primary transition-colors`}
            placeholder="••••"
            autoFocus
            data-testid="input-password"
          />
          {error && <p className="text-primary text-xs text-center font-bold tracking-widest">ACCESS DENIED</p>}
          <button
            type="submit"
            className="bg-primary text-primary-foreground font-bold tracking-widest py-3 rounded hover:bg-primary/90 transition-colors"
            data-testid="button-submit-password"
          >
            ENTER
          </button>
        </form>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
}
