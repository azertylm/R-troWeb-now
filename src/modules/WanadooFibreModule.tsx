import React, { useEffect, useMemo, useState } from 'react';
import { Gauge, Play, RotateCcw, Wifi } from 'lucide-react';
import { calculateTransferComparison } from '../utils/retrowebLogic';

interface FilePreset {
  id: string;
  label: string;
  sizeLabel: string;
  sizeMB: number;
  desc: string;
}

const FILE_PRESETS: FilePreset[] = [
  { id: 'photo', label: 'Photo smartphone', sizeLabel: '5 Mo', sizeMB: 5, desc: 'Une seule photo haute définition' },
  { id: 'mp3', label: 'Album MP3 complet', sizeLabel: '80 Mo', sizeMB: 80, desc: '14 titres audio standard' },
  { id: 'film4k', label: 'Film 4K HDR', sizeLabel: '15 Go', sizeMB: 15 * 1024, desc: 'Long-métrage en ultra-haute définition' },
  { id: 'jeu', label: 'Jeu vidéo moderne', sizeLabel: '100 Go', sizeMB: 100 * 1024, desc: 'Téléchargement console / PC actuel' },
];

export const WanadooFibreModule: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('film4k');
  const [running, setRunning] = useState(false);
  const [elapsedSimSeconds, setElapsedSimSeconds] = useState(0);

  const selectedFile = FILE_PRESETS.find((f) => f.id === selectedId) || FILE_PRESETS[2];
  const stats = useMemo(() => calculateTransferComparison(selectedFile.sizeMB), [selectedFile.sizeMB]);

  // Simulation accélérée de façon lisible : la Fibre termine en ~2,5s d'animation visuelle
  useEffect(() => {
    if (!running) return;
    const durationMs = 2600;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / durationMs);
      setElapsedSimSeconds(ratio * stats.fiberSeconds);
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setRunning(false);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running, stats.fiberSeconds]);

  const fiberPercent = Math.min(100, (elapsedSimSeconds / stats.fiberSeconds) * 100);
  const dialupPercent = Math.min(100, (elapsedSimSeconds / stats.dialupSeconds) * 100);

  const handleSelectPreset = (id: string) => {
    setSelectedId(id);
    setRunning(false);
    setElapsedSimSeconds(0);
  };

  const handleStartRace = () => {
    setElapsedSimSeconds(0);
    setRunning(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* En-tête Orange & moi / Espace Fibre */}
      <section className="rounded-3xl bg-slate-950 text-white p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FF7900]">
            <Wifi className="w-4 h-4" />
            <span>Orange &amp; moi · Espace Fibre</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Wanadoo 56k (1999) vs Orange Fibre 2 Gbit/s
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            En <strong>juin 2006</strong>, Wanadoo est devenu <strong>Orange</strong>. La bande passante a été
            multipliée par <span className="font-mono-num font-bold text-orange-400">35 714×</span>, et vos anciennes
            adresses <span className="font-mono-num">@wanadoo.fr</span> fonctionnent toujours.
          </p>
        </div>
      </section>

      {/* Simulateur interactif de course */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6">
        <div className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-950 dark:text-white flex items-center gap-2">
            <Gauge className="w-5 h-5 text-[#FF7900]" />
            <span>Choisissez un fichier à télécharger</span>
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {FILE_PRESETS.map((preset) => {
              const active = selectedFile.id === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.id)}
                  className={`text-left rounded-2xl border p-3.5 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#FF7900] bg-orange-50/70 dark:bg-orange-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-400'
                  }`}
                >
                  <div className="font-mono-num text-base font-extrabold text-[#c25900] dark:text-orange-400">
                    {preset.sizeLabel}
                  </div>
                  <div className="font-bold text-sm text-slate-950 dark:text-white mt-0.5">{preset.label}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{preset.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contrôles de course */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleStartRace}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF7900] hover:bg-[#e56d00] text-white font-bold text-sm cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Lancer la course ({selectedFile.sizeLabel})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setElapsedSimSeconds(0);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Réinitialiser</span>
          </button>
        </div>

        {/* Barres de progression comparatives */}
        <div className="space-y-5 pt-2">
          {/* Fibre 2 Gbit/s */}
          <div className="rounded-2xl border border-orange-200 dark:border-orange-900 bg-orange-50/50 dark:bg-orange-950/20 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-bold text-slate-950 dark:text-white">Orange Fibre 2 Gbit/s (Aujourd&apos;hui)</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">Illimité 24h/24 · Débit ~250 Mo/s</div>
              </div>
              <div className="text-right font-mono-num">
                <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                  {stats.fiberFormatted}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {fiberPercent.toFixed(0)} % terminé
                </div>
              </div>
            </div>
            <div className="h-3.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#FF7900] rounded-full transition-[width] duration-75"
                style={{ width: `${fiberPercent}%` }}
              />
            </div>
          </div>

          {/* Modem 56k Wanadoo */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-bold text-slate-950 dark:text-white">Modem Wanadoo 56k (1999)</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Ligne téléphonique occupée · Débit max ~7 Ko/s
                </div>
              </div>
              <div className="text-right font-mono-num">
                <div className="text-lg font-extrabold text-rose-700 dark:text-rose-400">
                  {stats.dialupFormatted}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {dialupPercent < 0.01 && elapsedSimSeconds > 0
                    ? '0,003 % pendant que la Fibre a fini !'
                    : `${dialupPercent.toFixed(2).replace('.', ',')} % terminé`}
                </div>
              </div>
            </div>
            <div className="h-3.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                className="h-full bg-slate-700 dark:bg-slate-300 rounded-full transition-[width] duration-75"
                style={{ width: `${Math.max(elapsedSimSeconds > 0 ? 1 : 0, dialupPercent)}%` }}
              />
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 pt-1">
              Impact sur un forfait mensuel <strong>Wanadoo 50 heures</strong> : ce seul téléchargement consommerait{' '}
              <span className="font-mono-num font-bold text-rose-700 dark:text-rose-400">
                {stats.forfait50hPercent.toLocaleString('fr-FR')} %
              </span>{' '}
              de votre crédit mensuel (sans pouvoir passer un seul appel téléphonique !).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
