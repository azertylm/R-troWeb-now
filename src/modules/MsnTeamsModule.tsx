import React, { useEffect, useState } from 'react';
import {
  Camera,
  CameraOff,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  Phone,
  PhoneOff,
  Send,
  Users,
  Video,
  Zap,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: string;
  mine: boolean;
  text: string;
  time: string;
  reactions: Record<string, number>;
}

interface Thread {
  id: string;
  name: string;
  initials: string;
  status: 'online' | 'busy' | 'away';
  statusLabel: string;
  role: string;
  messages: ChatMessage[];
}

const STORAGE_KEY = 'retroweb_msnteams_threads_v1';

const INITIAL_THREADS: Thread[] = [
  {
    id: 'th-alex',
    name: 'Alex Martin',
    initials: 'AM',
    status: 'online',
    statusLabel: 'Disponible',
    role: 'Ancien contact MSN · Maintenant sur Teams',
    messages: [
      {
        id: 'm1',
        sender: 'Alex Martin',
        mine: false,
        text: 'Tu te rappelles quand on changeait notre pseudo MSN pour afficher la chanson écoutée sur Windows Media Player ?',
        time: '14:02',
        reactions: { '😂': 2, '❤️': 1 },
      },
      {
        id: 'm2',
        sender: 'Vous',
        mine: true,
        text: 'Et les Wizz qui faisaient trembler toute la fenêtre ! Maintenant tout est passé sur Teams depuis la fermeture de Skype en mai 2025.',
        time: '14:04',
        reactions: { '👍': 1 },
      },
    ],
  },
  {
    id: 'th-sarah',
    name: 'Sarah & Groupe Promo',
    initials: 'SG',
    status: 'busy',
    statusLabel: 'Occupé',
    role: 'Communauté Famille & Amis',
    messages: [
      {
        id: 'm3',
        sender: 'Sarah',
        mine: false,
        text: 'On se fait une visio ce soir à 20h sur Teams ? Lien prêt, zéro installation nécessaire.',
        time: '11:30',
        reactions: { '👍': 3 },
      },
    ],
  },
  {
    id: 'th-lucas',
    name: 'Lucas Moreau',
    initials: 'LM',
    status: 'away',
    statusLabel: 'Absent',
    role: 'Absent depuis 15 min',
    messages: [
      {
        id: 'm4',
        sender: 'Lucas Moreau',
        mine: false,
        text: 'J’ai retrouvé mes anciens smileys animés de 2006 dans une vieille clé USB.',
        time: 'Hier',
        reactions: { '❤️': 2 },
      },
    ],
  },
];

const MSN_EVOLUTION_STEPS = [
  { year: '1999', name: 'MSN Messenger', note: 'Statuts, pseudos, Wizz' },
  { year: '2005', name: 'Windows Live Messenger', note: '330 M d’utilisateurs' },
  { year: '2013', name: 'Fusion dans Skype', note: 'Arrêt de Messenger' },
  { year: 'Mai 2025', name: 'Fermeture de Skype', note: 'Fin officielle' },
  { year: 'Aujourd’hui', name: 'Microsoft Teams', note: 'Gratuit & Pro' },
];

export const MsnTeamsModule: React.FC = () => {
  const [threads, setThreads] = useState<Thread[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Thread[]) : INITIAL_THREADS;
    } catch {
      return INITIAL_THREADS;
    }
  });

  const [activeTab, setActiveTab] = useState<'discussions' | 'communautes' | 'appels'>('discussions');
  const [selectedId, setSelectedId] = useState<string>(INITIAL_THREADS[0].id);
  const [input, setInput] = useState('');
  const [wizzMessage, setWizzMessage] = useState(false);

  // État appel vidéo simulé
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [sharingScreen, setSharingScreen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
    } catch {
      // Ignore
    }
  }, [threads]);

  const activeThread = threads.find((t) => t.id === selectedId) || threads[0];

  const addReaction = (msgId: string, emoji: string) => {
    setThreads((prev) =>
      prev.map((th) =>
        th.id !== activeThread.id
          ? th
          : {
              ...th,
              messages: th.messages.map((m) =>
                m.id !== msgId
                  ? m
                  : {
                      ...m,
                      reactions: {
                        ...m.reactions,
                        [emoji]: (m.reactions[emoji] || 0) + 1,
                      },
                    }
              ),
            }
      )
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const nowTime = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const myMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'Vous',
      mine: true,
      text: trimmed,
      time: nowTime,
      reactions: {},
    };

    const replyMsg: ChatMessage = {
      id: `m-${Date.now() + 1}`,
      sender: activeThread.name,
      mine: false,
      text: 'Bien reçu sur Teams ! Dire qu’on attendait 10 secondes que le message parte en 56k.',
      time: nowTime,
      reactions: { '👍': 1 },
    };

    setThreads((prev) =>
      prev.map((th) =>
        th.id === activeThread.id ? { ...th, messages: [...th.messages, myMsg, replyMsg] } : th
      )
    );
    setInput('');
  };

  const statusDot = (status: Thread['status']) =>
    status === 'online' ? 'bg-emerald-500' : status === 'busy' ? 'bg-rose-500' : 'bg-amber-400';

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      {/* Frise interactive MSN -> WLM -> Skype -> Mai 2025 -> Teams */}
      <section className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#6264A7] text-white font-bold text-xs flex items-center justify-center">
              T
            </span>
            <span className="font-display font-extrabold text-sm sm:text-base text-slate-950 dark:text-white">
              De MSN Messenger à Microsoft Teams (Gratuit)
            </span>
          </div>

          <button
            type="button"
            onClick={() => setWizzMessage((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#6264A7] hover:bg-[#525496] text-white text-xs font-bold cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Chercher le Wizz</span>
          </button>
        </div>

        {wizzMessage && (
          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 px-3.5 py-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
            <strong>Désolé, le Wizz n&apos;existe plus !</strong> Microsoft a abandonné le tremblement d&apos;écran
            lors du passage à Skype en 2013. Aujourd&apos;hui, Teams propose des mentions <span className="font-mono-num">@Urgent</span>{' '}
            beaucoup plus sages.
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {MSN_EVOLUTION_STEPS.map((step, i) => (
            <div
              key={step.year}
              className={`rounded-xl p-2.5 border text-xs ${
                i === MSN_EVOLUTION_STEPS.length - 1
                  ? 'border-[#6264A7] bg-[#6264A7]/10 dark:bg-[#6264A7]/25'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50'
              }`}
            >
              <div className="font-mono-num font-bold text-[#6264A7] dark:text-indigo-300">{step.year}</div>
              <div className="font-bold text-slate-950 dark:text-white mt-0.5">{step.name}</div>
              <div className="text-slate-600 dark:text-slate-400 text-[11px]">{step.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interface principale Microsoft Teams */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {/* Barre d'onglets Teams */}
        <div className="bg-[#6264A7] text-white px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-2">
            {([
              { id: 'discussions', label: 'Discussions', icon: MessageSquare },
              { id: 'communautes', label: 'Communautés', icon: Users },
              { id: 'appels', label: 'Appels', icon: Phone },
            ] as const).map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id);
                    if (t.id === 'appels') setInCall(true);
                    else setInCall(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                    activeTab === t.id ? 'bg-white text-[#464775]' : 'text-white/90 hover:bg-white/15'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveTab('appels');
              setInCall(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer"
          >
            <Video className="w-4 h-4" />
            <span className="hidden sm:inline">Lancer une visio</span>
          </button>
        </div>

        {activeTab === 'communautes' && (
          <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: 'Anciens du Collège 2004', members: '28 membres', desc: 'Événements, sondages et albums partagés.' },
              { name: 'Club Cinéma & Séries', members: '142 membres', desc: 'Fils de discussion organisés par sujet.' },
              { name: 'Entraide Informatique', members: '64 membres', desc: 'Visios hebdomadaires et partage d’écran.' },
            ].map((comm) => (
              <div
                key={comm.name}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-slate-50 dark:bg-slate-800/50"
              >
                <div className="font-bold text-slate-950 dark:text-white">{comm.name}</div>
                <div className="text-xs font-semibold text-[#6264A7] dark:text-indigo-300">{comm.members}</div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{comm.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'appels' && (
          <div className="p-5 sm:p-8 bg-slate-950 text-white space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 min-h-[210px] flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-full bg-[#6264A7] flex items-center justify-center text-xl font-bold">
                  {activeThread.initials}
                </div>
                <div className="font-bold">{activeThread.name}</div>
                <div className="text-xs text-emerald-400">
                  {inCall ? 'Appel HD connecté · 1080p' : 'Appel terminé'}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 min-h-[210px] flex flex-col items-center justify-center gap-3">
                <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-xl font-bold">
                  VO
                </div>
                <div className="font-bold">Vous</div>
                <div className="text-xs text-slate-400">
                  {camOn ? 'Caméra active' : 'Caméra coupée'} · {micOn ? 'Micro actif' : 'Micro muet'}
                  {sharingScreen ? ' · Partage d’écran actif' : ''}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setMicOn((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold cursor-pointer ${
                  micOn ? 'bg-slate-800 hover:bg-slate-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                <span>{micOn ? 'Micro' : 'Muet'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCamOn((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold cursor-pointer ${
                  camOn ? 'bg-slate-800 hover:bg-slate-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {camOn ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
                <span>{camOn ? 'Caméra' : 'Caméra off'}</span>
              </button>
              <button
                type="button"
                onClick={() => setSharingScreen((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold cursor-pointer ${
                  sharingScreen ? 'bg-[#6264A7] text-white' : 'bg-slate-800 hover:bg-slate-700'
                }`}
              >
                <MonitorUp className="w-4 h-4" />
                <span>Partager l&apos;écran</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setInCall(false);
                  setActiveTab('discussions');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold cursor-pointer"
              >
                <PhoneOff className="w-4 h-4" />
                <span>Quitter</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'discussions' && (
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
            {/* Liste des contacts */}
            <aside className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              {threads.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => setSelectedId(th.id)}
                  className={`w-full text-left p-3.5 flex items-center gap-3 transition-colors cursor-pointer ${
                    activeThread.id === th.id
                      ? 'bg-indigo-50 dark:bg-indigo-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="relative shrink-0">
                    <span className="w-10 h-10 rounded-full bg-[#6264A7] text-white font-bold text-xs flex items-center justify-center">
                      {th.initials}
                    </span>
                    <span
                      title={th.statusLabel}
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ring-2 ring-white dark:ring-slate-900 ${statusDot(th.status)}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm text-slate-950 dark:text-white truncate">{th.name}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                      {th.statusLabel} · {th.messages[th.messages.length - 1]?.text}
                    </div>
                  </div>
                </button>
              ))}
            </aside>

            {/* Fil de discussion */}
            <div className="md:col-span-8 flex flex-col justify-between">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-950 dark:text-white">{activeThread.name}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">{activeThread.role}</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('appels');
                    setInCall(true);
                  }}
                  aria-label={`Appeler ${activeThread.name} en vidéo`}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-[#6264A7] dark:text-indigo-300 cursor-pointer"
                >
                  <Video className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-4 flex-1 overflow-y-auto max-h-[340px]">
                {activeThread.messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.mine ? 'items-end' : 'items-start'}`}>
                    <div className="text-[11px] text-slate-500 mb-1">
                      {msg.sender} · {msg.time}
                    </div>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.mine
                          ? 'bg-[#6264A7] text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-slate-100'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-1 mt-1.5">
                      {(['👍', '❤️', '😂'] as const).map((emoji) => {
                        const count = msg.reactions[emoji] || 0;
                        return (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => addReaction(msg.id, emoji)}
                            aria-label={`Réagir avec ${emoji}`}
                            className={`px-2 py-0.5 rounded-full text-xs border transition-colors cursor-pointer ${
                              count > 0
                                ? 'border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/60 text-slate-900 dark:text-white'
                                : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            {emoji} {count > 0 ? count : ''}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSend} className="p-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                <label htmlFor="teams-chat-input" className="sr-only">
                  Écrire un message Teams
                </label>
                <input
                  id="teams-chat-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Écrire un message à ${activeThread.name}...`}
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-950 dark:text-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#6264A7] hover:bg-[#525496] text-white text-sm font-semibold cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
