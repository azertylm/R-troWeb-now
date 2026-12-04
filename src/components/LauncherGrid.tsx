import React, { useEffect, useState } from 'react';
import { BarChart3, BookOpen, Clock, Gauge, HardDrive, Infinity as InfinityIcon, Moon, Smartphone, Sun, X } from 'lucide-react';
import type { SiteDefinition, SiteStatus } from '../data/sites';
import { computeBilanStats } from '../utils/retrowebLogic';
import { SiteIcon } from './SiteIcons';

interface LauncherGridProps {
  sites: SiteDefinition[];
  theme: 'light' | 'dark';
  onSetTheme: (theme: 'light' | 'dark') => void;
  onSelectSite: (siteId: string) => void;
}

const STATUS_DOT_STYLES: Record<SiteStatus, { bg: string; ring: string; label: string }> = {
  active: {
    bg: 'bg-emerald-500',
    ring: 'ring-white dark:ring-slate-950',
    label: 'Actif',
  },
  transformed: {
    bg: 'bg-amber-500',
    ring: 'ring-white dark:ring-slate-950',
    label: 'Transformé',
  },
  closed: {
    bg: 'bg-rose-500',
    ring: 'ring-white dark:ring-slate-950',
    label: 'Fermé / Archivé',
  },
};

const BILAN_COMPARISONS = [
  {
    id: 'speed',
    label: 'Vitesse',
    beforeTitle: '1999 · Modem 56k',
    beforeValue: '56 kbit/s',
    nowTitle: "Aujourd'hui · Fibre",
    nowValue: '2 Gbit/s',
    highlight: '×35 714 plus rapide',
    icon: Gauge,
  },
  {
    id: 'mail',
    label: 'Stockage mail',
    beforeTitle: '1999 · Hotmail / Caramail',
    beforeValue: '2 Mo',
    nowTitle: "Aujourd'hui · Outlook / GMX",
    nowValue: '15 Go à 65 Go+',
    highlight: '×7 500 à ×32 500',
    icon: HardDrive,
  },
  {
    id: 'screen',
    label: 'Écran & format',
    beforeTitle: '1999 · Moniteur CRT',
    beforeValue: '800×600 PC fixe',
    nowTitle: "Aujourd'hui · Mobile-first",
    nowValue: 'Smartphone tactile',
    highlight: 'Dans la poche 24h/24',
    icon: Smartphone,
  },
  {
    id: 'billing',
    label: "Modèle d'accès",
    beforeTitle: '1999 · Compteur téléphonique',
    beforeValue: "Forfait à l'heure",
    nowTitle: "Aujourd'hui · Fibre & 5G",
    nowValue: 'Connexion illimitée',
    highlight: 'Sans coupure ni décompte',
    icon: InfinityIcon,
  },
] as const;

export const LauncherGrid: React.FC<LauncherGridProps> = ({
  sites,
  theme,
  onSetTheme,
  onSelectSite,
}) => {
  const [highlightStatus, setHighlightStatus] = useState<'all' | SiteStatus>('all');
  const [bilanOpen, setBilanOpen] = useState(false);

  const stats = computeBilanStats(sites);

  useEffect(() => {
    if (!bilanOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBilanOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bilanOpen]);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-3.5 sm:py-8 space-y-4 sm:space-y-6">
      {/* Barre d'outils discrète d'accueil */}
      <section
        aria-label="Barre d'outils et légende RétroWeb+now"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-5 space-y-3 sm:space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
          <div>
            <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white text-balance">
              RétroWeb+now — Ce qu&apos;ils sont devenus
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
              24 sites cultes des années 90-2000 dans leur version contemporaine, transformée ou archivée.
            </p>
          </div>

          {/* Sélecteur Clarté / Onyx */}
          <div
            role="group"
            aria-label="Sélecteur de thème Clarté ou Onyx"
            className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start sm:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => onSetTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                theme === 'light'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4 text-amber-500" />
              <span>Clarté</span>
            </button>
            <button
              type="button"
              onClick={() => onSetTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                theme === 'dark'
                  ? 'bg-slate-950 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4 text-indigo-400" />
              <span>Onyx</span>
            </button>
          </div>
        </div>

        {/* Barre de filtres rapides & légende des 3 états */}
        <div
          role="group"
          aria-label="Filtrer les 24 sites par statut"
          className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm"
        >
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setHighlightStatus('all')}
              aria-pressed={highlightStatus === 'all'}
              className={`px-3 py-2 min-h-[40px] rounded-lg font-semibold transition-colors cursor-pointer ${
                highlightStatus === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Tous ({stats.total})
            </button>
            <button
              type="button"
              onClick={() => setHighlightStatus(highlightStatus === 'active' ? 'all' : 'active')}
              aria-pressed={highlightStatus === 'active'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg font-semibold transition-colors cursor-pointer ${
                highlightStatus === 'active'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  highlightStatus === 'active' ? 'bg-emerald-200' : 'bg-emerald-500'
                }`}
                aria-hidden="true"
              />
              <span>Actifs ({stats.active})</span>
            </button>
            <button
              type="button"
              onClick={() => setHighlightStatus(highlightStatus === 'transformed' ? 'all' : 'transformed')}
              aria-pressed={highlightStatus === 'transformed'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg font-semibold transition-colors cursor-pointer ${
                highlightStatus === 'transformed'
                  ? 'bg-amber-700 text-white'
                  : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  highlightStatus === 'transformed' ? 'bg-amber-200' : 'bg-amber-500'
                }`}
                aria-hidden="true"
              />
              <span>Transformés ({stats.transformed})</span>
            </button>
            <button
              type="button"
              onClick={() => setHighlightStatus(highlightStatus === 'closed' ? 'all' : 'closed')}
              aria-pressed={highlightStatus === 'closed'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg font-semibold transition-colors cursor-pointer ${
                highlightStatus === 'closed'
                  ? 'bg-rose-700 text-white'
                  : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  highlightStatus === 'closed' ? 'bg-rose-200' : 'bg-rose-500'
                }`}
                aria-hidden="true"
              />
              <span>Fermés / Archivés ({stats.closed})</span>
            </button>
          </div>
          <span className="text-xs text-slate-700 dark:text-slate-300 font-mono-num font-semibold">
            {stats.total} modules actifs
          </span>
        </div>
      </section>

      {/* Grille stricte 4 colonnes × 6 lignes (mobile 360px -> desktop) */}
      <section aria-label="Lanceur des 24 sites RétroWeb+now">
        <div
          data-testid="launcher-grid"
          className="grid grid-cols-4 gap-x-2 gap-y-4 sm:gap-x-5 sm:gap-y-6"
        >
          {sites.map((site) => {
            const statusMeta = STATUS_DOT_STYLES[site.status];
            const isDimmed = highlightStatus !== 'all' && site.status !== highlightStatus;
            const isHighlighted = highlightStatus !== 'all' && site.status === highlightStatus;

            return (
              <button
                key={site.id}
                type="button"
                onClick={() => onSelectSite(site.id)}
                data-status={site.status}
                data-dimmed={isDimmed ? 'true' : 'false'}
                aria-label={`${site.shortLabel} — ${site.evolutionTitle} (${site.statusLabel})`}
                className={`group flex flex-col items-center text-center p-1.5 sm:p-3 rounded-2xl transition-all duration-150 cursor-pointer focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                  isDimmed
                    ? 'opacity-25 grayscale-[40%]'
                    : isHighlighted
                    ? 'opacity-100 bg-white dark:bg-slate-900 ring-1 ring-slate-300 dark:ring-slate-700 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800'
                    : 'opacity-100 hover:bg-slate-200/70 dark:hover:bg-slate-800/80'
                }`}
              >
                <div className="relative">
                  <div className="w-[58px] h-[58px] sm:w-[76px] sm:h-[76px] md:w-[84px] md:h-[84px] rounded-2xl shadow-sm group-hover:shadow-md group-active:scale-95 transition-transform overflow-hidden">
                    <SiteIcon siteId={site.id} size={84} className="w-full h-full" />
                  </div>
                  {/* Pastille d'état dans le coin supérieur droit */}
                  <span
                    title={statusMeta.label}
                    aria-hidden="true"
                    className={`absolute -top-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full ring-2 ${statusMeta.bg} ${statusMeta.ring}`}
                  />
                </div>

                <span className="mt-2 font-display font-bold text-[12px] sm:text-sm text-slate-950 dark:text-slate-100 leading-tight line-clamp-1 w-full">
                  {site.shortLabel}
                </span>
                <span className="hidden sm:block text-[11px] text-slate-700 dark:text-slate-300 truncate max-w-full mt-0.5">
                  {site.currentName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bouton discret Bilan : 25 ans d'Internet en chiffres */}
      <div className="pt-2 flex justify-center">
        <button
          type="button"
          onClick={() => setBilanOpen(true)}
          className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[46px] rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-950 dark:text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
        >
          <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
          <span>📊 Bilan : 25 ans d&apos;Internet en chiffres</span>
        </button>
      </div>

      <footer className="pt-2 pb-6 text-center text-xs text-slate-700 dark:text-slate-300">
        RétroWeb+now · Suite Alphabette · 24 sites cultes · 100 % autonome hors-ligne, zéro publicité, zéro pistage.
      </footer>

      {/* Modale Bilan : 25 ans d'Internet en chiffres */}
      {bilanOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setBilanOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bilan-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88dvh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-950 dark:text-slate-50 shadow-2xl p-5 sm:p-7 space-y-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  Bilan global · 1999 vs Aujourd&apos;hui
                </p>
                <h2
                  id="bilan-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white mt-0.5 text-balance"
                >
                  25 ans d&apos;Internet en chiffres
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBilanOpen(false)}
                aria-label="Fermer le bilan 25 ans d'Internet"
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-900 dark:text-slate-100 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Répartition calculée des 24 sites */}
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm sm:text-base font-bold text-slate-950 dark:text-white">
                  Que sont devenus nos {stats.total} sites cultes ?
                </h3>
                <span className="text-xs font-mono-num text-slate-700 dark:text-slate-300">
                  Échantillon : 1982–2005 → 2026
                </span>
              </div>

              {/* Barre proportionnelle */}
              <div
                className="h-4 w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800"
                role="img"
                aria-label={`Répartition : ${stats.active} actifs (${stats.activePct}%), ${stats.transformed} transformés (${stats.transformedPct}%), ${stats.closed} fermés ou archivés (${stats.closedPct}%)`}
              >
                <div
                  style={{ width: `${(stats.active / stats.total) * 100}%` }}
                  className="bg-emerald-600 h-full transition-all"
                />
                <div
                  style={{ width: `${(stats.transformed / stats.total) * 100}%` }}
                  className="bg-amber-500 h-full transition-all"
                />
                <div
                  style={{ width: `${(stats.closed / stats.total) * 100}%` }}
                  className="bg-rose-600 h-full transition-all"
                />
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-2.5 sm:p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Actifs</span>
                  </div>
                  <div className="mt-1 font-mono-num text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                    {stats.active}
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 ml-1">
                      ({stats.activePct}%)
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 p-2.5 sm:p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" aria-hidden="true" />
                    <span>Transformés</span>
                  </div>
                  <div className="mt-1 font-mono-num text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                    {stats.transformed}
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 ml-1">
                      ({stats.transformedPct}%)
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-2.5 sm:p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800 dark:text-rose-300">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600 shrink-0" aria-hidden="true" />
                    <span>Fermés</span>
                  </div>
                  <div className="mt-1 font-mono-num text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                    {stats.closed}
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 ml-1">
                      ({stats.closedPct}%)
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* 4 comparaisons marquantes */}
            <section className="space-y-2.5">
              <h3 className="text-sm sm:text-base font-bold text-slate-950 dark:text-white">
                4 sauts technologiques majeurs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BILAN_COMPARISONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 p-3.5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 font-bold text-sm text-slate-950 dark:text-white">
                          <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
                          <span>{item.label}</span>
                        </div>
                        <span className="text-[11px] font-bold font-mono-num px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-200">
                          {item.highlight}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-xl bg-slate-100 dark:bg-slate-800/80 p-2.5">
                          <div className="text-[11px] text-slate-600 dark:text-slate-400">{item.beforeTitle}</div>
                          <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">{item.beforeValue}</div>
                        </div>
                        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-900/60 p-2.5">
                          <div className="text-[11px] text-emerald-800 dark:text-emerald-300">{item.nowTitle}</div>
                          <div className="font-bold text-emerald-950 dark:text-emerald-100 mt-0.5">{item.nowValue}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setBilanOpen(false)}
                className="px-5 py-2.5 min-h-[44px] rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface PhaseTwoStubProps {
  site: SiteDefinition;
  onGoHome: () => void;
  onOpenHistory: () => void;
}

export const PhaseTwoStubCard: React.FC<PhaseTwoStubProps> = ({
  site,
  onGoHome,
  onOpenHistory,
}) => {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-5 shadow-xs">
        <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden shadow-md">
          <SiteIcon siteId={site.id} size={80} className="w-full h-full" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400 font-mono-num">
            Site #{site.order} sur 24 · {site.statusLabel}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white text-balance">
            {site.evolutionTitle}
          </h1>
          <p className="text-base text-slate-700 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            {site.tagline}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-4 text-sm text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2.5">
          <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span className="font-semibold">Module prêt pour l&apos;étape 2/2</span>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          La fiche historique complète (frise et tableau Avant vs Aujourd&apos;hui) est déjà disponible dès maintenant dans
          le tiroir Histoire ci-dessus.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onOpenHistory}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Lire son histoire (90s → Aujourd&apos;hui)</span>
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 font-semibold text-sm transition-colors cursor-pointer"
          >
            Retour au lanceur 4×6
          </button>
        </div>
      </div>
    </div>
  );
};
