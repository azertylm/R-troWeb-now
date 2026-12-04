import React, { useMemo, useState } from 'react';
import { Activity, Newspaper, Trophy } from 'lucide-react';

interface LiveMatch {
  id: string;
  sport: 'Football' | 'NBA' | 'Formule 1' | 'Tennis';
  competition: string;
  status: string;
  home: string;
  away: string;
  score: string;
  stats: { label: string; homeVal: string; awayVal: string }[];
}

const LIVE_MATCHES: LiveMatch[] = [
  {
    id: 'lm-1',
    sport: 'Football',
    competition: 'Ligue 1 · Direct',
    status: "74'",
    home: 'Paris SG',
    away: 'Olympique Lyonnais',
    score: '2 - 1',
    stats: [
      { label: 'Possession', homeVal: '61 %', awayVal: '39 %' },
      { label: 'Tirs cadrés', homeVal: '7', awayVal: '4' },
      { label: 'Expected Goals (xG)', homeVal: '2,14', awayVal: '1,08' },
    ],
  },
  {
    id: 'lm-2',
    sport: 'NBA',
    competition: 'Saison régulière · Q4',
    status: '03:18',
    home: 'San Antonio Spurs',
    away: 'Boston Celtics',
    score: '108 - 104',
    stats: [
      { label: 'Points leader', homeVal: '31 pts', awayVal: '28 pts' },
      { label: 'Rebonds', homeVal: '47', awayVal: '41' },
      { label: 'Passes décisives', homeVal: '29', awayVal: '24' },
    ],
  },
  {
    id: 'lm-3',
    sport: 'Formule 1',
    competition: 'Grand Prix · Tour 44/58',
    status: 'Live',
    home: 'Ch. Leclerc (FER)',
    away: 'L. Norris (MCL)',
    score: '+1,42 s',
    stats: [
      { label: 'Meilleur tour', homeVal: '1:18.412', awayVal: '1:18.690' },
      { label: 'Pneus actuels', homeVal: 'Durs (18 trs)', awayVal: 'Mediums (12 trs)' },
      { label: 'Vitesse de pointe', homeVal: '334 km/h', awayVal: '331 km/h' },
    ],
  },
  {
    id: 'lm-4',
    sport: 'Tennis',
    competition: 'Masters 1000 · Set 3',
    status: '40-30',
    home: 'C. Alcaraz',
    away: 'J. Sinner',
    score: '6-4, 4-6, 5-4',
    stats: [
      { label: 'Aces', homeVal: '9', awayVal: '11' },
      { label: '1re balle passée', homeVal: '68 %', awayVal: '71 %' },
      { label: 'Coups gagnants', homeVal: '34', awayVal: '31' },
    ],
  },
];

const SPORT_NEWS = [
  {
    id: 'sn-1',
    sport: 'Football' as const,
    time: 'Il y a 18 min',
    title: 'Comment la data (xG, heatmaps) a transformé les directs de L’Équipe depuis 1998',
    summary: 'Fini le simple score actualisé en pressant F5 : les statistiques temps réel accompagnent chaque action.',
  },
  {
    id: 'sn-2',
    sport: 'NBA' as const,
    time: 'Il y a 1 h',
    title: 'Nuit NBA : nouvelle performance complète avec 31 points, 13 rebonds et 6 passes',
    summary: 'Les résumés vidéo verticaux et alertes matinales remplacent les vieux tableaux texte du lendemain.',
  },
  {
    id: 'sn-3',
    sport: 'Formule 1' as const,
    time: 'Il y a 2 h',
    title: 'Stratégie pneumatique : les arrêts au stand décisifs de la fin de saison',
    summary: 'Télémétrie en direct, écarts au millième et analyses radio intégrées au fil live.',
  },
  {
    id: 'sn-4',
    sport: 'Tennis' as const,
    time: 'Il y a 3 h',
    title: 'Un duel en trois sets haletant : les clés tactiques du retour de service',
    summary: 'Suivi point par point avec statistiques de vitesse de balle et zones d’impact.',
  },
];

export const LequipeModule: React.FC = () => {
  const [tab, setTab] = useState<'une' | 'directs' | 'sports'>('une');
  const [sportFilter, setSportFilter] = useState<'Tous' | 'Football' | 'NBA' | 'Formule 1' | 'Tennis'>('Tous');
  const [selectedMatch, setSelectedMatch] = useState<LiveMatch>(LIVE_MATCHES[0]);

  const filteredNews = useMemo(
    () => (sportFilter === 'Tous' ? SPORT_NEWS : SPORT_NEWS.filter((n) => n.sport === sportFilter)),
    [sportFilter]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* Bandeau rouge signature L'Équipe */}
      <header className="rounded-2xl bg-[#E30613] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-black italic text-2xl sm:text-3xl tracking-tight">L&apos;ÉQUIPE</h1>
          <p className="text-xs sm:text-sm text-red-100">
            Directs temps réel · Statistiques avancées · Podcasts &amp; Chaîne TV
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'une', label: 'À la une', icon: Newspaper },
            { id: 'directs', label: 'Directs', icon: Activity },
            { id: 'sports', label: 'Sports', icon: Trophy },
          ] as const).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  tab === t.id ? 'bg-white text-[#E30613]' : 'bg-black/20 hover:bg-black/30 text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Bandeau scores en direct cliquables */}
      <section aria-label="Scores en direct simulés" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LIVE_MATCHES.map((m) => {
          const active = selectedMatch.id === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setSelectedMatch(m);
                setTab('directs');
              }}
              className={`text-left rounded-2xl border p-3.5 transition-colors cursor-pointer ${
                active
                  ? 'border-[#E30613] bg-red-50/60 dark:bg-red-950/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-red-400'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#E30613] dark:text-red-400">{m.competition}</span>
                <span className="font-mono-num font-bold text-slate-600 dark:text-slate-300">{m.status}</span>
              </div>
              <div className="font-bold text-sm text-slate-950 dark:text-white mt-1.5 truncate">
                {m.home} vs {m.away}
              </div>
              <div className="font-mono-num text-base font-black text-slate-950 dark:text-white mt-1">{m.score}</div>
            </button>
          );
        })}
      </section>

      {/* Fiche statistiques détaillées du match sélectionné */}
      {tab === 'directs' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <div className="text-xs font-bold text-[#E30613] dark:text-red-400">
                {selectedMatch.sport} · {selectedMatch.competition} ({selectedMatch.status})
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white mt-1">
                {selectedMatch.home} — {selectedMatch.away}
              </h2>
            </div>
            <div className="font-mono-num text-2xl sm:text-3xl font-black text-[#E30613] dark:text-red-400">
              {selectedMatch.score}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-950 dark:text-white">Statistiques en direct (simulées)</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {selectedMatch.stats.map((st) => (
                <div key={st.label} className="py-3 grid grid-cols-3 items-center text-sm font-mono-num">
                  <span className="font-bold text-slate-950 dark:text-white">{st.homeVal}</span>
                  <span className="text-center font-sans text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {st.label}
                  </span>
                  <span className="text-right font-bold text-slate-950 dark:text-white">{st.awayVal}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fil d'actualités filtrable (À la une / Sports) */}
      {tab !== 'directs' && (
        <section className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['Tous', 'Football', 'NBA', 'Formule 1', 'Tennis'] as const).map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSportFilter(sp)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  sportFilter === sp
                    ? 'bg-[#E30613] text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredNews.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <div className="text-xs font-bold text-[#E30613] dark:text-red-400">
                  {item.sport} · {item.time}
                </div>
                <h2 className="font-display font-extrabold text-base sm:text-lg text-slate-950 dark:text-white leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
