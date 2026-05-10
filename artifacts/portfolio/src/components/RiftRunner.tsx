import { useEffect, useRef, useState } from 'react';

type FormType = 'spiderman' | 'ironman' | 'naruto';

export function RiftRunner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('riftrunner_highscore');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let frames = 0;
    
    // Game State
    const player = {
      x: 50,
      y: 200,
      width: 20,
      height: 40,
      dy: 0,
      jumpForce: -12,
      gravity: 0.6,
      grounded: false,
      jumps: 0,
      maxJumps: 2,
      form: 'spiderman' as FormType,
      formTimer: 0
    };

    const forms: FormType[] = ['spiderman', 'ironman', 'naruto'];
    
    let obstacles: any[] = [];
    let orbs: any[] = [];
    let currentScore = 0;

    const groundY = canvas.height - 50;

    const spawnObstacle = () => {
      const type = Math.random() > 0.5 ? 'green' : (Math.random() > 0.5 ? 'brown' : 'darkred');
      const colors = { green: '#00D4FF', brown: '#E63946', darkred: '#003DA5' };
      
      obstacles.push({
        x: canvas.width,
        y: groundY - (Math.random() * 40 + 20),
        width: Math.random() * 20 + 20,
        height: Math.random() * 40 + 20,
        color: colors[type as keyof typeof colors],
        speed: 5 + Math.random() * 2
      });
    };

    const spawnOrb = () => {
      orbs.push({
        x: canvas.width,
        y: groundY - 60 - Math.random() * 80,
        radius: 8,
        speed: 4
      });
    };

    const handleInput = (e: KeyboardEvent | TouchEvent | MouseEvent) => {
      if ((e.type === 'keydown' && (e as KeyboardEvent).code === 'Space') || e.type === 'mousedown' || e.type === 'touchstart') {
        if (player.jumps < player.maxJumps) {
          player.dy = player.jumpForce;
          player.grounded = false;
          player.jumps++;
        }
      }
    };

    window.addEventListener('keydown', handleInput);
    canvas.addEventListener('mousedown', handleInput);
    canvas.addEventListener('touchstart', handleInput);

    const update = () => {
      frames++;
      currentScore += 0.1;
      setScore(Math.floor(currentScore));

      // Player Physics
      player.dy += player.gravity;
      player.y += player.dy;

      if (player.y + player.height >= groundY) {
        player.y = groundY - player.height;
        player.dy = 0;
        player.grounded = true;
        player.jumps = 0;
      }

      // Form switching
      player.formTimer++;
      if (player.formTimer > 600) {
        player.form = forms[Math.floor(Math.random() * forms.length)];
        player.formTimer = 0;
      }

      // Spawn
      if (frames % 120 === 0) spawnObstacle();
      if (frames % 180 === 0) spawnOrb();

      // Update Obstacles
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.x -= obs.speed;

        // Collision
        if (
          player.x < obs.x + obs.width &&
          player.x + player.width > obs.x &&
          player.y < obs.y + obs.height &&
          player.y + player.height > obs.y
        ) {
          setIsPlaying(false);
          setIsGameOver(true);
          if (Math.floor(currentScore) > highScore) {
            setHighScore(Math.floor(currentScore));
            localStorage.setItem('riftrunner_highscore', Math.floor(currentScore).toString());
          }
          return;
        }

        if (obs.x + obs.width < 0) obstacles.splice(i, 1);
      }

      // Update Orbs
      for (let i = orbs.length - 1; i >= 0; i--) {
        const orb = orbs[i];
        orb.x -= orb.speed;

        const dx = (player.x + player.width/2) - orb.x;
        const dy = (player.y + player.height/2) - orb.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < orb.radius + Math.max(player.width, player.height)/2) {
          currentScore += 10;
          orbs.splice(i, 1);
        } else if (orb.x + orb.radius < 0) {
          orbs.splice(i, 1);
        }
      }
    };

    const draw = () => {
      ctx.fillStyle = '#0A0A14';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Parallax web lines
      ctx.strokeStyle = 'rgba(192,192,192,0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo((frames * 0.5) % canvas.width - canvas.width, 100);
      ctx.lineTo(canvas.width, 100);
      ctx.stroke();

      // Ground
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
      ctx.strokeStyle = '#E63946';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(canvas.width, groundY);
      ctx.stroke();

      // Obstacles
      obstacles.forEach(obs => {
        ctx.fillStyle = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        ctx.strokeStyle = '#000';
        ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);
      });

      // Orbs
      orbs.forEach(orb => {
        ctx.fillStyle = '#FFE500';
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.stroke();
      });

      // Player
      if (player.form === 'spiderman') {
        ctx.fillStyle = '#E63946';
      } else if (player.form === 'ironman') {
        ctx.fillStyle = '#FFE500';
      } else {
        ctx.fillStyle = '#FF6B35';
      }
      ctx.fillRect(player.x, player.y, player.width, player.height);
      ctx.strokeStyle = '#000';
      ctx.strokeRect(player.x, player.y, player.width, player.height);
    };

    const loop = () => {
      if (!document.hidden) {
        update();
        draw();
      }
      if (isPlaying) {
        animationId = requestAnimationFrame(loop);
      }
    };

    animationId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('keydown', handleInput);
      canvas.removeEventListener('mousedown', handleInput);
      canvas.removeEventListener('touchstart', handleInput);
    };
  }, [isPlaying]);

  return (
    <div className="w-full relative bg-[#0A0A14]" data-testid="rift-runner-game">
      <div className="absolute top-4 left-4 flex justify-between w-[calc(100%-32px)] text-sm font-sans font-bold text-white z-10 pointer-events-none uppercase tracking-widest">
        <div className="bg-black border-2 border-white px-2 py-1">SCORE: {score}</div>
        <div className="bg-black border-2 border-white px-2 py-1">HIGH: {highScore}</div>
      </div>
      
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={300} 
        className="w-full block bg-[#0A0A14] cursor-pointer"
      />

      {!isPlaying && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center">
          {isGameOver ? (
            <>
              <h3 className="font-serif text-4xl text-[#E63946] font-black uppercase mb-2 text-center" style={{ textShadow: '2px 2px 0px black' }}>GAME OVER</h3>
              <p className="text-white mb-6 font-sans font-bold text-xl uppercase tracking-widest">SCORE: {score}</p>
              <button 
                onClick={() => { setIsGameOver(false); setScore(0); setIsPlaying(true); }}
                className="px-6 py-3 bg-[#FFE500] text-black font-sans font-black tracking-widest uppercase border-4 border-black shadow-[4px_4px_0px_#E63946] hover:-translate-y-1 transition-transform"
              >
                PLAY AGAIN
              </button>
            </>
          ) : (
            <button 
              onClick={() => setIsPlaying(true)}
              className="px-6 py-3 bg-white text-black font-sans font-black tracking-widest uppercase border-4 border-black shadow-[4px_4px_0px_#E63946] hover:-translate-y-1 transition-transform"
            >
              CLICK TO RUN
            </button>
          )}
        </div>
      )}
    </div>
  );
}
