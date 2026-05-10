import { useEffect, useRef } from "react";

export function SketchPortrait({ onClick }: { onClick?: () => void }) {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    pathRefs.current.forEach((path, i) => {
      if (path) {
        const length = path.getTotalLength();
        path.style.setProperty('--dasharray', `${length}`);
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
        path.style.animation = `drawPathFade 2.5s ease forwards ${i * 0.2}s`;
      }
    });
  }, []);

  return (
    <div className="relative w-full max-w-[400px] aspect-[4/5] mx-auto group" onClick={onClick} data-testid="sketch-portrait">
      <svg viewBox="0 0 400 500" className="w-full h-full drop-shadow-2xl" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Silhouette Head/Hair */}
        <path ref={el => pathRefs.current[0] = el} d="M150 100 C150 50, 250 50, 250 100 C270 120, 280 180, 260 220" className="text-muted-foreground opacity-50" />
        <path ref={el => pathRefs.current[1] = el} d="M150 100 C130 120, 120 180, 140 220" className="text-muted-foreground opacity-50" />
        
        {/* Face Structure Noir Shadows */}
        <path ref={el => pathRefs.current[2] = el} d="M140 220 L160 300 L200 340 L240 300 L260 220" className="text-foreground" strokeWidth="3" />
        <path ref={el => pathRefs.current[3] = el} d="M200 340 C200 360, 220 380, 250 400" className="text-foreground" />
        <path ref={el => pathRefs.current[4] = el} d="M200 340 C200 360, 180 380, 150 400" className="text-foreground" />
        
        {/* Eyes/Mask abstraction */}
        <path ref={el => pathRefs.current[5] = el} d="M160 200 L180 210 L190 200" className="text-muted-foreground" />
        <path ref={el => pathRefs.current[6] = el} d="M240 200 L220 210 L210 200" className="text-muted-foreground" />
        
        {/* Bold Noir Fill Lines */}
        <path ref={el => pathRefs.current[7] = el} d="M150 250 L190 280 M155 260 L185 285 M160 270 L180 290" className="text-muted-foreground opacity-30" />
        
        {/* Collar/Shoulders */}
        <path ref={el => pathRefs.current[8] = el} d="M150 400 L80 500" className="text-foreground" strokeWidth="4" />
        <path ref={el => pathRefs.current[9] = el} d="M250 400 L320 500" className="text-foreground" strokeWidth="4" />
        
        {/* Crimson Accent */}
        <path ref={el => pathRefs.current[10] = el} d="M240 200 L220 210 L210 200" className="text-primary cursor-pointer hover:stroke-[4px] transition-all" strokeWidth="3" />
        <path ref={el => pathRefs.current[11] = el} d="M245 420 L300 500" className="text-primary" strokeWidth="3" />
      </svg>
    </div>
  );
}
