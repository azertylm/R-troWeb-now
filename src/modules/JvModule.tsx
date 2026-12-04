import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Gamepad2, MessageSquare, Minus, Search, Send } from 'lucide-react';

interface GameReview {
  id: string;
  title: string;
  platforms: ('PS5' | 'PC' | 'Switch' | 'Xbox')[];
  score: number;
  genre: string;
  summary: string;
  pros: string[];
  cons: string[];
  gradient: string;
}

const REVIEWS: GameReview[] = [
  {
    id: 'jv-1',
    title: 'Clair Obscur : Expédition 33',
    platforms: ['PS5', 'PC', 'Xbox'],
    score: 18,
    genre: 'RPG Tour par tour',
    summary: 'Direction artistique française somptueuse et système de combat dynamique qui modernise le J-RPG.',
    pros: ['Direction artistique et bande-son marquantes', 'Combats nerveux avec parades actives'],
    cons: ['Quelques pics de difficulté en fin d’acte'],
    gradient: 'from-orange-600 to-amber-700',
  },
  {
    id: 'jv-2',
    title: 'Astro Bot',
    platforms: ['PS5'],
    score: 19,
    genre: 'Plateforme 3D',
    summary: 'Un concentré de créativité qui célèbre 30 ans d’histoire PlayStation avec une précision exemplaire.',
    pros: ['Level design brillant à chaque niveau', 'Exploitation magistrale de la manette'],
    cons: ['Durée de vie modérée en ligne droite'],
    gradient: 'from-blue-600 to-indigo-700',
  },
  {
    id: 'jv-3',
    title: 'Zelda : Echoes of Wisdom',
    platforms: ['Switch'],
    score: 17,
    genre: 'Aventure',
    summary: 'Zelda prend enfin le rôle principal avec une mécanique d’échos inventive et accessible.',
    pros: ['Liberté totale pour résoudre les énigmes', 'Charme visuel irrésistible'],
    cons: ['Menu de sélection d’échos parfois long'],
    gradient: 'from-emerald-600 to-teal-700',
  },
  {
    id: 'jv-4',
    title: 'Hades II',
    platforms: ['PC', 'Switch'],
    score: 18,
    genre: 'Roguelite Action',
    summary: 'Plus vaste, plus tactique et toujours aussi fluide : Supergiant signe une suite de référence.',
    pros: ['Sensation de jeu à 60 ips irréprochable', 'Narration riche et personnages mémorables'],
    cons: ['Demande plusieurs runs pour maîtriser la magie'],
    gradient: 'from-purple-700 to-indigo-900',
  },
  {
    id: 'jv-5',
    title: 'Indiana Jones et le Cercle Ancien',
    platforms: ['Xbox', 'PC', 'PS5'],
    score: 17,
    genre: 'Action-Aventure',
    summary: 'Une véritable immersion cinématographique fidèle aux films des années 80.',
    pros: ['Ambiance, doublage et énigmes réussis', 'Exploration libre dans des zones ouvertes'],
    cons: ['IA ennemie parfois permissive en infiltration'],
    gradient: 'from-amber-700 to-stone-800',
  },
  {
    id: 'jv-6',
    title: 'Balatro',
    platforms: ['PC', 'Switch', 'PS5', 'Xbox'],
    score: 18,
    genre: 'Deckbuilder Poker',
    summary: 'Un phénomène indépendant redoutablement addictif qui réinvente le poker en roguelite.',
    pros: ['Lisibilité immédiate et profondeur folle', 'Parfait en courtes sessions nomades'],
    cons: ['Difficile de s’arrêter avant minuit'],
    gradient: 'from-rose-600 to-red-800',
  },
];

const GUIDES = [
  { id: 'g1', game: 'Elden Ring', title: 'Comment débloquer la zone secrète et vaincre le boss final', tip: 'Équipez un talisman de résistance sacrée et utilisez les cendres d’invocation dès la phase 2.' },
  { id: 'g2', game: 'Zelda : Echoes of Wisdom', title: 'Les 5 meilleurs échos à récupérer dès la première heure', tip: 'Le lit ancien permet de récupérer des cœurs partout, et l’araignée escalade toutes les falaises.' },
  { id: 'g3', game: 'Balatro', title: 'Guide débutant : comprendre la différence entre +Multi et ×Multi', tip: 'Placez toujours vos jokers multiplicateurs (×Multi) tout à droite de la barre pour maximiser le score.' },
  { id: 'g4', game: 'Souvenir ETAJV 1998', title: 'Des codes de triche imprimés aux wikis interactifs', tip: 'Autrefois on tapait L1 R1 Carré sur PS1 ; aujourd’hui les guides proposent cartes interactives et vidéos.' },
];

interface ForumTopic {
  id: string;
  tag: string;
  title: string;
  author: string;
  replies: { author: string; text: string; time: string }[];
}

const FORUM_KEY = 'retroweb_jv_forums_v1';

const INITIAL_TOPICS: ForumTopic[] = [
  {
    id: 'tp-1',
    tag: 'Rétro',
    title: 'Votre tout premier test lu sur JeuxVideo.com à l’époque d’Aurillac ?',
    author: 'RetroGamer98',
    replies: [
      { author: 'PixelFan', text: 'Le test de Final Fantasy VII et les astuces ETAJV sur PlayStation 1 !', time: 'Il y a 2 h' },
    ],
  },
  {
    id: 'tp-2',
    tag: 'Débat',
    title: 'La note sur 20 reste-t-elle toujours le meilleur repère en 2026 ?',
    author: 'Nadia_JV',
    replies: [
      { author: 'ThomasPC', text: 'Oui, surtout combinée aux points forts / points faibles rapides à lire.', time: 'Il y a 4 h' },
    ],
  },
  {
    id: 'tp-3',
    tag: 'Matériel',
    title: 'PC portable gaming ou console portable type Steam Deck / Switch ?',
    author: 'Lucas75',
    replies: [
      { author: 'AlexSwitch', text: 'Pour jouer dans le train, rien ne bat la reprise instantanée en veille.', time: 'Hier' },
    ],
  },
  {
    id: 'tp-4',
    tag: 'Soluce',
    title: 'Entraide trophées et succès 100 % du mois',
    author: 'ChasseurPlatine',
    replies: [
      { author: 'SoraFR', text: 'Merci pour l’astuce sur Astro Bot, niveau secret bouclé !', time: 'Hier' },
    ],
  },
];

export const JvModule: React.FC = () => {
  const [tab, setTab] = useState<'tests' | 'guides' | 'forums'>('tests');
  const [platform, setPlatform] = useState<'Toutes' | 'PS5' | 'PC' | 'Switch' | 'Xbox'>('Toutes');
  const [guideSearch, setGuideSearch] = useState('');

  const [topics, setTopics] = useState<ForumTopic[]>(() => {
    try {
      const saved = localStorage.getItem(FORUM_KEY);
      return saved ? (JSON.parse(saved) as ForumTopic[]) : INITIAL_TOPICS;
    } catch {
      return INITIAL_TOPICS;
    }
  });
  const [selectedTopicId, setSelectedTopicId] = useState(INITIAL_TOPICS[0].id);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(FORUM_KEY, JSON.stringify(topics));
    } catch {
      // Ignore
    }
  }, [topics]);

  const filteredReviews = useMemo(
    () => (platform === 'Toutes' ? REVIEWS : REVIEWS.filter((r) => r.platforms.includes(platform))),
    [platform]
  );

  const filteredGuides = useMemo(() => {
    const q = guideSearch.trim().toLowerCase();
    if (!q) return GUIDES;
    return GUIDES.filter(
      (g) => g.game.toLowerCase().includes(q) || g.title.toLowerCase().includes(q) || g.tip.toLowerCase().includes(q)
    );
  }, [guideSearch]);

  const activeTopic = topics.find((t) => t.id === selectedTopicId) || topics[0];

  const handlePostReply = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = replyText.trim();
    if (!txt) return;
    setTopics((prev) =>
      prev.map((tp) =>
        tp.id === activeTopic.id
          ? { ...tp, replies: [...tp.replies, { author: 'Vous', text: txt, time: 'À l’instant' }] }
          : tp
      )
    );
    setReplyText('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* Bandeau JV Moderne */}
      <header className="rounded-2xl bg-slate-950 text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl bg-[#FF5500] text-white font-display font-black text-xl flex items-center justify-center shrink-0">
            JV
          </span>
          <div>
            <h1 className="font-display font-extrabold text-lg sm:text-xl">JV (jeuxvideo.com)</h1>
            <p className="text-xs text-slate-300">Tests notés sur 20 · Guides &amp; Soluces · Forums</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([
            { id: 'tests', label: 'Tests & Notes', icon: Gamepad2 },
            { id: 'guides', label: 'Guides & Soluces', icon: BookOpen },
            { id: 'forums', label: 'Forums', icon: MessageSquare },
          ] as const).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  tab === t.id ? 'bg-[#FF5500] text-white' : 'bg-white/10 hover:bg-white/20 text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* ONGLET 1 : TESTS & NOTES */}
      {tab === 'tests' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['Toutes', 'PS5', 'PC', 'Switch', 'Xbox'] as const).map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatform(plat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  platform === plat
                    ? 'bg-[#FF5500] text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                {plat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredReviews.map((rev) => (
              <article
                key={rev.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
              >
                <div className={`h-24 bg-gradient-to-br ${rev.gradient} p-4 flex items-end justify-between text-white`}>
                  <div className="text-xs font-semibold text-white/90">
                    {rev.genre} · {rev.platforms.join(' / ')}
                  </div>
                  <div className="rounded-xl bg-slate-950/85 px-2.5 py-1 font-mono-num text-base font-black text-[#FF8833]">
                    {rev.score}/20
                  </div>
                </div>
                <div className="p-4 space-y-3 flex-1">
                  <h2 className="font-display font-extrabold text-base text-slate-950 dark:text-white">
                    {rev.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {rev.summary}
                  </p>
                  <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                    {rev.pros.map((p) => (
                      <div key={p} className="flex items-start gap-1.5 text-emerald-800 dark:text-emerald-400">
                        <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                    {rev.cons.map((c) => (
                      <div key={c} className="flex items-start gap-1.5 text-rose-800 dark:text-rose-400">
                        <Minus className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ONGLET 2 : GUIDES & SOLUCES */}
      {tab === 'guides' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5">
            <Search className="w-4 h-4 text-[#FF5500] shrink-0" />
            <label htmlFor="jv-guide-search" className="sr-only">
              Rechercher un guide ou une astuce
            </label>
            <input
              id="jv-guide-search"
              type="text"
              value={guideSearch}
              onChange={(e) => setGuideSearch(e.target.value)}
              placeholder="Rechercher un jeu ou une astuce (ex. Elden Ring, Balatro, Zelda)..."
              className="w-full bg-transparent text-sm text-slate-950 dark:text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGuides.map((g) => (
              <article
                key={g.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <div className="text-xs font-bold text-[#c2410c] dark:text-[#FF8833]">{g.game}</div>
                <h2 className="font-bold text-base text-slate-950 dark:text-white">{g.title}</h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{g.tip}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* ONGLET 3 : FORUMS */}
      {tab === 'forums' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-2.5">
            {topics.map((tp) => (
              <button
                key={tp.id}
                type="button"
                onClick={() => setSelectedTopicId(tp.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                  activeTopic.id === tp.id
                    ? 'border-[#FF5500] bg-orange-50/60 dark:bg-orange-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-orange-400'
                }`}
              >
                <div className="text-xs font-semibold text-[#c2410c] dark:text-[#FF8833]">
                  {tp.tag} · Par {tp.author} · {tp.replies.length} réponse(s)
                </div>
                <div className="font-bold text-sm text-slate-950 dark:text-white mt-1">{tp.title}</div>
              </button>
            ))}
          </div>

          <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="text-xs font-bold text-[#c2410c] dark:text-[#FF8833]">
                Topic · {activeTopic.tag} · Lancé par {activeTopic.author}
              </div>
              <h2 className="text-lg font-extrabold text-slate-950 dark:text-white mt-0.5">{activeTopic.title}</h2>
            </div>

            <ul className="space-y-3">
              {activeTopic.replies.map((rep, idx) => (
                <li key={idx} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 text-sm">
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <strong className="text-slate-950 dark:text-white">{rep.author}</strong>
                    <span>{rep.time}</span>
                  </div>
                  <p className="text-slate-800 dark:text-slate-200">{rep.text}</p>
                </li>
              ))}
            </ul>

            <form onSubmit={handlePostReply} className="flex gap-2 pt-2">
              <label htmlFor="jv-forum-reply" className="sr-only">
                Répondre sur le forum JV
              </label>
              <input
                id="jv-forum-reply"
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Poster un message sur ce topic..."
                className="flex-1 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-950 dark:text-white"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF5500] hover:bg-orange-600 text-white text-sm font-bold cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Poster</span>
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};
