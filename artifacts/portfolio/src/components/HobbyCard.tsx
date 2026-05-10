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
          bannerColor: "bg-[#E63946]",
          bannerText: "THE DAILY BUGLE",
          issue: "ISSUE #01",
          art: (
            <div className="w-24 h-24 relative mx-auto my-6">
              <div className="absolute inset-0 border-8 border-black rounded bg-white flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-black rounded-full" />
                <div className="absolute top-2 right-2 w-3 h-3 bg-black rounded-full" />
              </div>
            </div>
          )
        };
      case 'minecraft':
        return {
          bannerColor: "bg-[#FFE500]",
          bannerText: "PIXEL WARRIOR",
          issue: "ISSUE #02",
          art: (
            <div className="w-32 h-20 relative mx-auto my-8 border-8 border-black rounded-[1rem] bg-white flex items-center justify-between px-4">
              <div className="w-6 h-6 border-4 border-black rounded-full bg-[#1A1A1A]" />
              <div className="flex gap-2">
                <div className="w-4 h-4 rounded-full bg-[#E63946] border-2 border-black" />
                <div className="w-4 h-4 rounded-full bg-[#00D4FF] border-2 border-black" />
              </div>
            </div>
          )
        };
      case 'onepiece':
        return {
          bannerColor: "bg-[#003DA5]",
          bannerText: "ADVENTURES ACROSS THE MULTIVERSE",
          issue: "ISSUE #03",
          art: (
            <div className="w-24 h-24 relative mx-auto my-6 border-8 border-black rounded-full bg-white flex items-center justify-center">
              <div className="w-16 h-2 bg-black absolute transform rotate-45" />
              <div className="w-16 h-2 bg-black absolute transform -rotate-45" />
              <div className="w-4 h-4 bg-[#E63946] rounded-full border-2 border-black z-10" />
            </div>
          )
        };
      case 'naruto':
        return {
          bannerColor: "bg-white",
          bannerText: "SKETCH CHRONICLES",
          issue: "ISSUE #04",
          art: (
            <div className="w-8 h-32 relative mx-auto my-4 border-4 border-black bg-[#FFE500] rotate-12">
              <div className="absolute -top-6 left-[-4px] w-0 h-0 border-l-[16px] border-l-transparent border-b-[20px] border-b-[#E63946] border-r-[16px] border-r-transparent origin-bottom" />
              <div className="absolute top-0 w-full h-4 border-b-4 border-black bg-white" />
            </div>
          )
        };
    }
  };

  const style = getThemeStyles();

  return (
    <div className="bg-[#FFFFFF] border-4 border-black shadow-[8px_8px_0_black] flex flex-col hover:-translate-y-2 hover:rotate-1 transition-all duration-300" data-testid={`hobby-card-${theme}`}>
      {/* Comic Book Top Strip */}
      <div className={`${style.bannerColor} border-b-4 border-black px-4 py-2 flex justify-between items-center`}>
        <span className={`font-sans font-black tracking-widest text-xs uppercase ${theme === 'naruto' || theme === 'minecraft' ? 'text-black' : 'text-white'}`}>
          {style.bannerText}
        </span>
        <span className={`font-sans font-bold tracking-widest text-xs border-2 px-2 py-0.5 ${theme === 'naruto' || theme === 'minecraft' ? 'border-black text-black' : 'border-white text-white'}`}>
          {style.issue}
        </span>
      </div>
      
      {/* Content Area */}
      <div className="p-8 text-center flex-1 flex flex-col items-center">
        {style.art}
        <h3 className="font-serif text-3xl font-black text-black uppercase mb-4 tracking-wide">{title}</h3>
        <p className="font-sans text-black font-medium tracking-wide border-t-2 border-black/10 pt-4 leading-relaxed mt-auto">
          {description}
        </p>
      </div>
    </div>
  );
}
