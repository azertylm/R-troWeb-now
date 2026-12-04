import React from 'react';
import { ArrowLeft, BookOpen, ChevronDown, ChevronUp, Clock, X } from 'lucide-react';
import type { SiteDefinition } from '../data/sites';
import { SiteIcon } from './SiteIcons';

interface SiteNavBarProps {
  site: SiteDefinition;
  historyOpen: boolean;
  onToggleHistory: () => void;
  onGoHome: () => void;
}

export const SiteNavBar: React.FC<SiteNavBarProps> = ({
  site,
  historyOpen,
  onToggleHistory,
  onGoHome,
}) => {
  const statusColor =
    site.status === 'active'
      ? 'bg-emerald-600'
      : site.status === 'transformed'
      ? 'bg-amber-500'
      : 'bg-rose-500';

  return (
    <div className="no-print sticky top-[100px] sm:top-[108px] z-30 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-13 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Retour au lanceur Accueil"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Accueil</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <SiteIcon siteId={site.id} size={28} className="shrink-0 rounded-lg" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-display font-bold text-sm sm:text-base text-slate-950 dark:text-white truncate">
                  {site.evolutionTitle}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                <span className={`inline-block w-2 h-2 rounded-full ${statusColor}`} aria-hidden="true" />
                <span>{site.statusLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Fondé en {site.foundedYear}</span>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleHistory}
          aria-expanded={historyOpen}
          aria-controls="history-drawer-panel"
          className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            historyOpen
              ? 'bg-indigo-700 text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Histoire (90s → Aujourd&apos;hui)</span>
          <span className="sm:hidden">Histoire</span>
          {historyOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Tiroir dépliable Histoire (90s -> Aujourd'hui) */}
      {historyOpen && (
        <section
          id="history-drawer-panel"
          aria-label={`Histoire de ${site.legacyName} à ${site.currentName}`}
          className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shadow-lg max-h-[72vh] overflow-y-auto"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                  Dossier historique · {site.legacyName} → {site.currentName}
                </p>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white mt-0.5">
                  {site.tagline}
                </h2>
              </div>
              <button
                type="button"
                onClick={onToggleHistory}
                aria-label="Fermer le tiroir Histoire"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Frise chronologique rapide */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white mb-3">
                  <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Frise chronologique</span>
                </div>
                <ol className="space-y-3">
                  {site.timeline.map((step, index) => (
                    <li key={index} className="grid grid-cols-[88px_1fr] gap-3 text-sm">
                      <span className="font-mono-num font-bold text-indigo-700 dark:text-indigo-400">
                        {step.year}
                      </span>
                      <div>
                        <div className="font-semibold text-slate-950 dark:text-white">{step.title}</div>
                        <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm mt-0.5 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Mini-tableau Avant vs Aujourd'hui */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <h3 className="text-sm font-bold text-slate-950 dark:text-white mb-3">
                  Avant vs Aujourd&apos;hui (3 repères clés)
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                        <th className="py-2 pr-3 font-semibold">Indicateur</th>
                        <th className="py-2 px-3 font-semibold">Années 90-2000</th>
                        <th className="py-2 pl-3 font-semibold text-indigo-700 dark:text-indigo-400">Aujourd&apos;hui</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {site.comparison.map((row) => (
                        <tr key={row.label}>
                          <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-slate-100">{row.label}</td>
                          <td className="py-3 px-3 text-slate-700 dark:text-slate-300 font-mono-num text-xs sm:text-sm">
                            {row.before}
                          </td>
                          <td className="py-3 pl-3 font-semibold text-slate-950 dark:text-white font-mono-num text-xs sm:text-sm">
                            {row.now}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
