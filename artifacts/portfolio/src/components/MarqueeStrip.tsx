import React from 'react';

type MarqueeStripProps = {
  text: string[];
  bgColor?: string;
  textColor?: string;
  direction?: 'normal' | 'reverse';
  className?: string;
};

export function MarqueeStrip({ 
  text, 
  bgColor = '#E63946', 
  textColor = 'white', 
  direction = 'normal',
  className = ''
}: MarqueeStripProps) {
  const content = text.join(' ✦ ');
  return (
    <div 
      className={`w-full overflow-hidden border-y-2 border-black py-2 ${className}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div 
        className="marquee-track font-sans font-bold text-sm tracking-widest uppercase flex w-[200%]"
        style={{ animationDirection: direction }}
      >
        <div className="flex-1 flex justify-around whitespace-nowrap px-4">
          <span>{content}</span>
        </div>
        <div className="flex-1 flex justify-around whitespace-nowrap px-4">
          <span>{content}</span>
        </div>
      </div>
    </div>
  );
}
