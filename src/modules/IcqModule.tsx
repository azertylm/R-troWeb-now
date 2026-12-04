import React, { useEffect, useState } from 'react';
import { CheckCheck, Clock, Lock, Mic, Send, ShieldCheck } from 'lucide-react';

interface EncryptedMsg {
  id: string;
  mine: boolean;
  type: 'text' | 'voice';
  text: string;
  duration?: string;
  time: string;
}

const STORAGE_KEY = 'retroweb_icq_chat_v1';

const INITIAL_MSGS: EncryptedMsg[] = [
  {
    id: 'icq-1',
    mine: false,
    type: 'text',
    text: 'Mon ancien numéro ICQ UIN était le 148-920-411 ! Dire que les serveurs ont fermé le 26 juin 2024 après 28 ans.',
    time: '15:10',
  },
  {
    id: 'icq-2',
    mine: false,
    type: 'voice',
    text: 'Message vocal simulé — « Uh-Oh ! Tu te souviens de la fleur verte ? »',
    duration: '0:08',
    time: '15:11',
  },
  {
    id: 'icq-3',
    mine: true,
    type: 'text',
    text: 'Oui ! Aujourd’hui on a le chiffrement de bout en bout, les notes vocales et les doubles coches bleues sur mobile.',
    time: '15:12',
  },
];

const ICQ_TIMELINE = [
  { year: 'Nov. 1996', title: 'Création par Mirabilis (Israël)', detail: 'Quatre jeunes fondateurs inventent la messagerie instantanée grand public et le numéro UIN (« I Seek You »).' },
  { year: '1998', title: 'Rachat par AOL (407 M$)', detail: 'ICQ dépasse 100 millions de comptes enregistrés et popularise le son culte « Uh-Oh ! ».' },
  { year: '2010', title: 'Vente à Mail.ru (VK)', detail: 'L’application reste très populaire en Europe de l’Est face à WhatsApp et Telegram.' },
  { year: '26 juin 2024', title: 'Fermeture officielle des serveurs', detail: 'Après 28 ans d’activité, VK coupe définitivement ICQ. Ses héritiers : Signal, WhatsApp et Telegram.' },
];

export const IcqModule: React.FC = () => {
  const [tab, setTab] = useState<'hommage' | 'messagerie'>('hommage');
  const [messages, setMessages] = useState<EncryptedMsg[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as EncryptedMsg[]) : INITIAL_MSGS;
    } catch {
      return INITIAL_MSGS;
    }
  });
  const [draft, setDraft] = useState('');
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      { id: `icq-${Date.now()}`, mine: true, type: 'text', text, time: now },
      {
        id: `icq-${Date.now() + 1}`,
        mine: false,
        type: 'text',
        text: 'Message reçu et chiffré instantanément ! Plus besoin de retenir son numéro UIN à 9 chiffres.',
        time: now,
      },
    ]);
    setDraft('');
  };

  const handleSendVoice = () => {
    const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      {
        id: `icq-v-${Date.now()}`,
        mine: true,
        type: 'voice',
        text: 'Note vocale enregistrée (simulée)',
        duration: '0:05',
        time: now,
      },
    ]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* En-tête & 2 onglets */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
            Fermé le 26 juin 2024 après 28 ans
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white mt-0.5">
            ICQ (1996–2024) &amp; Messageries chiffrées
          </h1>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start">
          <button
            type="button"
            onClick={() => setTab('hommage')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              tab === 'hommage'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            Hommage ICQ
          </button>
          <button
            type="button"
            onClick={() => setTab('messagerie')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              tab === 'messagerie'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            Messagerie moderne
          </button>
        </div>
      </div>

      {tab === 'hommage' ? (
        <div className="space-y-5">
          {/* Carte UIN nostalgique */}
          <section className="rounded-3xl bg-gradient-to-br from-emerald-900 to-slate-950 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-emerald-300">Identifiant historique UIN</div>
              <div className="font-mono-num text-3xl sm:text-4xl font-black tracking-wider">
                UIN #148-920-411
              </div>
              <p className="text-sm text-emerald-100/90 max-w-xl">
                Avant les numéros de téléphone et les identifiants @pseudo, chaque utilisateur ICQ mémorisait son numéro
                unique attribué dans l&apos;ordre d&apos;inscription.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 font-mono-num text-xs space-y-1 shrink-0">
              <div className="text-emerald-300 font-bold">1996 → 2024</div>
              <div>28 années de service</div>
              <div className="text-rose-300">Serveurs éteints</div>
            </div>
          </section>

          {/* Chronologie complète */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 font-extrabold text-slate-950 dark:text-white">
              <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2>Chronologie d&apos;une légende du chat</h2>
            </div>
            <ol className="divide-y divide-slate-200 dark:divide-slate-800">
              {ICQ_TIMELINE.map((ev) => (
                <li key={ev.year} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <div className="sm:col-span-3 font-mono-num font-bold text-emerald-700 dark:text-emerald-400 text-sm">
                    {ev.year}
                  </div>
                  <div className="sm:col-span-9">
                    <div className="font-bold text-slate-950 dark:text-white">{ev.title}</div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mt-0.5">{ev.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      ) : (
        /* Messagerie moderne chiffrée (style WhatsApp / Signal / Telegram) */
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="bg-emerald-800 dark:bg-emerald-950 text-white px-4 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-emerald-600 font-bold text-sm flex items-center justify-center">
                NT
              </span>
              <div>
                <div className="font-bold text-sm sm:text-base">Nicolas (Héritier Signal / WhatsApp)</div>
                <div className="text-xs text-emerald-200 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>Chiffrement de bout en bout activé</span>
                </div>
              </div>
            </div>
            <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0" />
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-950/60 space-y-3 min-h-[340px] max-h-[420px] overflow-y-auto">
            <div className="mx-auto max-w-md rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 px-3 py-2 text-center text-xs text-amber-950 dark:text-amber-200 flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Les messages et vocaux sont chiffrés de bout en bout.</span>
            </div>

            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.mine ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 space-y-1 ${
                    msg.mine
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-950 dark:text-slate-100'
                  }`}
                >
                  {msg.type === 'voice' ? (
                    <button
                      type="button"
                      onClick={() => setPlayingVoiceId(playingVoiceId === msg.id ? null : msg.id)}
                      className="flex items-center gap-3 text-left w-full cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <Mic className="w-4 h-4" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-end gap-0.5 h-5" aria-hidden="true">
                          {[35, 70, 50, 95, 60, 80, 40, 85, 55, 65, 30, 75].map((h, i) => (
                            <span
                              key={i}
                              className={`w-1 rounded-full ${
                                playingVoiceId === msg.id ? 'bg-sky-400' : msg.mine ? 'bg-emerald-200' : 'bg-emerald-600'
                              }`}
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                        <div className="text-[11px] opacity-85 mt-1 truncate">
                          {playingVoiceId === msg.id ? 'Lecture simulée...' : msg.text} ({msg.duration})
                        </div>
                      </div>
                    </button>
                  ) : (
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  )}
                  <div className="flex items-center justify-end gap-1 text-[11px] opacity-80 font-mono-num">
                    <span>{msg.time}</span>
                    {msg.mine && <CheckCheck className="w-3.5 h-3.5 text-sky-300" aria-label="Lu" />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <label htmlFor="icq-modern-chat" className="sr-only">
              Écrire un message chiffré
            </label>
            <input
              id="icq-modern-chat"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Écrire un message chiffré..."
              className="flex-1 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm text-slate-950 dark:text-white"
            />
            <button
              type="button"
              onClick={handleSendVoice}
              aria-label="Envoyer un message vocal simulé"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Envoyer</span>
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
