import React, { useEffect, useRef, useState } from 'react';
import { Activity, Pause, Play, SkipBack, SkipForward, Sliders, Zap } from 'lucide-react';
import { retroAudioEngine, SYNTH_TRACKS } from '../utils/synthEngine';

export const WinampModule: React.FC = () => {
  const [classicSkin, setClassicSkin] = useState(false);
  const [visualMode, setVisualMode] = useState<'bars' | 'wave'>('bars');
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bass, setBass] = useState(2);
  const [mid, setMid] = useState(0);
  const [treble, setTreble] = useState(3);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentTrack = SYNTH_TRACKS[trackIdx];

  useEffect(() => {
    retroAudioEngine.setEq({ bass, mid, treble });
  }, [bass, mid, treble]);

  useEffect(() => {
    return () => {
      retroAudioEngine.stop();
    };
  }, []);

  // Visualiseur de spectre fluide 60 fps sur <canvas>
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;
    const freqData = new Uint8Array(64);
    const waveData = new Uint8Array(64);

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = classicSkin ? '#0b1015' : '#09090b';
      ctx.fillRect(0, 0, w, h);

      const analyser = retroAudioEngine.getAnalyser();
      phase += 0.08;

      if (visualMode === 'bars') {
        const barCount = 28;
        const barWidth = (w - 20) / barCount;
        if (analyser && isPlaying) {
          analyser.getByteFrequencyData(freqData);
        }

        for (let i = 0; i < barCount; i++) {
          const val =
            analyser && isPlaying
              ? freqData[i % freqData.length] / 255
              : isPlaying
              ? 0.25 + 0.55 * Math.abs(Math.sin(phase + i * 0.35))
              : 0.08 + 0.04 * Math.sin(phase * 0.4 + i * 0.4);
          const barH = Math.max(6, val * (h - 24));
          const x = 10 + i * barWidth;
          const y = h - barH - 8;

          const grad = ctx.createLinearGradient(0, y, 0, h);
          if (classicSkin) {
            grad.addColorStop(0, '#ef4444');
            grad.addColorStop(0.45, '#facc15');
            grad.addColorStop(1, '#22c55e');
          } else {
            grad.addColorStop(0, '#FF9900');
            grad.addColorStop(1, '#ea580c');
          }
          ctx.fillStyle = grad;
          ctx.fillRect(x, y, Math.max(4, barWidth - 4), barH);
        }
      } else {
        if (analyser && isPlaying) {
          analyser.getByteTimeDomainData(waveData);
        }
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = classicSkin ? '#4ade80' : '#FF9900';
        const slice = w / 64;
        for (let i = 0; i < 64; i++) {
          const v =
            analyser && isPlaying
              ? waveData[i] / 128
              : 1 + (isPlaying ? 0.38 : 0.05) * Math.sin(phase + i * 0.28);
          const y = (v * h) / 2;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * slice, y);
        }
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, visualMode, classicSkin]);

  const playIndex = (idx: number) => {
    setTrackIdx(idx);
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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <section
        className={`rounded-3xl border overflow-hidden transition-colors ${
          classicSkin
            ? 'border-slate-600 bg-[#232730] text-emerald-300 font-mono-num'
            : 'border-slate-800 bg-zinc-950 text-white'
        }`}
      >
        {/* Barre supérieure Winamp */}
        <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#FF9900] text-zinc-950 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 fill-zinc-950" />
            </span>
            <div>
              <h1 className="font-display font-extrabold text-lg sm:text-xl text-white">
                Winamp {classicSkin ? 'Classic Skin' : '2026 Modern'}
              </h1>
              <p className="text-xs text-slate-400">
                Web Audio API · Égaliseur 3 bandes actif · Visualiseur 60 fps
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVisualMode((m) => (m === 'bars' ? 'wave' : 'bars'))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
            >
              <Activity className="w-4 h-4 text-[#FF9900]" />
              <span>{visualMode === 'bars' ? 'Mode Onde' : 'Mode Barres'}</span>
            </button>
            <button
              type="button"
              onClick={() => setClassicSkin((s) => !s)}
              className="px-3 py-2 rounded-xl border border-[#FF9900]/60 text-[#FF9900] hover:bg-[#FF9900]/15 text-xs font-bold cursor-pointer"
            >
              Mode Skin {classicSkin ? 'Moderne' : 'Classique'}
            </button>
          </div>
        </div>

        {/* Visualiseur Canvas + Contrôles */}
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black">
              <canvas
                ref={canvasRef}
                width={520}
                height={150}
                data-testid="winamp-visualizer"
                className="w-full h-[150px] block"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/5 p-4">
              <div className="min-w-0">
                <div className="font-bold text-white truncate">{currentTrack.title}</div>
                <div className="text-xs text-[#FF9900] font-mono-num">
                  {currentTrack.artist} · {currentTrack.bpm} BPM · {isPlaying ? 'LECTURE' : 'ARRÊTÉ'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => playIndex((trackIdx - 1 + SYNTH_TRACKS.length) % SYNTH_TRACKS.length)}
                  aria-label="Morceau précédent"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Mettre en pause' : 'Lire'}
                  className="min-w-[48px] min-h-[44px] px-4 rounded-xl bg-[#FF9900] hover:bg-amber-400 text-zinc-950 font-extrabold flex items-center justify-center cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-zinc-950 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => playIndex((trackIdx + 1) % SYNTH_TRACKS.length)}
                  aria-label="Morceau suivant"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Égaliseur 3 bandes fonctionnel */}
            <div className="rounded-2xl bg-white/5 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-[#FF9900]" />
                  <span>Égaliseur 3 bandes (filtre réel Web Audio)</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setBass(0);
                    setMid(0);
                    setTreble(0);
                  }}
                  className="text-[#FF9900] hover:underline cursor-pointer"
                >
                  À plat
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {[
                  { id: 'eq-bass', label: 'Graves (140 Hz)', val: bass, set: setBass },
                  { id: 'eq-mid', label: 'Médiums (1 kHz)', val: mid, set: setMid },
                  { id: 'eq-treble', label: 'Aigus (4,2 kHz)', val: treble, set: setTreble },
                ].map((band) => (
                  <div key={band.id} className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <label htmlFor={band.id}>{band.label}</label>
                      <span className="font-mono-num text-[#FF9900]">
                        {band.val > 0 ? `+${band.val}` : band.val} dB
                      </span>
                    </div>
                    <input
                      id={band.id}
                      type="range"
                      min={-12}
                      max={12}
                      value={band.val}
                      onChange={(e) => band.set(Number(e.target.value))}
                      className="w-full accent-[#FF9900] cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Playlist 5 morceaux */}
          <div className="lg:col-span-5 rounded-2xl bg-white/5 p-4 space-y-2">
            <div className="text-xs font-bold text-slate-400 mb-2">Playlist (5 pistes synthétisées)</div>
            {SYNTH_TRACKS.map((trk, idx) => (
              <button
                key={trk.id}
                type="button"
                onClick={() => playIndex(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  idx === trackIdx
                    ? 'bg-[#FF9900] text-zinc-950 font-bold'
                    : 'hover:bg-white/10 text-slate-200'
                }`}
              >
                <span className="truncate text-sm">
                  {idx + 1}. {trk.title}
                </span>
                <span className="font-mono-num text-xs opacity-80 shrink-0">{trk.style}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
