import React, { useEffect, useState } from 'react';
import {
  Bell,
  ChevronDown,
  ChevronUp,
  Home,
  MessageSquare,
  Play,
  Search,
  Send,
  ThumbsDown,
  ThumbsUp,
  Tv,
  Zap,
} from 'lucide-react';
import { parseYouTubeVideoId } from '../utils/retrowebLogic';

interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  channelId: string;
  avatar: string;
  avatarBg: string;
  views: string;
  published: string;
  duration: string;
  gradient: string;
  baseLikes: number;
  chapters: { time: string; label: string }[];
  description: string;
}

const VIDEOS: VideoItem[] = [
  {
    id: 'vid-zoo',
    youtubeId: 'jNQXAC9IVRw',
    title: 'Me at the zoo (2005) — La toute première vidéo YouTube remise en contexte 4K',
    channel: 'Archives du Web',
    channelId: 'archives-web',
    avatar: 'AW',
    avatarBg: 'bg-red-600',
    views: '342 M vues',
    published: 'Il y a 21 ans',
    duration: '0:19',
    gradient: 'from-rose-600 to-orange-600',
    baseLikes: 17200000,
    chapters: [
      { time: '0:00', label: 'Introduction devant les éléphants' },
      { time: '0:07', label: 'Le commentaire culte sur les trompes' },
      { time: '0:15', label: 'Fin — début de l’ère YouTube' },
    ],
    description:
      'Mise en ligne le 23 avril 2005 par Jawed Karim en 240p Flash. En 2026, YouTube diffuse en 4K HDR 60 ips sur tous les écrans.',
  },
  {
    id: 'vid-synth',
    youtubeId: 'aqz-KE-bpKQ',
    title: 'Big Buck Bunny 4K 60fps — Démonstration moderne du streaming HTML5',
    channel: 'Blender Foundation',
    channelId: 'blender-open',
    avatar: 'BF',
    avatarBg: 'bg-indigo-600',
    views: '14,8 M vues',
    published: 'Il y a 3 ans',
    duration: '10:34',
    gradient: 'from-indigo-600 to-sky-600',
    baseLikes: 284000,
    chapters: [
      { time: '0:00', label: 'Réveil dans la forêt (4K HDR)' },
      { time: '3:12', label: 'Rencontre avec les rongeurs' },
      { time: '7:40', label: 'La revanche du lapin' },
    ],
    description:
      'Court-métrage libre emblématique utilisé pour tester le streaming haute définition sans plugin Flash.',
  },
  {
    id: 'vid-web',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'L’hymne incontournable du web 2000 (Remaster 4K officiel)',
    channel: 'Classic Web Hits',
    channelId: 'classic-hits',
    avatar: 'CW',
    avatarBg: 'bg-emerald-600',
    views: '1,6 Md vues',
    published: 'Il y a 16 ans',
    duration: '3:32',
    gradient: 'from-slate-800 to-rose-700',
    baseLikes: 18100000,
    chapters: [
      { time: '0:00', label: 'Intro batterie mythique' },
      { time: '0:43', label: 'Refrain mondialement connu' },
      { time: '2:15', label: 'Pont musical & final' },
    ],
    description:
      'Symbole de la culture mème dès 2007, devenu l’un des clips les plus vus de l’histoire de YouTube.',
  },
];

const SHORTS_FEED = [
  {
    id: 'short-1',
    title: '2006 vs 2026 : 10 min max en 240p → 12h en 4K HDR',
    channel: '@RetroTechFR',
    likes: 48200,
    caption: 'En 2006 il fallait couper un épisode en « Partie 1/3 », « Partie 2/3 », « Partie 3/3 » !',
    bg: 'from-rose-600 via-red-700 to-slate-950',
  },
  {
    id: 'short-2',
    title: 'Pourquoi on ne voit plus le compteur de Dislikes ?',
    channel: '@HistoireDuWeb',
    likes: 91400,
    caption: 'En novembre 2021, YouTube a masqué publiquement le nombre de pouces vers le bas.',
    bg: 'from-indigo-700 via-slate-900 to-black',
  },
  {
    id: 'short-3',
    title: 'Le son du modem 56k comparé à la Fibre optique',
    channel: '@FibreChrono',
    likes: 63900,
    caption: 'Il fallait 45 minutes pour charger une bande-annonce de 3 minutes en 1999.',
    bg: 'from-amber-600 via-orange-700 to-slate-950',
  },
];

interface CommentItem {
  id: string;
  author: string;
  text: string;
  date: string;
}

const SUBS_KEY = 'retroweb_youtube_subs_v1';
const COMMENTS_KEY = 'retroweb_youtube_comments_v1';

export const YouTubeModule: React.FC = () => {
  const [tab, setTab] = useState<'accueil' | 'shorts' | 'abonnements'>('accueil');
  const [urlInput, setUrlInput] = useState('');
  const [urlError, setUrlError] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem>(VIDEOS[0]);
  const [customEmbedId, setCustomEmbedId] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState<string>('0:00');
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [dislikeNotice, setDislikeNotice] = useState(false);

  const [subs, setSubs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SUBS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['archives-web'];
    } catch {
      return ['archives-web'];
    }
  });

  const [comments, setComments] = useState<CommentItem[]>(() => {
    try {
      const saved = localStorage.getItem(COMMENTS_KEY);
      return saved
        ? (JSON.parse(saved) as CommentItem[])
        : [
            {
              id: 'c-1',
              author: '@Nostalgie2005',
              text: 'Qui se souvient encore du système de notation à 5 étoiles jaunes avant les pouces ?',
              date: 'Il y a 3 jours',
            },
            {
              id: 'c-2',
              author: '@ClaireDev',
              text: 'Le passage au lecteur HTML5 sans Flash a vraiment changé la vie sur mobile.',
              date: 'Il y a 1 jour',
            },
          ];
    } catch {
      return [];
    }
  });

  const [commentInput, setCommentInput] = useState('');
  const [shortIndex, setShortIndex] = useState(0);
  const [shortLikes, setShortLikes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      localStorage.setItem(SUBS_KEY, JSON.stringify(subs));
    } catch {
      // Ignore
    }
  }, [subs]);

  useEffect(() => {
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
    } catch {
      // Ignore
    }
  }, [comments]);

  const toggleSub = (channelId: string) => {
    setSubs((prev) =>
      prev.includes(channelId) ? prev.filter((id) => id !== channelId) : [...prev, channelId]
    );
  };

  const handleUrlLoad = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseYouTubeVideoId(urlInput);
    if (!parsed) {
      setUrlError('Collez une URL YouTube valide (youtube.com/watch?v=..., youtu.be/...) ou un ID à 11 caractères.');
      return;
    }
    setUrlError(null);
    setCustomEmbedId(parsed);
    setTab('accueil');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    setComments((prev) => [
      { id: `c-${Date.now()}`, author: '@Vous', text: commentInput.trim(), date: 'À l’instant' },
      ...prev,
    ]);
    setCommentInput('');
  };

  const currentEmbedId = customEmbedId || selectedVideo.youtubeId;
  const isSubscribed = subs.includes(selectedVideo.channelId);
  const currentShort = SHORTS_FEED[shortIndex];

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      {/* En-tête YouTube moderne + barre de lecture d'URL/ID réel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-8 h-6 rounded-lg bg-[#FF0033] text-white">
            <Play className="w-3.5 h-3.5 fill-white" />
          </span>
          <span className="font-display font-extrabold text-xl tracking-tight text-slate-950 dark:text-white">
            YouTube <span className="text-xs font-semibold text-slate-500">FR</span>
          </span>
        </div>

        <form onSubmit={handleUrlLoad} className="flex-1 max-w-xl flex gap-2">
          <label htmlFor="yt-url-input" className="sr-only">
            Coller un lien ou ID YouTube réel
          </label>
          <input
            id="yt-url-input"
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Coller un lien ou ID YouTube réel (ex. jNQXAC9IVRw)..."
            className="flex-1 min-w-0 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm text-slate-950 dark:text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Lire</span>
          </button>
        </form>

        <div className="inline-flex p-1 rounded-full bg-slate-100 dark:bg-slate-800 self-start">
          {([
            { id: 'accueil', label: 'Accueil', icon: Home },
            { id: 'shorts', label: 'Shorts', icon: Zap },
            { id: 'abonnements', label: 'Abonnements', icon: Tv },
          ] as const).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  tab === item.id
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {urlError && (
        <p className="text-xs font-medium text-rose-700 dark:text-rose-400">{urlError}</p>
      )}

      {/* ONGLET SHORTS */}
      {tab === 'shorts' && (
        <section className="max-w-sm mx-auto space-y-3" aria-label="Flux YouTube Shorts">
          <div
            className={`relative rounded-3xl bg-gradient-to-b ${currentShort.bg} text-white p-6 min-h-[460px] flex flex-col justify-between shadow-xl`}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-white/80">
              <span>YouTube Shorts</span>
              <span className="font-mono-num">
                {shortIndex + 1} / {SHORTS_FEED.length}
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-2 pr-12">
                <div className="font-bold text-sm text-rose-200">{currentShort.channel}</div>
                <h2 className="text-xl font-extrabold leading-snug">{currentShort.title}</h2>
                <p className="text-sm text-white/90 leading-relaxed">{currentShort.caption}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/15">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setShortLikes((prev) => ({ ...prev, [currentShort.id]: !prev[currentShort.id] }))
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer ${
                      shortLikes[currentShort.id] ? 'bg-rose-600 text-white' : 'bg-white/15 hover:bg-white/25'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="font-mono-num">
                      {(currentShort.likes + (shortLikes[currentShort.id] ? 1 : 0)).toLocaleString('fr-FR')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('accueil')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Commentaires</span>
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setShortIndex((i) => (i - 1 + SHORTS_FEED.length) % SHORTS_FEED.length)}
                    aria-label="Short précédent"
                    className="p-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShortIndex((i) => (i + 1) % SHORTS_FEED.length)}
                    aria-label="Short suivant"
                    className="p-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ONGLET ABONNEMENTS */}
      {tab === 'abonnements' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
            Vos chaînes suivies ({subs.length})
          </h2>
          {subs.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Vous n&apos;êtes abonné à aucune chaîne pour le moment. Cliquez sur S&apos;abonner sous une vidéo.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {VIDEOS.filter((v) => subs.includes(v.channelId)).map((vid) => (
                <div
                  key={vid.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-10 h-10 rounded-full ${vid.avatarBg} text-white font-bold text-xs flex items-center justify-center shrink-0`}>
                      {vid.avatar}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-slate-950 dark:text-white truncate">{vid.channel}</div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVideo(vid);
                          setCustomEmbedId(null);
                          setTab('accueil');
                        }}
                        className="text-xs text-red-600 dark:text-red-400 font-semibold hover:underline cursor-pointer"
                      >
                        Regarder →
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSub(vid.channelId)}
                    className="px-3 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                  >
                    Abonné
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ONGLET ACCUEIL : LECTEUR + CATALOGUE + COMMENTAIRES */}
      {tab === 'accueil' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Colonne lecteur principal */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl overflow-hidden bg-slate-950 aspect-video border border-slate-200 dark:border-slate-800">
              <iframe
                title={customEmbedId ? `Vidéo YouTube ${customEmbedId}` : selectedVideo.title}
                src={`https://www.youtube-nocookie.com/embed/${currentEmbedId}?rel=0`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="space-y-3">
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white leading-snug">
                {customEmbedId ? `Lecture directe YouTube (${customEmbedId})` : selectedVideo.title}
              </h1>

              {/* Barre chaîne + S'abonner + Pouces */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-full ${selectedVideo.avatarBg} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                  >
                    {selectedVideo.avatar}
                  </span>
                  <div>
                    <div className="font-bold text-sm text-slate-950 dark:text-white">{selectedVideo.channel}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {selectedVideo.views} · {selectedVideo.published}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSub(selectedVideo.channelId)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      isSubscribed
                        ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                        : 'bg-slate-950 dark:bg-white text-white dark:text-slate-950'
                    }`}
                  >
                    {isSubscribed && <Bell className="w-3.5 h-3.5" />}
                    <span>{isSubscribed ? 'Abonné' : "S'abonner"}</span>
                  </button>
                </div>

                {/* Pouces J'aime / Je n'aime pas (compteur masqué clin d'œil 2021) */}
                <div className="flex items-center rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      setLiked((l) => !l);
                      setDisliked(false);
                    }}
                    aria-pressed={liked}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
                      liked ? 'text-blue-700 dark:text-blue-400' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="font-mono-num">
                      {((selectedVideo.baseLikes + (liked ? 1 : 0)) / 1000).toFixed(0)} k
                    </span>
                  </button>
                  <span className="w-px h-5 bg-slate-300 dark:bg-slate-700" />
                  <button
                    type="button"
                    onClick={() => {
                      setDisliked((d) => !d);
                      setLiked(false);
                      setDislikeNotice(true);
                    }}
                    aria-pressed={disliked}
                    aria-label="Je n'aime pas (compteur masqué depuis 2021)"
                    className={`inline-flex items-center gap-1 px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer ${
                      disliked ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <ThumbsDown className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {dislikeNotice && (
                <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 rounded-xl px-3 py-2">
                  Clin d&apos;œil 2021 : votre avis est pris en compte, mais YouTube masque désormais publiquement le
                  compteur de « Je n&apos;aime pas ».
                </p>
              )}

              {/* Description & Chapitres cliquables */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {selectedVideo.description}
                </p>
                <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-400">Chapitres cliquables</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedVideo.chapters.map((ch) => (
                      <button
                        key={ch.time}
                        type="button"
                        onClick={() => setActiveChapter(ch.time)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          activeChapter === ch.time
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="font-mono-num mr-1.5">{ch.time}</span>
                        {ch.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Commentaires modernes */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
                <h2 className="text-sm font-bold text-slate-950 dark:text-white">
                  {comments.length} commentaires
                </h2>
                <form onSubmit={handleAddComment} className="flex gap-2">
                  <label htmlFor="yt-comment" className="sr-only">
                    Ajouter un commentaire
                  </label>
                  <input
                    id="yt-comment"
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Ajouter un commentaire..."
                    className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Publier</span>
                  </button>
                </form>

                <ul className="space-y-3">
                  {comments.map((c) => (
                    <li key={c.id} className="text-sm space-y-0.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-slate-950 dark:text-white">{c.author}</span>
                        <span className="text-slate-500">{c.date}</span>
                      </div>
                      <p className="text-slate-800 dark:text-slate-200">{c.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Colonne vidéos suggérées */}
          <aside className="lg:col-span-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-950 dark:text-white">Vidéos emblématiques</h2>
            {VIDEOS.map((vid) => {
              const isCurrent = !customEmbedId && selectedVideo.id === vid.id;
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => {
                    setSelectedVideo(vid);
                    setCustomEmbedId(null);
                    setLiked(false);
                    setDisliked(false);
                    setActiveChapter(vid.chapters[0].time);
                  }}
                  className={`w-full text-left rounded-2xl border overflow-hidden transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-red-500 bg-red-50/40 dark:bg-red-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400'
                  }`}
                >
                  <div className={`relative aspect-video bg-gradient-to-br ${vid.gradient} p-4 flex items-center justify-center`}>
                    <div className="w-12 h-12 rounded-full bg-black/50 text-white flex items-center justify-center">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-md bg-black/80 text-white font-mono-num text-[11px] font-bold">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="p-3 space-y-1">
                    <div className="font-bold text-sm text-slate-950 dark:text-white line-clamp-2">{vid.title}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {vid.channel} · {vid.views}
                    </div>
                  </div>
                </button>
              );
            })}
          </aside>
        </div>
      )}
    </div>
  );
};
