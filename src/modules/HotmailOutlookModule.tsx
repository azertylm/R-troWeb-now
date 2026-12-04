import React, { useEffect, useMemo, useState } from 'react';
import {
  Archive,
  PenSquare,
  Pin,
  Search,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';

interface OutlookMail {
  id: string;
  bucket: 'prioritaire' | 'autres';
  from: string;
  address: string;
  subject: string;
  date: string;
  body: string;
  aiSummary: string;
  pinned: boolean;
  archived: boolean;
}

const STORAGE_KEY = 'retroweb_outlook_mails_v1';

const INITIAL_MAILS: OutlookMail[] = [
  {
    id: 'out-1',
    bucket: 'prioritaire',
    from: 'Microsoft Outlook',
    address: 'account@outlook.com',
    subject: 'Votre adresse @hotmail.fr est toujours active dans Outlook',
    date: '09:40',
    body: 'Bonjour,\n\nMême si Hotmail a pris le nom Outlook.com en 2012-2013, toutes vos adresses historiques @hotmail.fr et @hotmail.com continuent de recevoir vos courriers nativement sans aucune perte.\n\nVotre boîte dispose désormais de 15 Go gratuits (contre 2 Mo en 1999), du tri automatique Prioritaire/Autres et du résumé par intelligence artificielle.',
    aiSummary:
      '• Les adresses @hotmail.fr et @hotmail.com restent 100 % fonctionnelles sur Outlook.com.\n• Le stockage gratuit atteint 15 Go (7 500× plus qu’en 1999).',
    pinned: true,
    archived: false,
  },
  {
    id: 'out-2',
    bucket: 'prioritaire',
    from: 'Marie Dupont',
    address: 'marie.dupont@hotmail.fr',
    subject: 'Confirmation du dîner samedi soir + plan d’accès',
    date: 'Hier',
    body: 'Coucou,\n\nC’est tout bon pour samedi à 20h15 au bistrot près de la gare ! J’ai réservé une table pour 6 personnes. Préviens-moi si tu veux qu’on fasse du covoiturage depuis le centre-ville.\n\nBises,\nMarie',
    aiSummary:
      '• Dîner confirmé samedi à 20h15 pour 6 personnes près de la gare.\n• Action demandée : confirmer si vous souhaitez partager un covoiturage.',
    pinned: false,
    archived: false,
  },
  {
    id: 'out-3',
    bucket: 'autres',
    from: 'Infolettre Numérique',
    address: 'news@techhebdo.fr',
    subject: 'Les 30 ans du webmail gratuit : de HoTMaiL à l’IA',
    date: '30 nov.',
    body: 'En juillet 1996, Sabeer Bhatia et Jack Smith lançaient HoTMaiL (clin d’œil au HTML). Racheté par Microsoft en 1997, le service a popularisé l’e-mail accessible depuis n’importe quel ordinateur connecté.',
    aiSummary:
      '• HoTMaiL a été créé en 1996 en référence au langage HTML avant d’être racheté par Microsoft en 1997.\n• Le webmail a permis de lire ses mails depuis n’importe quel navigateur.',
    pinned: false,
    archived: false,
  },
];

export const HotmailOutlookModule: React.FC = () => {
  const [mails, setMails] = useState<OutlookMail[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OutlookMail[]) : INITIAL_MAILS;
    } catch {
      return INITIAL_MAILS;
    }
  });

  const [bucket, setBucket] = useState<'prioritaire' | 'autres'>('prioritaire');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_MAILS[0].id);
  const [summaryVisible, setSummaryVisible] = useState<Record<string, boolean>>({});
  const [composing, setComposing] = useState(false);
  const [toInput, setToInput] = useState('');
  const [subjectInput, setSubjectInput] = useState('');
  const [bodyInput, setBodyInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mails));
    } catch {
      // Ignore
    }
  }, [mails]);

  const visibleMails = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mails
      .filter((m) => !m.archived && m.bucket === bucket)
      .filter((m) =>
        !q
          ? true
          : m.subject.toLowerCase().includes(q) ||
            m.from.toLowerCase().includes(q) ||
            m.body.toLowerCase().includes(q)
      )
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [mails, bucket, search]);

  const selectedMail = mails.find((m) => m.id === selectedId && !m.archived) || visibleMails[0] || null;

  const togglePin = (id: string) => {
    setMails((prev) => prev.map((m) => (m.id === id ? { ...m, pinned: !m.pinned } : m)));
  };

  const archiveMail = (id: string) => {
    setMails((prev) => prev.map((m) => (m.id === id ? { ...m, archived: true } : m)));
  };

  const deleteMail = (id: string) => {
    setMails((prev) => prev.filter((m) => m.id !== id));
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toInput.trim() || !subjectInput.trim()) return;
    const created: OutlookMail = {
      id: `out-${Date.now()}`,
      bucket: 'prioritaire',
      from: `Envoyé à ${toInput.trim()}`,
      address: toInput.trim(),
      subject: subjectInput.trim(),
      date: 'À l’instant',
      body: bodyInput.trim() || '(Message envoyé depuis votre compte @hotmail.fr / Outlook)',
      aiSummary: `• Message rédigé à destination de ${toInput.trim()}.\n• Objet principal : ${subjectInput.trim()}.`,
      pinned: false,
      archived: false,
    };
    setMails((prev) => [created, ...prev]);
    setToInput('');
    setSubjectInput('');
    setBodyInput('');
    setComposing(false);
    setBucket('prioritaire');
    setSelectedId(created.id);
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 space-y-4">
      {/* En-tête Outlook Fluent Design */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="bg-[#0078D4] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-extrabold text-lg tracking-tight">Outlook</span>
            <span className="text-xs text-sky-100 hidden sm:inline">
              Compatibilité native @hotmail.com &amp; @hotmail.fr
            </span>
          </div>

          <div className="flex-1 max-w-md flex items-center gap-2 rounded-xl bg-white/15 px-3 py-1.5 min-w-[180px]">
            <Search className="w-4 h-4 text-sky-100 shrink-0" />
            <label htmlFor="outlook-search" className="sr-only">
              Rechercher dans Outlook
            </label>
            <input
              id="outlook-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher dans vos e-mails..."
              className="w-full bg-transparent text-sm text-white placeholder:text-sky-100 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setComposing(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#0078D4] font-bold text-xs sm:text-sm hover:bg-sky-50 cursor-pointer"
          >
            <PenSquare className="w-4 h-4" />
            <span>Nouveau courrier</span>
          </button>
        </div>

        {/* Barre Prioritaire / Autres + Jauge 15 Go */}
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/40">
          <div className="flex items-center gap-1">
            {([
              { id: 'prioritaire', label: 'Prioritaire' },
              { id: 'autres', label: 'Autres' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBucket(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  bucket === tab.id
                    ? 'bg-white dark:bg-slate-900 text-[#0078D4] dark:text-sky-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <span className="text-slate-600 dark:text-slate-400">Stockage gratuit :</span>
            <div className="w-24 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full w-[18%] bg-[#0078D4] rounded-full" />
            </div>
            <span className="font-mono-num font-bold text-slate-900 dark:text-white">2,7 / 15 Go</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[430px]">
          {/* Liste e-mails */}
          <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
            {visibleMails.length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-600 dark:text-slate-400">
                Aucun e-mail dans « {bucket} ».
              </div>
            ) : (
              visibleMails.map((mail) => (
                <button
                  key={mail.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(mail.id);
                    setComposing(false);
                  }}
                  className={`w-full text-left p-4 space-y-1 transition-colors cursor-pointer ${
                    selectedMail?.id === mail.id
                      ? 'bg-sky-50 dark:bg-sky-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-950 dark:text-white flex items-center gap-1.5 truncate">
                      {mail.pinned && <Pin className="w-3.5 h-3.5 text-[#0078D4] shrink-0" />}
                      <span className="truncate">{mail.from}</span>
                    </span>
                    <span className="text-xs text-slate-500 shrink-0">{mail.date}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {mail.subject}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">{mail.body}</p>
                </button>
              ))
            )}
          </div>

          {/* Panneau de lecture / rédaction */}
          <div className="md:col-span-7 p-4 sm:p-6">
            {composing ? (
              <form onSubmit={handleCompose} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-950 dark:text-white">Nouveau courrier Outlook</h3>
                  <button
                    type="button"
                    onClick={() => setComposing(false)}
                    aria-label="Fermer la rédaction"
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <input
                  type="email"
                  required
                  value={toInput}
                  onChange={(e) => setToInput(e.target.value)}
                  placeholder="À : destinataire@hotmail.fr"
                  aria-label="Destinataire"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                />
                <input
                  type="text"
                  required
                  value={subjectInput}
                  onChange={(e) => setSubjectInput(e.target.value)}
                  placeholder="Objet"
                  aria-label="Objet du courrier"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                />
                <textarea
                  rows={5}
                  value={bodyInput}
                  onChange={(e) => setBodyInput(e.target.value)}
                  placeholder="Écrivez votre message..."
                  aria-label="Contenu du courrier"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setComposing(false)}
                    className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-sm font-semibold cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0078D4] hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Envoyer</span>
                  </button>
                </div>
              </form>
            ) : selectedMail ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
                      {selectedMail.subject}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      De : <strong>{selectedMail.from}</strong> ({selectedMail.address}) · {selectedMail.date}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => togglePin(selectedMail.id)}
                      aria-label="Épingler cet e-mail"
                      className={`p-2 rounded-lg border text-xs cursor-pointer ${
                        selectedMail.pinned
                          ? 'border-[#0078D4] bg-sky-50 dark:bg-sky-950 text-[#0078D4]'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Pin className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => archiveMail(selectedMail.id)}
                      aria-label="Archiver cet e-mail"
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMail(selectedMail.id)}
                      aria-label="Supprimer cet e-mail"
                      className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950 text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Bouton Résumer ce mail (IA) */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setSummaryVisible((prev) => ({
                        ...prev,
                        [selectedMail.id]: !prev[selectedMail.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200 text-xs sm:text-sm font-bold hover:bg-sky-100 dark:hover:bg-sky-900/60 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#0078D4] dark:text-sky-400" />
                    <span>Résumer ce mail (IA)</span>
                  </button>

                  {summaryVisible[selectedMail.id] && (
                    <div className="mt-3 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-3.5 text-sm text-slate-900 dark:text-slate-100 whitespace-pre-line">
                      <div className="text-xs font-bold text-[#0078D4] dark:text-sky-400 mb-1">
                        Résumé instantané (2 lignes)
                      </div>
                      {selectedMail.aiSummary}
                    </div>
                  )}
                </div>

                <div className="text-sm sm:text-base text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                  {selectedMail.body}
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Sélectionnez un message pour afficher son contenu.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
