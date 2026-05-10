import React, { useState } from 'react';

type FloatingStickerProps = {
  src: string;
  alt: string;
  size?: number | string;
  rotate?: number;
  animationDelay?: string;
  className?: string;
  style?: React.CSSProperties;
};

export function FloatingSticker({ 
  src, 
  alt, 
  size = 120, 
  rotate = -5, 
  animationDelay = '0s',
  className = '',
  style
}: FloatingStickerProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`absolute z-20 ${className}`}
      style={{
        width: size,
        height: size,
        animation: `floatUpDown 4s ease-in-out infinite alternate ${animationDelay}`,
        '--rotate': `${rotate}deg` as any,
        ...style
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover bg-white"
        style={{
          border: '3px solid black',
          boxShadow: '4px 4px 0px 0px black',
          transform: isHovered ? `rotate(${rotate + 5}deg) scale(1.05)` : `rotate(${rotate}deg)`,
          transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
      />
    </div>
  );
}
