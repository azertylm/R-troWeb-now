import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Film, Gamepad2, Music, Play, Zap } from 'lucide-react';

interface MediaComparison {
  id: string;
  type: 'Film' | 'Album' | 'Jeu';
  title: string;
  emule2002: {
    fileName: string;
    queueRank: string;
    speed: string;
    waitTime: string;
    risk: string;
  };
  modern2026: {
    platform: string;
    quality: string;
    startTime: string;
    safety: string;
  };
}

const COMPARISONS: MediaComparison[] = [
  {
    id: 'em-film',
    type: 'Film',
    title: 'Film blockbuster de 2h15',
    emule2002: {
      fileName: 'Film_FR_DVDRip_XviD_700Mo.avi',
      queueRank: 'QR : 1 482 (LowID)',
      speed: '14 Ko/s',
      waitTime: '14 heures (PC allumé toute la nuit)',
      risk: 'Risque élevé de faux fichier ou version filmée au caméscope',
    },
    modern2026: {
      platform: 'SVOD / VOD légale',
      quality: '4K HDR Dolby Atmos · VF & VOSTFR',
      startTime: '1 seconde (lancement instantané)',
      safety: '100 % officiel, sans malware ni faux fichier',
    },
  },
  {
    id: 'em-album',
    type: 'Album',
    title: 'Album musical complet (14 titres)',
    emule2002: {
      fileName: 'Album_Complet_128kbps.zip.exe',
      queueRank: 'QR : 640',
      speed: '11 Ko/s',
      waitTime: '1 h 45 min',
      risk: 'Alerte : fichier suspect .zip.exe déguisé !',
    },
    modern2026: {
      platform: 'Streaming Hi-Res (Qobuz, Spotify, Napster)',
      quality: 'FLAC Lossless 24-bit · Paroles synchronisées',
      startTime: '< 0,5 seconde',
      safety: 'Catalogue officiel rémunérant les artistes',
    },
  },
  {
    id: 'em-jeu',
    type: 'Jeu',
    title: 'Jeu vidéo PC / Console',
    emule2002: {
      fileName: 'Jeu_CD1_CD2_ISO_Crack.rar',
      queueRank: 'QR : 2 910',
      speed: '18 Ko/s',
      waitTime: '38 heures (si aucune coupure ADSL)',
      risk: 'Archive corrompue à 99 % ou virus dans le générateur de clé',
    },
    modern2026: {
      platform: 'Steam / Game Pass / Cloud Gaming',
      quality: 'Mises à jour automatiques + sauvegardes cloud',
      startTime: 'Instantané en Cloud Gaming (ou quelques min en Fibre)',
      safety: 'Vérifié numériquement, multijoueur sécurisé',
    },
  },
];

const STREAMING_SHELF = [
  { id: 's1', kind: 'Vidéo 4K', title: 'Documentaire : L’âge d’or du P2P', duration: '52 min', gradient: 'from-amber-600 to-orange-800' },
  { id: 's2', kind: 'Lossless', title: 'Playlist : Classiques Électro 2002', duration: '18 titres', gradient: 'from-indigo-600 to-slate-900' },
  { id: 's3', kind: 'Cloud Play', title: 'Démo Arcade HTML5 60 ips', duration: 'Instantané', gradient: 'from-emerald-600 to-teal-900' },
];

export const EmuleModule: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(COMPARISONS[0].id);
  const [playingShelfId, setPlayingShelfId] = useState<string | null>(null);

  const active = COMPARISONS.find((c) => c.id === selectedId) || COMPARISONS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* En-tête sombre élégant */}
      <section className="rounded-3xl bg-slate-950 text-white p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-amber-400">
            Niche P2P communautaire (eD2k / Kad) · Remplacé par le streaming
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Hier sur eMule (2002) vs Streaming instantané
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Le logiciel libre eMule survit dans une petite niche open-source, mais le streaming légal a réduit des heures
            d&apos;attente en file QR à un seul clic instantané.
          </p>
        </div>
      </section>

      {/* Sélecteur de média */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {COMPARISONS.map((item) => {
          const Icon = item.type === 'Film' ? Film : item.type === 'Album' ? Music : Gamepad2;
          const isCurrent = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-2xl border p-3.5 sm:p-4 text-left transition-colors cursor-pointer ${
                isCurrent
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400'
              }`}
            >
              <Icon className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-1.5" />
              <div className="font-bold text-sm sm:text-base text-slate-950 dark:text-white">{item.type}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 hidden sm:block mt-0.5">{item.title}</div>
            </button>
          );
        })}
      </div>

      {/* Comparateur parallèle 2002 vs Aujourd'hui */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Expérience 2002 */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
              Expérience eMule (2002)
            </h2>
            <span className="font-mono-num text-xs font-bold text-amber-700 dark:text-amber-400">
              {active.emule2002.speed}
            </span>
          </div>

          <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 p-3 font-mono-num text-xs text-slate-800 dark:text-slate-200 break-all">
            {active.emule2002.fileName}
          </div>

          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-600 dark:text-slate-400">File d&apos;attente</dt>
              <dd className="font-mono-num font-bold text-slate-950 dark:text-white">{active.emule2002.queueRank}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-600 dark:text-slate-400">Temps estimé</dt>
              <dd className="font-bold text-rose-700 dark:text-rose-400 text-right">{active.emule2002.waitTime}</dd>
            </div>
          </dl>

          <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-rose-900 dark:text-rose-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{active.emule2002.risk}</span>
          </div>
        </section>

        {/* Expérience Aujourd'hui */}
        <section className="rounded-2xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Expérience Streaming (Aujourd&apos;hui)</span>
            </h2>
            <span className="font-mono-num text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {active.modern2026.startTime}
            </span>
          </div>

          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3 text-sm font-bold text-emerald-950 dark:text-emerald-100">
            {active.modern2026.platform}
          </div>

          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-600 dark:text-slate-400">Qualité</dt>
              <dd className="font-bold text-slate-950 dark:text-white text-right">{active.modern2026.quality}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-600 dark:text-slate-400">Démarrage</dt>
              <dd className="font-mono-num font-bold text-emerald-700 dark:text-emerald-400">
                {active.modern2026.startTime}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{active.modern2026.safety}</span>
          </div>
        </section>
      </div>

      {/* Mini-catalogue de streaming simulé */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h2 className="text-base font-extrabold text-slate-950 dark:text-white">
          Aperçu streaming instantané (lancement 1 seconde)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STREAMING_SHELF.map((card) => {
            const activePlay = playingShelfId === card.id;
            return (
              <div key={card.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className={`h-24 bg-gradient-to-br ${card.gradient} p-4 flex items-end justify-between text-white`}>
                  <span className="text-xs font-bold">{card.kind}</span>
                  <span className="font-mono-num text-xs opacity-85">{card.duration}</span>
                </div>
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <span className="font-bold text-sm text-slate-950 dark:text-white">{card.title}</span>
                  <button
                    type="button"
                    onClick={() => setPlayingShelfId(activePlay ? null : card.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-bold shrink-0 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{activePlay ? 'En cours' : 'Lire'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
