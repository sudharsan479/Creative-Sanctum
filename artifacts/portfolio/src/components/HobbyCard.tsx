import spideyStampImg from "@assets/image_1778438668148.png";
import gamingControllerImg from "@assets/image_1778438351304.png";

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
          wrapper: "border-[#E63946] bg-[#0a0a0a]",
          shadow: "shadow-[8px_8px_0_#E63946]",
          bg: <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(230,57,70,0.4)_2px,transparent_2px)] bg-[size:10px_10px] opacity-30 mix-blend-overlay" />,
          decor: (
            <div className="absolute top-0 right-0 w-32 h-32 opacity-50 pointer-events-none">
              <svg viewBox="0 0 100 100" stroke="#E63946" strokeWidth="4" fill="none">
                <path d="M0,0 L100,100 M20,0 L100,80 M40,0 L100,60 M60,0 L100,40 M80,0 L100,20" />
                <path d="M100,0 L0,100 M100,20 L20,100 M100,40 L40,100 M100,60 L60,100 M100,80 L80,100" />
              </svg>
            </div>
          ),
          extraSticker: (
            <img 
              src={spideyStampImg} 
              alt="Spider-Man Stamp" 
              className="absolute -top-6 -right-6 w-24 h-24 object-contain rounded-full border-4 border-black shadow-[4px_4px_0_black]"
              style={{ transform: 'rotate(15deg)' }}
            />
          ),
          headerColor: "text-[#E63946]"
        };
      case 'minecraft':
        return {
          wrapper: "border-[#A8FF3E] bg-[#1a1a1a]",
          shadow: "shadow-[8px_8px_0_#A8FF3E]",
          bg: <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSJyZ2JhKDE2OCwyNTUsNjIsMC4xKSIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSJyZ2JhKDE2OCwyNTUsNjIsMC4xKSIvPjwvc3ZnPg==')] bg-repeat" />,
          decor: <div className="absolute top-6 right-6 w-8 h-8 bg-[#A8FF3E] border-4 border-black shadow-[4px_4px_0_black]" />,
          extraSticker: (
            <img 
              src={gamingControllerImg} 
              alt="Gaming Controller" 
              className="absolute -bottom-6 -right-6 w-32 h-32 object-contain"
              style={{ transform: 'rotate(-10deg)', filter: 'drop-shadow(4px 4px 0px black)' }}
            />
          ),
          headerColor: "text-[#A8FF3E]"
        };
      case 'onepiece':
        return {
          wrapper: "border-[#00D4FF] bg-[#0a0a0a]",
          shadow: "shadow-[8px_8px_0_#00D4FF]",
          bg: (
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 bottom-0 left-1/3 w-2 bg-[#00D4FF]" />
              <div className="absolute top-0 bottom-0 left-2/3 w-2 bg-[#00D4FF]" />
              <div className="absolute left-0 right-0 top-1/2 h-2 bg-[#00D4FF]" />
            </div>
          ),
          decor: (
            <div className="absolute top-6 right-6 w-12 h-12 rounded-full border-4 border-[#00D4FF] bg-black flex items-center justify-center shadow-[4px_4px_0_black]">
              <div className="w-2 h-full bg-[#00D4FF] absolute" />
              <div className="h-2 w-full bg-[#00D4FF] absolute" />
            </div>
          ),
          headerColor: "text-[#00D4FF]"
        };
      case 'naruto':
        return {
          wrapper: "border-[#FF6B35] bg-[#1a1a1a]",
          shadow: "shadow-[8px_8px_0_#FF6B35]",
          bg: <div className="absolute inset-0 bg-[#FF6B35] opacity-10" />,
          decor: (
            <div className="absolute top-6 right-6 w-16 h-16 opacity-80">
              <svg viewBox="0 0 100 100" stroke="#FF6B35" strokeWidth="8" fill="none">
                <path d="M50,20 C80,20 80,80 50,80 C20,80 20,40 50,40 C70,40 70,60 50,60 C40,60 40,50 50,50" />
              </svg>
            </div>
          ),
          headerColor: "text-[#FF6B35]"
        };
    }
  };

  const style = getThemeStyles();

  return (
    <div className={`relative p-10 border-4 transition-all duration-300 overflow-hidden group ${style.wrapper} ${style.shadow} hover:-translate-y-2 hover:rotate-1 bg-white`} data-testid={`hobby-card-${theme}`}>
      <div className="absolute inset-0 bg-black mix-blend-multiply" />
      {style.bg}
      {style.decor}
      <div className="relative z-10">
        <h3 className={`font-serif text-4xl font-black mb-4 uppercase transition-transform duration-300 group-hover:translate-x-2 ${style.headerColor}`} style={{ textShadow: '2px 2px 0px black' }}>{title}</h3>
        <p className="text-white font-sans font-bold leading-relaxed text-lg tracking-wide bg-black/50 p-2 inline-block border-l-4 border-white">{description}</p>
      </div>
    </div>
  );
}
