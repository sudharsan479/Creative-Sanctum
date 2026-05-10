export function MarqueeStrip({ 
  text, 
  bgColor = '#E63946', 
  textColor = 'white', 
  direction = 'normal',
  className = ''
}: { 
  text: string[]; 
  bgColor?: string; 
  textColor?: string; 
  direction?: 'normal' | 'reverse'; 
  className?: string; 
}) {
  const content = text.join(' ✦ ');
  return (
    <div 
      className={`w-full overflow-hidden border-y-2 border-black py-2 ${className}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div 
        className="font-sans font-bold text-sm tracking-widest uppercase flex w-max"
        style={{ animation: direction === 'normal' ? 'marquee 25s linear infinite' : 'marqueeReverse 25s linear infinite' }}
      >
        <div className="flex-1 flex justify-around whitespace-nowrap px-4">
          <span>{content} ✦ </span>
        </div>
        <div className="flex-1 flex justify-around whitespace-nowrap px-4">
          <span>{content} ✦ </span>
        </div>
        <div className="flex-1 flex justify-around whitespace-nowrap px-4">
          <span>{content} ✦ </span>
        </div>
      </div>
    </div>
  );
}
