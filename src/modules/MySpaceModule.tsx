import React, { useEffect, useState } from 'react';
import { Disc3, Music2, Pause, Play, SkipForward } from 'lucide-react';
import { retroAudioEngine, SYNTH_TRACKS, type SynthTrack } from '../utils/synthEngine';

interface EditorialArticle {
  id: string;
  section: string;
  title: string;
  author: string;
  readTime: string;
  summary: string;
  body: string;
  trackIdx: number;
}

const ARTICLES: EditorialArticle[] = [
  {
    id: 'ms-1',
    section: 'Chronique Musique',
    title: 'Comment la scène indie des années 2000 a explosé grâce aux profils MySpace',
    author: 'Rédaction Myspace Editorial',
    readTime: '4 min',
    summary: 'Avant Spotify et TikTok, Arctic Monkeys, Lily Allen ou Justice se découvraient sur un lecteur MP3 embarqué.',
    body: 'Entre 2004 et 2008, MySpace était le plus grand tremplin musical de la planète. Chaque groupe pouvait héberger quatre morceaux en écoute libre, annoncer ses concerts et dialoguer directement avec ses fans sans passer par une maison de disques.',
    trackIdx: 3,
  },
  {
    id: 'ms-2',
    section: 'Pop Culture',
    title: 'La fin du Top 8 et la naissance des flux algorithmiques modernes',
    author: 'Claire V.',
    readTime: '3 min',
    summary: 'De la personnalisation HTML/CSS libre à la sobriété éditoriale imposée par les plateformes contemporaines.',
    body: 'Sur MySpace, choisir ses 8 meilleurs amis et coder son fond de page en HTML initiait toute une génération au web. Dès 2008, l’interface épurée et uniforme de Facebook a conquis le grand public, laissant MySpace se transformer en média culturel minimaliste.',
    trackIdx: 2,
  },
  {
    id: 'ms-3',
    section: 'Archive & Mémoire',
    title: '2019 : le jour où 50 millions de chansons indépendantes ont disparu',
    author: 'Dossier Spécial',
    readTime: '5 min',
    summary: 'Retour sur la migration serveur qui a effacé douze années d’archives musicales (2003–2015).',
    body: 'En mars 2019, Myspace a confirmé la perte accidentelle de plus de 50 millions de fichiers audio téléversés avant 2015. Cet événement a déclenché une prise de conscience majeure sur la fragilité de la mémoire numérique.',
    trackIdx: 1,
  },
];

const MUSIC_HEIRS = [
  { name: 'SoundCloud', role: 'Maquettes, remixes et découverte indé directe entre artistes et auditeurs.' },
  { name: 'Bandcamp', role: 'Soutien direct aux musiciens, ventes d’albums FLAC et communautés de niche.' },
  { name: 'Spotify', role: 'Streaming mondial à la demande, playlists éditoriales et algorithmes de recommandation.' },
];

export const MySpaceModule: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<EditorialArticle>(ARTICLES[0]);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentTrack: SynthTrack = SYNTH_TRACKS[trackIndex];

  useEffect(() => {
    return () => {
      retroAudioEngine.stop();
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      retroAudioEngine.stop();
      setIsPlaying(false);
    } else {
      retroAudioEngine.play(currentTrack);
      setIsPlaying(true);
    }
  };

  const playSpecific = (idx: number) => {
    setTrackIndex(idx);
    retroAudioEngine.play(SYNTH_TRACKS[idx]);
    setIsPlaying(true);
  };

  const nextTrack = () => {
    const next = (trackIndex + 1) % SYNTH_TRACKS.length;
    setTrackIndex(next);
    if (isPlaying) {
      retroAudioEngine.play(SYNTH_TRACKS[next]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-28 space-y-6">
      {/* En-tête éditorial minimaliste Myspace */}
      <header className="border-b-2 border-slate-950 dark:border-white pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="font-display font-black text-3xl sm:text-4xl tracking-tight text-slate-950 dark:text-white">
            myspace
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Média musical minimaliste · Plus un réseau social, mais une vitrine éditoriale
          </p>
        </div>
        <span className="font-mono-num text-xs text-slate-600 dark:text-slate-400">
          Édition Musique &amp; Culture · 2026
        </span>
      </header>

      {/* Grille éditoriale */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-3">
          {ARTICLES.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setSelectedArticle(art)}
              className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                selectedArticle.id === art.id
                  ? 'border-slate-950 dark:border-white bg-white dark:bg-slate-900'
                  : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {art.section} · {art.readTime}
              </div>
              <h2 className="font-display font-extrabold text-base text-slate-950 dark:text-white mt-1 leading-snug">
                {art.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">{art.summary}</p>
            </button>
          ))}
        </div>

        <article className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {selectedArticle.section} · {selectedArticle.author} · Lecture {selectedArticle.readTime}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight text-balance">
            {selectedArticle.title}
          </h2>
          <p className="text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
            {selectedArticle.summary}
          </p>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {selectedArticle.body}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => playSpecific(selectedArticle.trackIdx)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Music2 className="w-4 h-4" />
              <span>Écouter la piste associée ({SYNTH_TRACKS[selectedArticle.trackIdx].title})</span>
            </button>
          </div>
        </article>
      </div>

      {/* Encadré documenté : virage 2008, perte des 50 millions de chansons en 2019 & héritiers */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
          Du virage Facebook (2008) à la perte des 50 millions de titres (2019)
        </h2>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          Dépassé dès <strong>2008 par Facebook</strong>, Myspace a subi en <strong>2019</strong> une perte
          accidentelle de plus de <strong>50 millions de chansons</strong> publiées entre 2003 et 2015 lors d&apos;une
          migration de serveurs. Son rôle de découvreur musical est aujourd&apos;hui assuré par trois grands héritiers :
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MUSIC_HEIRS.map((heir) => (
            <div key={heir.name} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-1">
              <div className="font-bold text-slate-950 dark:text-white">{heir.name}</div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{heir.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lecteur audio moderne fixé en bas d'écran (Web Audio API) */}
      <div
        aria-label="Lecteur audio Myspace"
        className="fixed bottom-3 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-3xl z-30 rounded-2xl bg-slate-950 text-white border border-slate-700 px-4 py-3 shadow-2xl flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
            <Disc3 className={`w-5 h-5 ${isPlaying ? 'animate-spin' : ''}`} />
          </span>
          <div className="min-w-0">
            <div className="font-bold text-sm truncate">{currentTrack.title}</div>
            <div className="text-xs text-slate-400 truncate">
              {currentTrack.artist} · {currentTrack.style}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Mettre en pause' : 'Lire la piste'}
            className="min-w-[44px] min-h-[44px] rounded-full bg-white text-slate-950 flex items-center justify-center hover:bg-slate-200 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-slate-950 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={nextTrack}
            aria-label="Piste suivante"
            className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
