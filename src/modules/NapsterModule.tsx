import React, { useEffect, useState } from 'react';
import { Heart, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { retroAudioEngine, SYNTH_TRACKS } from '../utils/synthEngine';

const FAVS_KEY = 'retroweb_napster_favs_v1';

export const NapsterModule: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(18);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [SYNTH_TRACKS[0].id];
    } catch {
      return [SYNTH_TRACKS[0].id];
    }
  });

  const currentTrack = SYNTH_TRACKS[currentIdx];

  useEffect(() => {
    try {
      localStorage.setItem(FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore
    }
  }, [favorites]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 600);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      retroAudioEngine.stop();
    };
  }, []);

  const playTrack = (idx: number) => {
    setCurrentIdx(idx);
    setProgress(0);
    retroAudioEngine.play(SYNTH_TRACKS[idx]);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (isPlaying) {
      retroAudioEngine.stop();
      setIsPlaying(false);
    } else {
      retroAudioEngine.play(currentTrack);
      setIsPlaying(true);
    }
  };

  const prevTrack = () => {
    const next = (currentIdx - 1 + SYNTH_TRACKS.length) % SYNTH_TRACKS.length;
    playTrack(next);
  };

  const nextTrack = () => {
    const next = (currentIdx + 1) % SYNTH_TRACKS.length;
    playTrack(next);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const elapsedSec = Math.round((progress / 100) * currentTrack.durationSec);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-36 space-y-6">
      {/* En-tête Napster Streaming Hi-Res */}
      <section className="rounded-3xl bg-slate-950 text-white p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
            <span>Napster Streaming Légal</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">Hi-Res 24-bit</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Du P2P rebelle au streaming Hi-Res légal
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Fermé en 2001 après les procès de l&apos;industrie musicale, racheté par Rhapsody, Napster propose
            aujourd&apos;hui un catalogue 100 % légal en qualité lossless.
          </p>
        </div>
        <div className="text-xs font-mono-num text-slate-300 shrink-0">
          {favorites.length} favori(s) sauvegardé(s)
        </div>
      </section>

      {/* Grille des 5 pistes synthétisées */}
      <section className="space-y-3" aria-label="Catalogue audio Napster">
        <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
          Sélection Hi-Res 24-bit (5 pistes Web Audio)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SYNTH_TRACKS.map((track, idx) => {
            const active = idx === currentIdx;
            const isFav = favorites.includes(track.id);
            return (
              <div
                key={track.id}
                className={`rounded-2xl border p-4 transition-colors ${
                  active
                    ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                {/* Pochette carrée SVG stylisée */}
                <div className="relative rounded-xl overflow-hidden aspect-square mb-3">
                  <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
                    <defs>
                      <linearGradient id={`cover-${track.id}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor={track.accentFrom} />
                        <stop offset="100%" stopColor={track.accentTo} />
                      </linearGradient>
                    </defs>
                    <rect width="200" height="200" fill={`url(#cover-${track.id})`} />
                    <circle cx="100" cy="100" r="56" fill="rgba(255,255,255,0.14)" />
                    <circle cx="100" cy="100" r="24" fill="rgba(15,23,42,0.55)" />
                    <text x="16" y="182" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      {track.style}
                    </text>
                  </svg>
                  <button
                    type="button"
                    onClick={() => (active && isPlaying ? togglePlay() : playTrack(idx))}
                    aria-label={active && isPlaying ? `Pause ${track.title}` : `Lire ${track.title}`}
                    className="absolute bottom-3 right-3 w-12 h-12 rounded-full bg-slate-950/85 hover:bg-slate-950 text-white flex items-center justify-center shadow-lg cursor-pointer"
                  >
                    {active && isPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-slate-950 dark:text-white truncate">{track.title}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      {track.artist} · Hi-Res 24-bit
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(track.id)}
                    aria-label={isFav ? `Retirer ${track.title} des favoris` : `Ajouter ${track.title} aux favoris`}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'text-rose-500 fill-rose-500' : 'text-slate-400'}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Barre de lecture flottante en bas */}
      <div
        aria-label="Barre de lecture Napster"
        className="fixed bottom-3 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-4xl z-30 rounded-2xl bg-slate-950 text-white border border-slate-700 p-3.5 sm:px-5 shadow-2xl space-y-2"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-bold text-sm truncate">{currentTrack.title}</div>
            <div className="text-xs text-sky-400 font-mono-num">
              {currentTrack.artist} · Hi-Res 24-bit · {currentTrack.style}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Piste précédente"
              className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Mettre en pause' : 'Lire'}
              className="min-w-[44px] min-h-[44px] rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 flex items-center justify-center cursor-pointer"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-slate-950 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={nextTrack}
              aria-label="Piste suivante"
              className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Barre de progression cliquable */}
        <div className="flex items-center gap-2.5 text-[11px] font-mono-num text-slate-300">
          <span>{formatTime(elapsedSec)}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            aria-label="Position de lecture"
            className="flex-1 accent-sky-400 cursor-pointer"
          />
          <span>{formatTime(currentTrack.durationSec)}</span>
        </div>
      </div>
    </div>
  );
};
