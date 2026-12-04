import React, { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Newspaper, Search, Star, TrendingUp } from 'lucide-react';

interface NewsItem {
  id: string;
  cat: 'France' | 'Tech' | 'Sport' | 'Culture';
  title: string;
  source: string;
  time: string;
  body: string;
}

const YAHOO_NEWS: NewsItem[] = [
  {
    id: 'yn-1',
    cat: 'Tech',
    title: 'Yahoo! Finance reste l’une des plateformes boursières les plus consultées au monde',
    source: 'Yahoo! Actualités',
    time: 'Il y a 1 h',
    body: 'Malgré la concurrence intense des moteurs de recherche, Yahoo! a su concentrer ses forces sur l’actualité éditoriale, Yahoo! Mail et les données financières en temps réel.',
  },
  {
    id: 'yn-2',
    cat: 'France',
    title: 'Économie numérique : les ménages français plébiscitent les applis sans publicité',
    source: 'AFP / Yahoo!',
    time: 'Il y a 2 h',
    body: 'Les utilisateurs accordent une importance grandissante à la simplicité d’usage, à la protection des données personnelles et au fonctionnement hors-ligne.',
  },
  {
    id: 'yn-3',
    cat: 'Sport',
    title: 'Football & Tennis : le calendrier chargé des grandes compétitions internationales',
    source: 'Yahoo! Sport',
    time: 'Il y a 4 h',
    body: 'Suivi minute par minute, résumés vidéo et statistiques avancées accompagnent désormais chaque rencontre sur mobile.',
  },
  {
    id: 'yn-4',
    cat: 'Culture',
    title: 'Nostalgie des années 2000 : pourquoi l’esthétique du web historique fascine la Gen Z',
    source: 'Yahoo! Culture',
    time: 'Hier',
    body: 'Expositions muséales, archives BnF et livres dédiés redonnent vie aux pionniers d’Internet tout en mesurant le chemin parcouru.',
  },
];

interface StockItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  positive: boolean;
  points: string;
}

const STOCKS: StockItem[] = [
  { symbol: '^FCHI', name: 'CAC 40', price: '7 842,15', change: '+0,64 %', positive: true, points: '0,22 15,18 30,20 45,14 60,11 75,13 90,7' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: '238,40 $', change: '+1,12 %', positive: true, points: '0,24 15,21 30,19 45,17 60,14 75,10 90,6' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '146,85 $', change: '+2,84 %', positive: true, points: '0,26 15,20 30,22 45,15 60,10 75,8 90,4' },
  { symbol: 'MSFT', name: 'Microsoft', price: '449,20 $', change: '-0,32 %', positive: false, points: '0,10 15,12 30,11 45,15 60,17 75,16 90,19' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '188,75 $', change: '+0,95 %', positive: true, points: '0,22 15,21 30,17 45,18 60,14 75,11 90,8' },
];

const WATCHLIST_KEY = 'retroweb_yahoo_watchlist_v1';

export const YahooModule: React.FC = () => {
  const [tab, setTab] = useState<'actu' | 'finance' | 'disparus'>('actu');
  const [category, setCategory] = useState<'Toutes' | 'France' | 'Tech' | 'Sport' | 'Culture'>('Toutes');
  const [query, setQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem>(YAHOO_NEWS[0]);
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WATCHLIST_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['^FCHI', 'NVDA'];
    } catch {
      return ['^FCHI', 'NVDA'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    } catch {
      // Ignore
    }
  }, [watchlist]);

  const toggleWatch = (symbol: string) => {
    setWatchlist((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  const filteredNews = useMemo(() => {
    const q = query.trim().toLowerCase();
    return YAHOO_NEWS.filter((item) => {
      if (category !== 'Toutes' && item.cat !== category) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.body.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      {/* En-tête Yahoo! violet signature */}
      <div className="rounded-2xl bg-[#6001D2] text-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="font-display font-black text-2xl sm:text-3xl tracking-tight">yahoo!</div>
          <div className="flex-1 max-w-md flex items-center gap-2 rounded-full bg-white px-4 py-2 text-slate-900">
            <Search className="w-4 h-4 text-[#6001D2] shrink-0" />
            <label htmlFor="yahoo-search" className="sr-only">
              Rechercher sur Yahoo! France
            </label>
            <input
              id="yahoo-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrer les actualités Yahoo! France..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {([
            { id: 'actu', label: 'Actualités', icon: Newspaper },
            { id: 'finance', label: 'Yahoo! Finance', icon: TrendingUp },
            { id: 'disparus', label: 'Services disparus', icon: HelpCircle },
          ] as const).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  tab === t.id ? 'bg-white text-[#6001D2]' : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ONGLET 1 : ACTUALITÉS */}
      {tab === 'actu' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['Toutes', 'France', 'Tech', 'Sport', 'Culture'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                  category === cat
                    ? 'bg-[#6001D2] text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-3">
              {filteredNews.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedNews(item)}
                  className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                    selectedNews.id === item.id
                      ? 'border-[#6001D2] bg-purple-50/50 dark:bg-purple-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-purple-400'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#6001D2] dark:text-purple-400">
                    {item.cat} · {item.source} · {item.time}
                  </div>
                  <h2 className="font-bold text-base text-slate-950 dark:text-white mt-1">{item.title}</h2>
                </button>
              ))}
            </div>

            <article className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 self-start">
              <div className="text-xs font-semibold text-[#6001D2] dark:text-purple-400">
                {selectedNews.cat} · {selectedNews.source}
              </div>
              <h3 className="text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                {selectedNews.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedNews.body}
              </p>
            </article>
          </div>
        </div>
      )}

      {/* ONGLET 2 : YAHOO! FINANCE */}
      {tab === 'finance' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
                Marchés &amp; Valeurs suivies
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Données simulées hors-ligne · Cliquez sur l&apos;étoile pour ajouter à vos favoris ({watchlist.length})
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  <th className="py-3 px-4">Suivi</th>
                  <th className="py-3 px-4">Valeur</th>
                  <th className="py-3 px-4">Tendance</th>
                  <th className="py-3 px-4 text-right">Cours</th>
                  <th className="py-3 px-4 text-right">Var.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {STOCKS.map((st) => {
                  const isWatched = watchlist.includes(st.symbol);
                  return (
                    <tr key={st.symbol} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => toggleWatch(st.symbol)}
                          aria-label={isWatched ? `Retirer ${st.name} des favoris` : `Suivre ${st.name}`}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              isWatched ? 'text-amber-500 fill-amber-500' : 'text-slate-400'
                            }`}
                          />
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-950 dark:text-white">{st.name}</div>
                        <div className="font-mono-num text-xs text-slate-500">{st.symbol}</div>
                      </td>
                      <td className="py-3 px-4">
                        <svg width="90" height="30" viewBox="0 0 90 30" aria-hidden="true">
                          <polyline
                            fill="none"
                            stroke={st.positive ? '#059669' : '#e11d48'}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={st.points}
                          />
                        </svg>
                      </td>
                      <td className="py-3 px-4 text-right font-mono-num font-bold text-slate-950 dark:text-white">
                        {st.price}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono-num font-bold ${
                          st.positive ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {st.change}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ONGLET 3 : SERVICES DISPARUS (YAHOO! Q/R) */}
      {tab === 'disparus' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
            Fermeture de Yahoo! Questions/Réponses (4 mai 2021)
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Lancé en 2005, <strong>Yahoo! Questions/Réponses</strong> a rassemblé pendant 16 ans des centaines de
            millions de questions parfois sérieuses, souvent insolites. Le service a fermé définitivement le{' '}
            <strong>4 mai 2021</strong>, remplacé dans les usages par <strong>Reddit</strong>, <strong>Quora</strong> et
            les assistants d&apos;intelligence artificielle.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {[
              { name: 'Reddit', note: 'Communautés thématiques modérées et réponses votées.' },
              { name: 'Quora', note: 'Questions-réponses d’experts et retours d’expérience.' },
              { name: 'Assistants IA', note: 'Réponses synthétiques instantanées sur tout sujet.' },
            ].map((rep) => (
              <div key={rep.name} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
                <div className="font-bold text-slate-950 dark:text-white">{rep.name}</div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-1">{rep.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
