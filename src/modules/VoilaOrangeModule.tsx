import React, { useState } from 'react';
import { CloudSun, Newspaper, Sparkles, Tv } from 'lucide-react';

const ORANGE_NEWS = [
  {
    id: 'n1',
    category: 'France',
    title: 'Déploiement fibre : plus de 90 % des foyers désormais raccordables en France',
    summary:
      'L’extinction progressive du réseau cuivre (ADSL) s’accélère commune par commune au profit de la fibre optique jusqu’à l’abonné.',
    time: 'Il y a 35 min',
  },
  {
    id: 'n2',
    category: 'Numérique',
    title: 'Comment les portails généralistes se sont réinventés pour le smartphone',
    summary:
      'Après la fermeture de Voila.fr en 2016, Orange.fr a regroupé l’actualité, la météo, le programme TV et la messagerie dans une interface unique.',
    time: 'Il y a 2 h',
  },
  {
    id: 'n3',
    category: 'Vie pratique',
    title: 'Transports, énergie et démarches : l’essentiel des nouveautés du mois',
    summary:
      'Tour d’horizon clair des services publics dématérialisés et des bons réflexes pour sécuriser ses comptes en ligne.',
    time: 'Aujourd’hui',
  },
];

const WEATHER_CITIES: Record<
  string,
  { temp: number; condition: string; days: { day: string; min: number; max: number; desc: string }[] }
> = {
  Paris: {
    temp: 11,
    condition: 'Éclaircies',
    days: [
      { day: 'Jeu', min: 6, max: 11, desc: 'Éclaircies' },
      { day: 'Ven', min: 5, max: 10, desc: 'Nuageux' },
      { day: 'Sam', min: 7, max: 13, desc: 'Soleil' },
      { day: 'Dim', min: 6, max: 12, desc: 'Averses' },
      { day: 'Lun', min: 4, max: 9, desc: 'Clair' },
    ],
  },
  Lyon: {
    temp: 13,
    condition: 'Ensoleillé',
    days: [
      { day: 'Jeu', min: 5, max: 13, desc: 'Soleil' },
      { day: 'Ven', min: 6, max: 14, desc: 'Soleil' },
      { day: 'Sam', min: 8, max: 15, desc: 'Voilé' },
      { day: 'Dim', min: 7, max: 12, desc: 'Pluie fine' },
      { day: 'Lun', min: 4, max: 10, desc: 'Éclaircies' },
    ],
  },
  Marseille: {
    temp: 16,
    condition: 'Grand soleil',
    days: [
      { day: 'Jeu', min: 10, max: 16, desc: 'Soleil' },
      { day: 'Ven', min: 11, max: 17, desc: 'Soleil' },
      { day: 'Sam', min: 10, max: 16, desc: 'Mistral' },
      { day: 'Dim', min: 9, max: 15, desc: 'Clair' },
      { day: 'Lun', min: 10, max: 16, desc: 'Soleil' },
    ],
  },
  Bordeaux: {
    temp: 14,
    condition: 'Doux & voilé',
    days: [
      { day: 'Jeu', min: 8, max: 14, desc: 'Voilé' },
      { day: 'Ven', min: 9, max: 15, desc: 'Averses' },
      { day: 'Sam', min: 8, max: 14, desc: 'Éclaircies' },
      { day: 'Dim', min: 7, max: 13, desc: 'Soleil' },
      { day: 'Lun', min: 8, max: 14, desc: 'Voilé' },
    ],
  },
};

const TV_PROGRAMS = [
  { channel: 'TF1', tnt: '1', category: 'Divertissement', time: '21h10', title: 'Grande soirée jeu & culture générale' },
  { channel: 'France 2', tnt: '2', category: 'Magazine', time: '21h05', title: 'Envoyé Spécial : Les coulisses du web' },
  { channel: 'France 3', tnt: '3', category: 'Fiction', time: '21h10', title: 'Polar en région (Inédit)' },
  { channel: 'Arte', tnt: '7', category: 'Documentaire', time: '20h55', title: 'Histoire de l’Internet européen (1982–2026)' },
  { channel: 'M6', tnt: '6', category: 'Magazine', time: '21h10', title: 'Capital : Télécoms et pouvoir d’achat' },
];

const HOROSCOPE_SIGNS: Record<string, string> = {
  Bélier: 'Belle dynamique sur vos projets personnels : une idée mise de côté retrouve tout son sens aujourd’hui.',
  Taureau: 'Journée propice au calme et à l’organisation. Prenez le temps de trier l’essentiel.',
  Gémeaux: 'Échanges fluides et nouvelles rencontres constructives au programme.',
  Cancer: 'Écoutez votre intuition : un proche apprécie particulièrement votre disponibilité.',
  Lion: 'Votre enthousiasme entraîne votre entourage dans une belle dynamique collective.',
  Vierge: 'Précision et clarté : vous avancez efficacement sur vos démarches en cours.',
  Balance: 'Harmonie retrouvée dans vos échanges, moment idéal pour clôturer un dossier.',
  Scorpion: 'Concentration au sommet : une solution simple débloque une situation ancienne.',
  Sagittaire: 'Envie d’évasion et de découvertes culturelles : suivez votre curiosité.',
  Capricorne: 'Persévérance récompensée, les bases posées ces dernières semaines portent leurs fruits.',
  Verseau: 'Créativité originale : partagez vos idées, elles trouveront un écho favorable.',
  Poissons: 'Douceur et recul : accordez-vous une pause loin des écrans en fin de journée.',
};

export const VoilaOrangeModule: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState(ORANGE_NEWS[0]);
  const [city, setCity] = useState<string>('Paris');
  const [tvFilter, setTvFilter] = useState<'Tous' | 'Documentaire' | 'Magazine' | 'Fiction'>('Tous');
  const [sign, setSign] = useState<string>('Bélier');

  const weather = WEATHER_CITIES[city];
  const filteredTv =
    tvFilter === 'Tous' ? TV_PROGRAMS : TV_PROGRAMS.filter((p) => p.category === tvFilter);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      {/* Bandeau discret Voila -> Orange */}
      <div className="rounded-2xl bg-slate-950 text-white px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-[#FF7900] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
            o
          </span>
          <span className="font-display font-extrabold text-base sm:text-lg">Portail Orange.fr</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Voila.fr a fermé en janvier 2016 — Ses services ont rejoint le portail Orange.
        </p>
      </div>

      {/* 4 widgets modernes interactifs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 1. Fil Actualités */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-950 dark:text-white">
            <Newspaper className="w-5 h-5 text-[#FF7900]" />
            <h2>Fil Actualités</h2>
          </div>

          <div className="space-y-2.5">
            {ORANGE_NEWS.map((item) => {
              const active = selectedArticle.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedArticle(item)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#FF7900] bg-orange-50/70 dark:bg-orange-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#c25900] dark:text-orange-400">
                    {item.category} · {item.time}
                  </div>
                  <div className="font-bold text-sm sm:text-base text-slate-950 dark:text-white mt-0.5">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-1">
            <div className="text-xs font-bold text-slate-500">À la une — Lecture rapide</div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{selectedArticle.summary}</p>
          </div>
        </section>

        {/* 2. Météo moderne sur 5 jours */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-base font-extrabold text-slate-950 dark:text-white">
              <CloudSun className="w-5 h-5 text-[#FF7900]" />
              <h2>Météo (5 jours)</h2>
            </div>
            <label htmlFor="orange-city" className="sr-only">
              Choisir une ville météo
            </label>
            <select
              id="orange-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-sm font-semibold text-slate-950 dark:text-white"
            >
              {Object.keys(WEATHER_CITIES).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl bg-slate-950 text-white p-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-orange-400">{city}</div>
              <div className="text-sm text-slate-300">{weather.condition}</div>
            </div>
            <div className="font-mono-num text-4xl font-extrabold">{weather.temp}°C</div>
          </div>

          <div className="grid grid-cols-5 gap-2 text-center">
            {weather.days.map((d) => (
              <div
                key={d.day}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-2 space-y-1"
              >
                <div className="text-xs font-bold text-slate-950 dark:text-white">{d.day}</div>
                <div className="font-mono-num text-xs font-extrabold text-[#c25900] dark:text-orange-400">
                  {d.max}°
                </div>
                <div className="font-mono-num text-[11px] text-slate-500">{d.min}°</div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400 truncate">{d.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Programme TV de ce soir */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-base font-extrabold text-slate-950 dark:text-white">
              <Tv className="w-5 h-5 text-[#FF7900]" />
              <h2>Programme TV de ce soir (TNT)</h2>
            </div>
            <div className="flex flex-wrap gap-1">
              {(['Tous', 'Documentaire', 'Magazine', 'Fiction'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTvFilter(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    tvFilter === cat
                      ? 'bg-[#FF7900] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredTv.map((prog) => (
              <div key={prog.channel} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-slate-950 dark:bg-slate-800 text-white font-mono-num text-xs font-bold flex items-center justify-center shrink-0">
                    {prog.tnt}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-slate-950 dark:text-white truncate">{prog.title}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {prog.channel} · {prog.category}
                    </div>
                  </div>
                </div>
                <span className="font-mono-num text-xs font-bold text-[#c25900] dark:text-orange-400 shrink-0">
                  {prog.time}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Horoscope moderne */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 text-base font-extrabold text-slate-950 dark:text-white">
            <Sparkles className="w-5 h-5 text-[#FF7900]" />
            <h2>Horoscope du jour</h2>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {Object.keys(HOROSCOPE_SIGNS).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSign(s)}
                className={`px-2 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  sign === s
                    ? 'bg-slate-950 text-white dark:bg-[#FF7900] dark:text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900 p-4">
            <div className="font-bold text-sm text-slate-950 dark:text-white mb-1">{sign}</div>
            <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{HOROSCOPE_SIGNS[sign]}</p>
          </div>
        </section>
      </div>
    </div>
  );
};
