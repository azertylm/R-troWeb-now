import React, { useMemo, useState } from 'react';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Image as ImageIcon,
  Mic,
  Newspaper,
  PlaySquare,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { KNOWLEDGE_BASE, type SearchEntry } from '../data/sites';
import { searchKnowledgeBase } from '../utils/retrowebLogic';

interface GoogleModuleProps {
  onOpenSite?: (siteId: string) => void;
}

type SearchTab = 'tous' | 'ia' | 'images' | 'actualites' | 'videos';

const DISCOVER_CARDS = [
  {
    id: 'disc-1',
    source: 'Le Monde Tech',
    time: 'Il y a 2 h',
    title: 'Comment les moteurs de recherche sont passés de 10 liens bleus aux réponses générées par IA',
    query: 'Google',
    accent: 'from-blue-600 to-indigo-700',
    tag: 'Intelligence artificielle',
  },
  {
    id: 'disc-2',
    source: 'BnF & Patrimoine',
    time: 'Il y a 5 h',
    title: 'Skyblog aux archives nationales : ce que 2 milliards d’articles racontent des années 2000',
    query: 'Skyblog',
    accent: 'from-slate-700 to-rose-700',
    tag: 'Culture Web',
  },
  {
    id: 'disc-3',
    source: 'Numerama',
    time: 'Hier',
    title: 'Fermeture de Skype en mai 2025 : l’ultime chapitre de l’héritage MSN Messenger dans Teams',
    query: 'MSN Teams',
    accent: 'from-indigo-600 to-violet-700',
    tag: 'Messageries',
  },
  {
    id: 'disc-4',
    source: '01net',
    time: 'Il y a 2 jours',
    title: '56k contre Fibre 2 Gbit/s : la démonstration chiffrée qui donne le vertige',
    query: 'Fibre 56k',
    accent: 'from-orange-500 to-amber-600',
    tag: 'Télécoms',
  },
];

const RELATED_QUESTIONS = [
  {
    q: 'Pourquoi les anciennes adresses @hotmail.fr et @wanadoo.fr fonctionnent-elles encore ?',
    a: 'Les grands opérateurs (Microsoft pour Hotmail/Outlook, Orange pour Wanadoo) ont conservé les noms de domaine historiques lors de leurs fusions afin de ne pas couper l’accès aux comptes de millions d’utilisateurs.',
  },
  {
    q: 'Que reste-t-il des pages perso de MultiMania, Lycos et Voila ?',
    a: 'Lycos Europe et MultiMania ont fermé en 2009, et Voila.fr en janvier 2016. Seule une partie de ces pages est encore consultable via la Wayback Machine (Internet Archive).',
  },
  {
    q: 'Comment fonctionne le Mode IA de Google par rapport au PageRank de 1998 ?',
    a: 'En 1998, Google classait des pages grâce aux liens entrants (PageRank). Aujourd’hui, des modèles de langage synthétisent plusieurs sources vérifiées en un résumé structuré tout en conservant les liens sources.',
  },
];

export const GoogleModule: React.FC<GoogleModuleProps> = ({ onOpenSite }) => {
  const [queryInput, setQueryInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('tous');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toolHint, setToolHint] = useState<string | null>(null);

  const results = useMemo<SearchEntry[]>(() => {
    if (!activeQuery.trim()) return [];
    return searchKnowledgeBase(activeQuery, KNOWLEDGE_BASE);
  }, [activeQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuery(queryInput.trim());
    setToolHint(null);
  };

  const triggerQuickSearch = (term: string) => {
    setQueryInput(term);
    setActiveQuery(term);
    setActiveTab('tous');
    setToolHint(null);
  };

  const triggerSimulatedTool = (label: string, sampleTerm: string) => {
    setToolHint(`${label} simulé : recherche suggérée « ${sampleTerm} »`);
    setQueryInput(sampleTerm);
    setActiveQuery(sampleTerm);
  };

  const leadEntry = results[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Zone Recherche Google Moderne */}
      <section className={`transition-all ${activeQuery ? 'space-y-4' : 'pt-4 sm:pt-8 space-y-6 text-center'}`}>
        <div className={activeQuery ? 'flex flex-col sm:flex-row sm:items-center gap-4' : 'space-y-5'}>
          {/* Logo Google moderne sans-serif */}
          <button
            type="button"
            onClick={() => {
              setActiveQuery('');
              setQueryInput('');
              setToolHint(null);
            }}
            className={`font-display font-extrabold tracking-tight select-none cursor-pointer ${
              activeQuery ? 'text-2xl sm:text-3xl text-left' : 'text-5xl sm:text-6xl mx-auto block'
            }`}
            aria-label="Réinitialiser la recherche Google"
          >
            <span className="text-[#4285F4]">G</span>
            <span className="text-[#EA4335]">o</span>
            <span className="text-[#FBBC05]">o</span>
            <span className="text-[#4285F4]">g</span>
            <span className="text-[#34A853]">l</span>
            <span className="text-[#EA4335]">e</span>
          </button>

          {/* Barre de recherche en pilule arrondie */}
          <form onSubmit={handleSubmit} className={activeQuery ? 'flex-1 max-w-2xl' : 'max-w-2xl mx-auto w-full'}>
            <div className="flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 shadow-xs focus-within:ring-2 focus-within:ring-blue-500">
              <Search className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
              <label htmlFor="google-search-input" className="sr-only">
                Rechercher sur Google RétroWeb+now
              </label>
              <input
                id="google-search-input"
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Rechercher un site (ex. Skyblog, MSN, Wanadoo, Minitel)..."
                className="flex-1 min-w-0 bg-transparent text-slate-950 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 text-sm sm:text-base focus:outline-none py-1.5"
              />
              {queryInput && (
                <button
                  type="button"
                  onClick={() => {
                    setQueryInput('');
                    setActiveQuery('');
                  }}
                  aria-label="Effacer la recherche"
                  className="p-1.5 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => triggerSimulatedTool('Recherche vocale', 'MSN Teams')}
                aria-label="Recherche vocale simulée"
                className="p-2 rounded-full text-blue-600 dark:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Mic className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => triggerSimulatedTool('Google Lens', 'Skyblog BnF')}
                aria-label="Recherche visuelle Google Lens simulée"
                className="p-2 rounded-full text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        {toolHint && (
          <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">{toolHint}</p>
        )}

        {/* Suggestions rapides sur l'écran d'accueil Google */}
        {!activeQuery && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['Skyblog', 'MSN', 'Hotmail', 'Caramail', 'Wanadoo', 'AltaVista', 'Minitel'].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => triggerQuickSearch(term)}
                className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Onglets Google modernes */}
        {activeQuery && (
          <div
            role="tablist"
            aria-label="Filtres de recherche Google"
            className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800 pb-2"
          >
            {([
              { id: 'tous', label: 'Tous', icon: Search },
              { id: 'ia', label: 'Mode IA', icon: Sparkles },
              { id: 'images', label: 'Images', icon: ImageIcon },
              { id: 'actualites', label: 'Actualités', icon: Newspaper },
              { id: 'videos', label: 'Vidéos', icon: PlaySquare },
            ] as const).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ÉCRAN ACCUEIL GOOGLE : FIL DISCOVER */}
      {!activeQuery && (
        <section aria-label="Fil Discover Google" className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">Discover</h2>
            <span className="text-xs text-slate-600 dark:text-slate-400">Actualités tech & web moderne</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DISCOVER_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => triggerQuickSearch(card.query)}
                className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:border-blue-400 dark:hover:border-blue-600 transition-colors cursor-pointer"
              >
                <div className={`h-28 bg-gradient-to-br ${card.accent} p-4 flex flex-col justify-between text-white`}>
                  <span className="text-xs font-semibold text-white/90">{card.tag}</span>
                  <span className="font-mono-num text-xs text-white/80">Cliquer pour explorer →</span>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{card.source}</span>
                    <span aria-hidden="true">·</span>
                    <span>{card.time}</span>
                  </div>
                  <h3 className="font-bold text-slate-950 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 leading-snug">
                    {card.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* RÉSULTATS DE RECHERCHE */}
      {activeQuery && (
        <section aria-label="Résultats de recherche" className="space-y-6">
          {results.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
              <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                Aucun résultat dans la base RétroWeb+now pour « {activeQuery} »
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Essayez un mot-clé de la base des 15 fiches : <strong>Skyblog</strong>, <strong>MSN</strong>,{' '}
                <strong>Hotmail</strong>, <strong>Wanadoo</strong>, <strong>Lycos</strong>, <strong>Fibre</strong> ou{' '}
                <strong>Flash</strong>.
              </p>
              <button
                type="button"
                onClick={() => triggerQuickSearch('Google')}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold cursor-pointer"
              >
                Voir la fiche Google
              </button>
            </div>
          ) : (
            <>
              {/* Bloc Aperçu IA */}
              {leadEntry && (activeTab === 'tous' || activeTab === 'ia') && (
                <div className="rounded-2xl border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/30 p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-blue-900 dark:text-blue-200">
                      <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>Aperçu IA</span>
                    </div>
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      Synthèse basée sur {results.length} {results.length > 1 ? 'fiches' : 'fiche'}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-slate-950 dark:text-white">
                    {leadEntry.title}
                  </p>

                  <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                    {leadEntry.aiSummary.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>

                  {/* Sources cliquables */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-blue-200/70 dark:border-blue-900/70">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Sources :</span>
                    {results.slice(0, 3).map((src) => (
                      <button
                        key={src.id}
                        type="button"
                        onClick={() => {
                          if (src.siteId && onOpenSite) {
                            onOpenSite(src.siteId);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:border-blue-500 cursor-pointer"
                      >
                        <span>{src.domain}</span>
                        {src.siteId && <ExternalLink className="w-3 h-3" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Vue Images */}
              {activeTab === 'images' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {results.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => item.siteId && onOpenSite?.(item.siteId)}
                      className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden cursor-pointer hover:border-blue-500 transition-colors"
                    >
                      <div
                        className={`h-28 p-4 flex items-end font-display font-bold text-white ${
                          idx % 3 === 0
                            ? 'bg-gradient-to-br from-blue-600 to-indigo-800'
                            : idx % 3 === 1
                            ? 'bg-gradient-to-br from-emerald-600 to-teal-800'
                            : 'bg-gradient-to-br from-slate-700 to-slate-900'
                        }`}
                      >
                        <span className="text-sm line-clamp-2">{item.domain}</span>
                      </div>
                      <div className="p-3">
                        <div className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-2">
                          {item.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Liste principale de résultats (Tous / Actualités / Vidéos / Mode IA) */}
              {activeTab !== 'images' && (
                <div className="space-y-4">
                  {results.map((entry) => (
                    <article
                      key={entry.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                        <span className="truncate font-mono-num">{entry.url}</span>
                        <span>Mis à jour · {entry.updated}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-blue-700 dark:text-blue-400">
                        {entry.title}
                      </h3>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {entry.snippet}
                      </p>
                      {entry.siteId && onOpenSite && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => onOpenSite(entry.siteId!)}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
                          >
                            <span>Ouvrir le module dans RétroWeb+now</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {/* Autres questions posées (Accordéon moderne) */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">Autres questions posées</h3>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {RELATED_QUESTIONS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                        >
                          <span>{item.q}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 shrink-0 text-slate-500" />
                          ) : (
                            <ChevronDown className="w-4 h-4 shrink-0 text-slate-500" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
};
