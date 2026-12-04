import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { KNOWLEDGE_BASE } from '../data/sites';
import { searchKnowledgeBase } from '../utils/retrowebLogic';

interface LycosModuleProps {
  onOpenSite?: (siteId: string) => void;
}

const COMPARE_ROWS = [
  {
    criterion: 'Part de marché recherche',
    y1999: 'Top 3 mondial (~15 % des recherches web)',
    now: '< 0,05 % (moteur de niche minimaliste)',
  },
  {
    criterion: 'Valorisation boursière',
    y1999: '12,5 milliards $ lors du rachat par Terra (2000)',
    now: 'Actif secondaire détenu par Brightcom Group',
  },
  {
    criterion: 'MultiMania & Tripod',
    y1999: 'Des millions de pages perso HTML en Europe',
    now: 'Fermés définitivement en février 2009',
  },
  {
    criterion: 'Caramail & portail Europe',
    y1999: 'Cœur du web francophone (Lycos Europe)',
    now: 'Liquidation 2009 · Caramail repris par GMX',
  },
];

export const LycosModule: React.FC<LycosModuleProps> = ({ onOpenSite }) => {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [eraView, setEraView] = useState<'both' | '1999' | 'now'>('both');

  const results = useMemo(() => {
    if (!submitted.trim()) return [];
    return searchKnowledgeBase(submitted, KNOWLEDGE_BASE);
  }, [submitted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(query.trim());
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Portail ultra-minimaliste lycos.com actuel */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 text-center space-y-6">
        <div className="space-y-1">
          <div className="font-display text-4xl sm:text-5xl font-black tracking-tight text-slate-950 dark:text-white">
            lycos<span className="text-rose-600">.</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Interface actuelle ultra-dépouillée de lycos.com (sans le portail surchargé des années 90)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex gap-2">
          <label htmlFor="lycos-search" className="sr-only">
            Rechercher sur Lycos
          </label>
          <input
            id="lycos-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher dans la base (ex. Lycos, Caramail, Google)..."
            className="flex-1 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-sm sm:text-base text-slate-950 dark:text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-slate-950 dark:bg-rose-600 hover:bg-slate-800 dark:hover:bg-rose-700 text-white font-semibold text-sm shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Chercher</span>
          </button>
        </form>

        {submitted && (
          <div className="text-left max-w-xl mx-auto pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>
                {results.length} résultat(s) pour « {submitted} »
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSubmitted('');
                }}
                className="text-rose-600 dark:text-rose-400 font-semibold hover:underline cursor-pointer"
              >
                Effacer
              </button>
            </div>
            {results.length === 0 ? (
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Aucun résultat trouvé. Essayez « Lycos », « Caramail » ou « AltaVista ».
              </p>
            ) : (
              <ul className="space-y-3">
                {results.slice(0, 4).map((item) => (
                  <li key={item.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 space-y-1">
                    <div className="font-bold text-sm text-slate-950 dark:text-white">{item.title}</div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{item.snippet}</p>
                    {item.siteId && onOpenSite && (
                      <button
                        type="button"
                        onClick={() => onOpenSite(item.siteId!)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
                      >
                        <span>Voir l’évolution complète</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Encadré pédagogique : le destin de Lycos */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
          Que s&apos;est-il passé après le « Va chercher ! » ?
        </h2>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          Valorisé à plus de <strong>12,5 milliards de dollars en 2000</strong> lors de son rachat par le groupe
          espagnol Terra Networks, Lycos dominait alors le web européen grâce à ses acquisitions (Caramail, MultiMania,
          Tripod). Mais l’éclatement de la bulle Internet et l’arrivée de Google ont brutalement inversé la tendance :{' '}
          <strong>Lycos Europe et MultiMania ferment définitivement en 2009</strong>. Aujourd’hui,{' '}
          <span className="font-mono-num">lycos.com</span> survit comme un moteur minimaliste discret détenu par
          Brightcom Group.
        </p>
      </section>

      {/* Comparateur interactif Lycos 1999 vs Aujourd'hui */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
            Comparateur : Lycos 1999 vs Aujourd&apos;hui
          </h2>
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start">
            {([
              { id: 'both', label: 'Face à face' },
              { id: '1999', label: 'Pic 1999' },
              { id: 'now', label: 'Aujourd’hui' },
            ] as const).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setEraView(mode.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  eraView === mode.id
                    ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {COMPARE_ROWS.map((row) => (
            <div key={row.criterion} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start">
              <div className="sm:col-span-3 font-bold text-sm text-slate-950 dark:text-white">{row.criterion}</div>
              {(eraView === 'both' || eraView === '1999') && (
                <div className={eraView === 'both' ? 'sm:col-span-4 text-sm text-slate-700 dark:text-slate-300' : 'sm:col-span-9 text-sm text-slate-800 dark:text-slate-200'}>
                  <span className="text-xs font-semibold text-slate-500 block sm:hidden">1999</span>
                  {row.y1999}
                </div>
              )}
              {eraView === 'both' && (
                <div className="hidden sm:flex sm:col-span-1 justify-center pt-0.5 text-slate-400">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
              {(eraView === 'both' || eraView === 'now') && (
                <div className={eraView === 'both' ? 'sm:col-span-4 text-sm font-medium text-rose-800 dark:text-rose-300' : 'sm:col-span-9 text-sm font-medium text-rose-800 dark:text-rose-300'}>
                  <span className="text-xs font-semibold text-slate-500 block sm:hidden">Aujourd&apos;hui</span>
                  {row.now}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
