import React, { useState } from 'react';
import { Archive, Pause, Play, Radio, Users } from 'lucide-react';

interface ArchivedBlog {
  id: string;
  slug: string;
  era: string;
  themeLabel: string;
  author: string;
  title: string;
  visits: string;
  coms: string;
  excerpt: string;
  sampleComments: { author: string; text: string }[];
  accent: string;
}

const ARCHIVED_BLOGS: ArchivedBlog[] = [
  {
    id: 'blog-1',
    slug: 'x-louloute-du-75.skyrock.com',
    era: '2005–2008',
    themeLabel: 'Vie de lycée & sorties',
    author: 'Julie (16 ans à l’époque)',
    title: 'Soirée de fin d’année + photos de la bande (lâchez vos coms !)',
    visits: '48 210 visites',
    coms: '1 940 commentaires',
    excerpt:
      '« Bienvenue sur mon blog ! Ici pas de rageux, que des amis et de la bonne humeur. Chaque com laissé est rendu en double, merci à ma meilleure amie Chloé pour le montage Photofiltre ! »',
    sampleComments: [
      { author: 'chloe-du-92', text: 'Trooop bien cette journée !! +5 pour ton blog ma belle' },
      { author: 'kevin-sk8', text: 'Super montage, passe voir mon nouvel article stp' },
    ],
    accent: 'from-rose-600 to-pink-700',
  },
  {
    id: 'blog-2',
    slug: 'rap-francais-classic.skyrock.com',
    era: '2004–2009',
    themeLabel: 'Musique & Rap FR',
    author: 'Mehdi',
    title: 'Top 10 des freestyles Planète Rap qui ont marqué la décennie',
    visits: '182 400 visites',
    coms: '4 120 commentaires',
    excerpt:
      '« Tous les soirs à 20h sur Skyrock, le rendez-vous incontournable. Voici ma sélection des meilleurs couplets enregistrés sur cassette puis convertis en MP3. »',
    sampleComments: [
      { author: 'samir93', text: 'Lourd le classement, il manque juste le freestyle de 2006 !' },
      { author: 'nina-rnb', text: 'Merci pour les découvertes, je kiffe ton blog' },
    ],
    accent: 'from-slate-800 to-slate-950',
  },
  {
    id: 'blog-3',
    slug: 'manga-drawing-passion.skyrock.com',
    era: '2006–2010',
    themeLabel: 'Dessin & Manga',
    author: 'Tom',
    title: 'Mes premiers dessins scannés au feutre noir (Naruto & One Piece)',
    visits: '64 900 visites',
    coms: '1 310 commentaires',
    excerpt:
      '« J’ai passé tout le dimanche à encrer cette planche. Dites-moi en commentaire quel personnage je dois dessiner pour le prochain article ! »',
    sampleComments: [
      { author: 'sakura-art', text: 'Tes ombres sont incroyables, tu as trop progressé !' },
    ],
    accent: 'from-indigo-700 to-blue-800',
  },
  {
    id: 'blog-4',
    slug: 'tuning-scooter-50cc.skyrock.com',
    era: '2003–2007',
    themeLabel: 'Passion Mécanique',
    author: 'Romain',
    title: 'Avant / Après : peinture métallisée sur mon MBK Booster',
    visits: '95 300 visites',
    coms: '2 450 commentaires',
    excerpt:
      '« Trois semaines dans le garage avec mon cousin pour refaire les carénages. Photos prises avec mon premier téléphone Sony Ericsson 2 mégapixels ! »',
    sampleComments: [
      { author: 'alex-moto', text: 'Propre la peinture, ça brille bien !' },
    ],
    accent: 'from-amber-600 to-orange-700',
  },
];

const SKYROCK_SHOWS = [
  { time: '06h00 – 09h15', name: 'Le Morning de Difool', desc: 'Actualité, défis, appels auditeurs et hits rap/RnB.' },
  { time: '16h00 – 20h00', name: 'Fred & les nouveautés', desc: 'Les sorties streaming et exclusivités francophones.' },
  { time: '20h00 – 21h00', name: 'Planète Rap', desc: 'L’émission culte en direct, filmée et rediffusée sur YouTube & TikTok.' },
  { time: '21h00 – 00h00', name: 'La Radio Libre', desc: 'Libre antenne emblématique en FM, DAB+ et application mobile.' },
];

const SUCCESSORS = [
  {
    name: 'Instagram',
    skyblogEquivalent: 'Albums photos, légendes et « amis préférés »',
    evolution: 'Photos instantanées sur smartphone, Stories 24h et algorithme visuel.',
  },
  {
    name: 'TikTok',
    skyblogEquivalent: 'Créativité ado, défis viraux et découvertes musicales',
    evolution: 'Vidéo courte verticale 9:16 et recommandations ultra-rapides.',
  },
  {
    name: 'BeReal',
    skyblogEquivalent: 'Journal du quotidien entre vrais amis sans filtre',
    evolution: 'Photo quotidienne synchronisée, intimité retrouvée loin des compteurs publics.',
  },
];

export const SkyblogModule: React.FC = () => {
  const [tab, setTab] = useState<'archives' | 'skyrock' | 'heritiers'>('archives');
  const [selectedBlogId, setSelectedBlogId] = useState<string>(ARCHIVED_BLOGS[0].id);
  const [playingRadio, setPlayingRadio] = useState(false);

  const selectedBlog = ARCHIVED_BLOGS.find((b) => b.id === selectedBlogId) || ARCHIVED_BLOGS[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* En-tête Musée Numérique / Archive Culturelle */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
              Fermé le 21 août 2023 — Archivé par la BnF et l&apos;INA
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Archive culturelle Skyblog (2002–2023)
            </h1>
          </div>
          <div className="flex items-center gap-4 text-right font-mono-num">
            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">30 M+</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">blogs créés</div>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <div className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">2 Md</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">articles publiés</div>
            </div>
          </div>
        </div>

        {/* Navigation interne 3 onglets */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          {([
            { id: 'archives', label: 'Explorateur d’archives', icon: Archive },
            { id: 'skyrock', label: 'Skyrock aujourd’hui', icon: Radio },
            { id: 'heritiers', label: 'Qui a remplacé Skyblog ?', icon: Users },
          ] as const).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ONGLET 1 : EXPLORATEUR D'ARCHIVES */}
      {tab === 'archives' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3">
            {ARCHIVED_BLOGS.map((blog) => (
              <button
                key={blog.id}
                type="button"
                onClick={() => setSelectedBlogId(blog.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                  selectedBlog.id === blog.id
                    ? 'border-slate-950 dark:border-white bg-white dark:bg-slate-900 shadow-xs'
                    : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-900'
                }`}
              >
                <div className="text-xs font-mono-num text-slate-600 dark:text-slate-400">
                  {blog.era} · {blog.themeLabel}
                </div>
                <div className="font-bold text-sm sm:text-base text-slate-950 dark:text-white mt-1">
                  {blog.slug}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {blog.visits} · {blog.coms}
                </div>
              </button>
            ))}
          </div>

          <article className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div className={`bg-gradient-to-r ${selectedBlog.accent} text-white p-5 space-y-1`}>
              <div className="text-xs font-mono-num text-white/80">
                Archive BnF / INA · {selectedBlog.slug}
              </div>
              <h2 className="text-xl font-extrabold">{selectedBlog.title}</h2>
              <div className="text-xs text-white/90">
                Par {selectedBlog.author} · Période {selectedBlog.era}
              </div>
            </div>

            <div className="p-5 space-y-5">
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed italic">
                {selectedBlog.excerpt}
              </p>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 text-xs sm:text-sm font-mono-num">
                <div>
                  <span className="text-slate-500 block text-xs">Audience archivée</span>
                  <strong className="text-slate-950 dark:text-white">{selectedBlog.visits}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block text-xs">Commentaires (« coms »)</span>
                  <strong className="text-slate-950 dark:text-white">{selectedBlog.coms}</strong>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Extraits de commentaires d&apos;époque
                </h3>
                {selectedBlog.sampleComments.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-sm"
                  >
                    <span className="font-bold text-slate-950 dark:text-white">{c.author}</span>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}

      {/* ONGLET 2 : SKYROCK AUJOURD'HUI */}
      {tab === 'skyrock' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6">
          <div className="rounded-2xl bg-slate-950 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-rose-400">Skyrock Radio · Premier sur le Rap</div>
              <h2 className="text-xl font-extrabold mt-1">
                {playingRadio ? 'En écoute simulée : Skyrock FM & DAB+ (Direct)' : 'Lecteur Skyrock FM / Webradios'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Si les Skyblogs ont fermé en 2023, la radio Skyrock continue d’émettre partout en FM, DAB+ et mobile.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPlayingRadio((p) => !p)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shrink-0 cursor-pointer"
            >
              {playingRadio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{playingRadio ? 'Mettre en pause' : 'Écouter le direct simulé'}</span>
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-950 dark:text-white">Grille des émissions emblématiques</h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {SKYROCK_SHOWS.map((show) => (
                <div key={show.name} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <div className="sm:col-span-3 font-mono-num text-sm font-bold text-rose-700 dark:text-rose-400">
                    {show.time}
                  </div>
                  <div className="sm:col-span-9">
                    <div className="font-bold text-slate-950 dark:text-white">{show.name}</div>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{show.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ONGLET 3 : QUI A REMPLACÉ SKYBLOG ? */}
      {tab === 'heritiers' && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SUCCESSORS.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">{item.name}</h2>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Héritage Skyblog : <strong className="text-slate-900 dark:text-slate-200">{item.skyblogEquivalent}</strong>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.evolution}</p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};
