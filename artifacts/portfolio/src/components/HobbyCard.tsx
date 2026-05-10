type HobbyProps = {
  title: string;
  theme: 'spiderman' | 'minecraft' | 'onepiece' | 'naruto';
  description: string;
};

export function HobbyCard({ title, theme, description }: HobbyProps) {
  const getThemeStyles = () => {
    switch (theme) {
      case 'spiderman':
        return {
          wrapper: "border-primary/30 bg-[#110505] hover:border-primary",
          bg: <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,57,70,0.1)_0%,transparent_70%)]" />,
          decor: (
            <>
              <div className="absolute top-0 right-0 w-16 h-16 opacity-20 pointer-events-none">
                <svg viewBox="0 0 100 100" stroke="var(--primary)" strokeWidth="2" fill="none">
                  <path d="M0,0 L100,100 M20,0 L100,80 M40,0 L100,60 M60,0 L100,40 M80,0 L100,20" />
                  <path d="M100,0 L0,100 M100,20 L20,100 M100,40 L40,100 M100,60 L60,100 M100,80 L80,100" />
                </svg>
              </div>
            </>
          ),
          headerFont: "font-sans font-black uppercase tracking-tighter text-white"
        };
      case 'minecraft':
        return {
          wrapper: "border-[#4A5D23]/40 bg-[#1a1c14] hover:border-[#4A5D23]",
          bg: <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(45deg, rgba(74,93,35,0.05) 25%, transparent 25%, transparent 75%, rgba(74,93,35,0.05) 75%, rgba(74,93,35,0.05)), linear-gradient(45deg, rgba(74,93,35,0.05) 25%, transparent 25%, transparent 75%, rgba(74,93,35,0.05) 75%, rgba(74,93,35,0.05))', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }} />,
          decor: <div className="absolute top-4 right-4 w-4 h-4 bg-[#769b3b] shadow-[4px_0_0_#5d7a2f,0_4px_0_#3e521f]" />,
          headerFont: "font-mono font-bold text-white tracking-widest"
        };
      case 'onepiece':
        return {
          wrapper: "border-[#4A90E2]/30 bg-[#0a1520] hover:border-[#4A90E2]",
          bg: (
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 bottom-0 left-1/3 w-[1px] bg-[#4A90E2]" />
              <div className="absolute top-0 bottom-0 left-2/3 w-[1px] bg-[#4A90E2]" />
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-[#4A90E2]" />
            </div>
          ),
          decor: (
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-[#4A90E2]/40 flex items-center justify-center">
              <div className="w-1 h-full bg-[#4A90E2]/40 absolute" />
              <div className="h-1 w-full bg-[#4A90E2]/40 absolute" />
            </div>
          ),
          headerFont: "font-serif font-bold text-[#E63946] italic"
        };
      case 'naruto':
        return {
          wrapper: "border-[#FF8C00]/30 bg-[#1a1205] hover:border-[#FF8C00]",
          bg: <div className="absolute inset-0 bg-[#FF8C00]/5" />,
          decor: (
            <div className="absolute top-4 right-4 w-10 h-10 opacity-30">
              <svg viewBox="0 0 100 100" stroke="#FF8C00" strokeWidth="6" fill="none">
                <path d="M50,20 C80,20 80,80 50,80 C20,80 20,40 50,40 C70,40 70,60 50,60 C40,60 40,50 50,50" />
              </svg>
            </div>
          ),
          headerFont: "font-serif text-white tracking-wide"
        };
    }
  };

  const style = getThemeStyles();

  return (
    <div className={`relative p-8 rounded-xl border transition-all duration-300 overflow-hidden group ${style.wrapper}`} data-testid={`hobby-card-${theme}`}>
      {style.bg}
      {style.decor}
      <div className="relative z-10">
        <h3 className={`text-2xl mb-3 transition-transform duration-300 group-hover:translate-x-2 ${style.headerFont}`}>{title}</h3>
        <p className="text-muted-foreground font-sans leading-relaxed text-sm">{description}</p>
      </div>
    </div>
  );
}
