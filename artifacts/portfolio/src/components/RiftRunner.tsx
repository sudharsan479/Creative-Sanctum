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
      const colors = { green: '#4A5D23', brown: '#8B4513', darkred: '#8B0000' };
      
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
      if (player.formTimer > 600) { // ~10 seconds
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

        // Collection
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
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Background parallax lines
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect((frames * 0.5) % canvas.width - canvas.width, 100, canvas.width, 2);
      ctx.fillRect((frames * 0.5) % canvas.width, 100, canvas.width, 2);
      ctx.fillStyle = '#222';
      ctx.fillRect((frames * 1.5) % canvas.width - canvas.width, 50, canvas.width, 1);
      ctx.fillRect((frames * 1.5) % canvas.width, 50, canvas.width, 1);

      // Ground
      ctx.fillStyle = '#222';
      ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
      ctx.strokeStyle = '#444';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(canvas.width, groundY);
      ctx.stroke();

      // Obstacles
      obstacles.forEach(obs => {
        ctx.fillStyle = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      });

      // Orbs
      orbs.forEach(orb => {
        ctx.fillStyle = '#E63946';
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#E63946';
        ctx.shadowBlur = 0;
      });

      // Player
      if (player.form === 'spiderman') {
        ctx.fillStyle = '#E63946';
        // Trail
        ctx.fillStyle = 'rgba(230,57,70,0.3)';
        ctx.fillRect(player.x - 10, player.y, 10, player.height);
      } else if (player.form === 'ironman') {
        ctx.fillStyle = '#FFD700';
        ctx.fillStyle = 'rgba(255,215,0,0.3)';
        ctx.fillRect(player.x - 15, player.y + player.height/2, 15, player.height/2);
      } else {
        ctx.fillStyle = '#FF8C00';
        ctx.fillStyle = 'rgba(255,140,0,0.3)';
        ctx.fillRect(player.x - 20, player.y + 10, 20, 5);
      }

      ctx.fillStyle = player.form === 'spiderman' ? '#E63946' : player.form === 'ironman' ? '#FFD700' : '#FF8C00';
      ctx.fillRect(player.x, player.y, player.width, player.height);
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
    <div className="w-full max-w-[800px] mx-auto bg-[#0a0a0a] rounded-xl overflow-hidden border border-white/10 relative" data-testid="rift-runner-game">
      <div className="absolute top-4 left-4 flex justify-between w-[calc(100%-32px)] text-sm font-mono text-muted-foreground z-10 pointer-events-none">
        <div>SCORE: {score}</div>
        <div>HIGH: {highScore}</div>
      </div>
      
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={300} 
        className="w-full block bg-[#0a0a0a] cursor-pointer"
      />

      {!isPlaying && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
          {isGameOver ? (
            <>
              <h3 className="font-serif text-3xl text-primary font-bold tracking-widest mb-2">GAME OVER</h3>
              <p className="text-white mb-6 font-mono">SCORE: {score}</p>
              <button 
                onClick={() => { setIsGameOver(false); setScore(0); setIsPlaying(true); }}
                className="px-6 py-2 bg-primary text-white font-bold tracking-widest rounded hover:bg-primary/90 transition-colors"
              >
                PLAY AGAIN
              </button>
            </>
          ) : (
            <>
              <p className="font-serif text-2xl text-white mb-4 tracking-widest">RIFT RUNNER</p>
              <button 
                onClick={() => setIsPlaying(true)}
                className="px-6 py-2 bg-white text-black font-bold tracking-widest rounded hover:bg-white/90 transition-colors animate-pulse"
              >
                PRESS SPACE OR CLICK TO RUN
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
