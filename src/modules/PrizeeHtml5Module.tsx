import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Sparkles, Trophy } from 'lucide-react';

const ARCADE_KEY = 'retroweb_html5_arcade_v1';

interface ArcadeScores {
  points: number;
  snakeBest: number;
  brickBest: number;
}

/* --- MINI-JEU 1 : CARTE À GRATTER TACTILE SUR CANVAS --- */
const ScratchCardGame: React.FC<{ onWin: (pts: number) => void }> = ({ onWin }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(false);
  const scratchedCountRef = useRef(0);
  const [prize, setPrize] = useState<number>(() => [25, 50, 100, 150][Math.floor(Math.random() * 4)]);
  const [revealed, setRevealed] = useState(false);

  const resetCard = () => {
    const nextPrize = [25, 50, 100, 150, 200][Math.floor(Math.random() * 5)];
    setPrize(nextPrize);
    setRevealed(false);
    revealedRef.current = false;
    scratchedCountRef.current = 0;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#9333ea');
    grad.addColorStop(1, '#4f46e5');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = 'bold 18px Plus Jakarta Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Grattez ici au doigt ou à la souris', canvas.width / 2, canvas.height / 2 + 6);
  };

  useEffect(() => {
    resetCard();
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    scratchedCountRef.current += 1;
    if (!revealedRef.current && scratchedCountRef.current >= 18) {
      revealedRef.current = true;
      setRevealed(true);
      onWin(prize);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative max-w-md mx-auto rounded-2xl overflow-hidden border-2 border-purple-400 dark:border-purple-700 bg-amber-50 dark:bg-slate-800 h-[190px] select-none touch-none">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <Sparkles className="w-7 h-7 text-amber-500 mb-1" />
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Ticket HTML5 gagnant</div>
          <div className="font-mono-num text-3xl font-black text-purple-800 dark:text-amber-300 mt-1">
            +{prize} Bubz !
          </div>
        </div>
        <canvas
          ref={canvasRef}
          width={380}
          height={190}
          data-testid="scratch-canvas"
          onPointerDown={(e) => {
            drawingRef.current = true;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (drawingRef.current) scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
          }}
          onPointerLeave={() => {
            drawingRef.current = false;
          }}
          className="relative z-10 w-full h-full cursor-pointer touch-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {revealed ? (
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
            Bravo ! +{prize} points ajoutés à votre total.
          </span>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (!revealedRef.current) {
                revealedRef.current = true;
                setRevealed(true);
                const c = canvasRef.current;
                c?.getContext('2d')?.clearRect(0, 0, c.width, c.height);
                onWin(prize);
              }
            }}
            className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            Gratter automatiquement
          </button>
        )}
        <button
          type="button"
          onClick={resetCard}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Nouveau ticket</span>
        </button>
      </div>
    </div>
  );
};

/* --- MINI-JEU 2 : SNAKE NÉON HTML5 (SWIPE + BOUTONS TACTILES + CLAVIER) --- */
const SnakeGame: React.FC<{ best: number; onScore: (score: number) => void }> = ({ best, onScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dirRef = useRef<{ x: number; y: number }>({ x: 1, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const onScoreRef = useRef(onScore);
  onScoreRef.current = onScore;
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runKey, setRunKey] = useState(0);

  const setDirection = (nx: number, ny: number) => {
    const cur = dirRef.current;
    if (cur.x === -nx && cur.y === -ny) return;
    dirRef.current = { x: nx, y: ny };
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault();
        setDirection(0, -1);
      } else if (e.key === 'ArrowDown' || e.key === 's') {
        e.preventDefault();
        setDirection(0, 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        e.preventDefault();
        setDirection(-1, 0);
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        e.preventDefault();
        setDirection(1, 0);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = 16;
    const rows = 16;
    const cell = canvas.width / cols;

    dirRef.current = { x: 1, y: 0 };
    let snake = [
      { x: 6, y: 8 },
      { x: 5, y: 8 },
      { x: 4, y: 8 },
    ];
    let food = { x: 12, y: 8 };
    let currentScore = 0;
    let alive = true;
    let lastTick = 0;
    let rafId = 0;

    setScore(0);
    setGameOver(false);

    const draw = (now: number) => {
      if (alive && now - lastTick > 145) {
        lastTick = now;
        const head = { x: snake[0].x + dirRef.current.x, y: snake[0].y + dirRef.current.y };

        if (
          head.x < 0 ||
          head.x >= cols ||
          head.y < 0 ||
          head.y >= rows ||
          snake.some((seg) => seg.x === head.x && seg.y === head.y)
        ) {
          alive = false;
          setGameOver(true);
        } else {
          snake = [head, ...snake];
          if (head.x === food.x && head.y === food.y) {
            currentScore += 10;
            setScore(currentScore);
            onScoreRef.current(currentScore);
            food = {
              x: Math.floor(Math.random() * cols),
              y: Math.floor(Math.random() * rows),
            };
          } else {
            snake.pop();
          }
        }
      }

      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle grid
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let i = 1; i < cols; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cell, 0);
        ctx.lineTo(i * cell, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cell);
        ctx.lineTo(canvas.width, i * cell);
        ctx.stroke();
      }

      // Food
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell * 0.36, 0, Math.PI * 2);
      ctx.fill();

      // Snake
      snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? '#38bdf8' : '#22d3ee';
        ctx.fillRect(seg.x * cell + 2, seg.y * cell + 2, cell - 4, cell - 4);
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [runKey]);

  return (
    <div className="space-y-4 flex flex-col items-center">
      <div className="flex items-center justify-between w-full max-w-[320px] text-sm font-mono-num">
        <span>
          Score : <strong className="text-sky-600 dark:text-sky-400">{score}</strong>
        </span>
        <span>
          Record : <strong className="text-amber-600 dark:text-amber-400">{best}</strong>
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-lg touch-none">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          data-testid="snake-canvas"
          onTouchStart={(e) => {
            const t = e.touches[0];
            touchStartRef.current = { x: t.clientX, y: t.clientY };
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - touchStartRef.current.x;
            const dy = t.clientY - touchStartRef.current.y;
            if (Math.abs(dx) > Math.abs(dy)) {
              setDirection(dx > 0 ? 1 : -1, 0);
            } else {
              setDirection(0, dy > 0 ? 1 : -1);
            }
            touchStartRef.current = null;
          }}
          className="block w-[288px] h-[288px] sm:w-[320px] sm:h-[320px]"
        />
        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center gap-3 text-white p-4">
            <div className="font-display font-extrabold text-xl">Partie terminée</div>
            <div className="font-mono-num text-sm">Score : {score} pts</div>
            <button
              type="button"
              onClick={() => setRunKey((k) => k + 1)}
              className="px-4 py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm cursor-pointer"
            >
              Rejouer
            </button>
          </div>
        )}
      </div>

      {/* Contrôles tactiles directionnels (>= 48px) */}
      <div className="grid grid-cols-3 gap-2 w-[168px]">
        <div />
        <button
          type="button"
          onClick={() => setDirection(0, -1)}
          aria-label="Haut"
          className="h-12 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div />
        <button
          type="button"
          onClick={() => setDirection(-1, 0)}
          aria-label="Gauche"
          className="h-12 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setDirection(0, 1)}
          aria-label="Bas"
          className="h-12 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setDirection(1, 0)}
          aria-label="Droite"
          className="h-12 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

/* --- MINI-JEU 3 : CASSE-BRIQUES MODERNE (RAQUETTE TACTILE FLUIDE) --- */
const BreakoutGame: React.FC<{ best: number; onScore: (score: number) => void }> = ({ best, onScore }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paddleXRef = useRef(130);
  const onScoreRef = useRef(onScore);
  onScoreRef.current = onScore;
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [ended, setEnded] = useState<'none' | 'won' | 'lost'>('none');
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const paddleW = 78;
    const paddleH = 12;
    paddleXRef.current = (w - paddleW) / 2;

    let ballX = w / 2;
    let ballY = h - 42;
    let vx = 2.4;
    let vy = -2.6;
    let curScore = 0;
    let curCombo = 0;
    let running = true;

    const colors = ['#f97316', '#ec4899', '#8b5cf6', '#06b6d4'];
    const bricks: { x: number; y: number; bw: number; bh: number; alive: boolean; color: string }[] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        bricks.push({
          x: 12 + c * 50,
          y: 26 + r * 22,
          bw: 44,
          bh: 15,
          alive: true,
          color: colors[r % colors.length],
        });
      }
    }

    setScore(0);
    setCombo(0);
    setEnded('none');

    let rafId = 0;
    const step = () => {
      if (running) {
        ballX += vx;
        ballY += vy;

        if (ballX < 7 || ballX > w - 7) vx = -vx;
        if (ballY < 7) vy = -vy;

        // Paddle collision
        if (
          ballY >= h - 26 &&
          ballY <= h - 14 &&
          ballX >= paddleXRef.current &&
          ballX <= paddleXRef.current + paddleW &&
          vy > 0
        ) {
          const hitRatio = (ballX - (paddleXRef.current + paddleW / 2)) / (paddleW / 2);
          vx = hitRatio * 3.4;
          vy = -Math.abs(vy);
          curCombo = 0;
          setCombo(0);
        }

        // Brick collisions
        for (const b of bricks) {
          if (!b.alive) continue;
          if (ballX > b.x && ballX < b.x + b.bw && ballY > b.y && ballY < b.y + b.bh) {
            b.alive = false;
            vy = -vy;
            curCombo += 1;
            curScore += 10 * curCombo;
            setScore(curScore);
            setCombo(curCombo);
            onScoreRef.current(curScore);
            break;
          }
        }

        if (bricks.every((b) => !b.alive)) {
          running = false;
          setEnded('won');
        } else if (ballY > h + 8) {
          running = false;
          setEnded('lost');
        }
      }

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      for (const b of bricks) {
        if (!b.alive) continue;
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.bw, b.bh);
      }

      // Paddle
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(paddleXRef.current, h - 22, paddleW, paddleH);

      // Ball
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(ballX, ballY, 6.5, 0, Math.PI * 2);
      ctx.fill();

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [runKey]);

  const movePaddle = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    paddleXRef.current = Math.max(0, Math.min(canvas.width - 78, x - 39));
  };

  return (
    <div className="space-y-3 flex flex-col items-center">
      <div className="flex items-center justify-between w-full max-w-[320px] text-xs sm:text-sm font-mono-num">
        <span>
          Score : <strong className="text-orange-500">{score}</strong>
        </span>
        <span>
          Combo : <strong className="text-pink-500">×{Math.max(1, combo)}</strong>
        </span>
        <span>
          Record : <strong className="text-amber-500">{best}</strong>
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-lg touch-none">
        <canvas
          ref={canvasRef}
          width={320}
          height={290}
          data-testid="breakout-canvas"
          onPointerMove={(e) => movePaddle(e.clientX)}
          onPointerDown={(e) => movePaddle(e.clientX)}
          className="block w-[296px] h-[268px] sm:w-[320px] sm:h-[290px] cursor-pointer touch-none"
        />
        {ended !== 'none' && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center gap-3 text-white p-4">
            <div className="font-display font-extrabold text-xl">
              {ended === 'won' ? 'Tableau nettoyé !' : 'Balle perdue'}
            </div>
            <div className="font-mono-num text-sm">Score : {score} pts</div>
            <button
              type="button"
              onClick={() => setRunKey((k) => k + 1)}
              className="px-4 py-2 rounded-xl bg-orange-500 text-slate-950 font-bold text-sm cursor-pointer"
            >
              Rejouer
            </button>
          </div>
        )}
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400">
        Glissez le doigt ou la souris horizontalement sur l&apos;écran pour déplacer la raquette.
      </p>
    </div>
  );
};

export const PrizeeHtml5Module: React.FC = () => {
  const [game, setGame] = useState<'scratch' | 'snake' | 'breakout'>('scratch');
  const [scores, setScores] = useState<ArcadeScores>(() => {
    try {
      const saved = localStorage.getItem(ARCADE_KEY);
      if (saved) return JSON.parse(saved) as ArcadeScores;
    } catch {
      // Ignore
    }
    return { points: 120, snakeBest: 0, brickBest: 0 };
  });

  useEffect(() => {
    try {
      localStorage.setItem(ARCADE_KEY, JSON.stringify(scores));
    } catch {
      // Ignore
    }
  }, [scores]);

  const handleScratchWin = (pts: number) => {
    setScores((prev) => ({ ...prev, points: prev.points + pts }));
  };

  const handleSnakeScore = (s: number) => {
    setScores((prev) => ({
      ...prev,
      points: prev.points + 10,
      snakeBest: Math.max(prev.snakeBest, s),
    }));
  };

  const handleBrickScore = (s: number) => {
    setScores((prev) => ({
      ...prev,
      points: prev.points + 5,
      brickBest: Math.max(prev.brickBest, s),
    }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* Bandeau pédagogique fin de Flash & Ruffle */}
      <section className="rounded-2xl border border-purple-200 dark:border-purple-900 bg-purple-50 dark:bg-purple-950/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-purple-950 dark:text-purple-100 leading-relaxed">
          <strong>Adobe Flash Player s&apos;est éteint le 31 décembre 2020</strong> — Voici 3 mini-jeux modernes en{' '}
          <strong>HTML5 / Canvas</strong> jouables sans plugin sur mobile (et l&apos;émulateur open-source{' '}
          <strong>Ruffle</strong> préserve les anciens jeux Flash).
        </p>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800 font-mono-num text-sm font-extrabold text-purple-800 dark:text-purple-300 shrink-0 self-start">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span>{scores.points} pts</span>
        </div>
      </section>

      {/* Sélecteur des 3 mini-jeux */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {([
          { id: 'scratch', label: 'Carte à gratter', sub: 'Tactile HTML5' },
          { id: 'snake', label: 'Snake Néon', sub: `Record ${scores.snakeBest}` },
          { id: 'breakout', label: 'Casse-Briques', sub: `Record ${scores.brickBest}` },
        ] as const).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setGame(item.id)}
            aria-pressed={game === item.id}
            className={`rounded-2xl border p-3 sm:p-4 text-left cursor-pointer ${
              game === item.id
                ? 'border-purple-800 bg-purple-700 text-white shadow-xs'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-950 dark:text-white hover:border-purple-500'
            }`}
          >
            <div className="font-display font-extrabold text-xs sm:text-base">{item.label}</div>
            <div className={`text-[11px] sm:text-xs mt-0.5 ${game === item.id ? 'text-purple-100' : 'text-slate-600 dark:text-slate-400'}`}>
              {item.sub}
            </div>
          </button>
        ))}
      </div>

      {/* Zone de jeu */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        {game === 'scratch' && <ScratchCardGame onWin={handleScratchWin} />}
        {game === 'snake' && <SnakeGame best={scores.snakeBest} onScore={handleSnakeScore} />}
        {game === 'breakout' && <BreakoutGame best={scores.brickBest} onScore={handleBrickScore} />}
      </section>
    </div>
  );
};
