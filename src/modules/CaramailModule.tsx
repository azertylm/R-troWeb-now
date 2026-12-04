import React, { useEffect, useMemo, useState } from 'react';
import {
  Inbox,
  Mail,
  Menu,
  MessageSquareOff,
  PenSquare,
  Search,
  Send,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';

interface CaraEmail {
  id: string;
  folder: 'inbox' | 'sent' | 'spam' | 'trash';
  from: string;
  avatar: string;
  avatarBg: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
}

const STORAGE_KEY = 'retroweb_caramail_emails_v1';

const INITIAL_EMAILS: CaraEmail[] = [
  {
    id: 'cara-1',
    folder: 'inbox',
    from: 'Équipe GMX Caramail',
    avatar: 'GM',
    avatarBg: 'bg-blue-700',
    subject: 'Bienvenue sur votre boîte @caramail.fr — 65 Go inclus',
    preview: 'Votre adresse historique continue de fonctionner sur les serveurs européens GMX...',
    body: 'Bonjour,\n\nVotre adresse @caramail.fr est toujours active grâce au groupe européen United Internet (GMX), qui a repris le service en 2009 après la fermeture de Lycos Europe.\n\nVous bénéficiez aujourd’hui de 65 Go d’espace gratuit (contre 2 à 10 Mo au début des années 2000) et de pièces jointes jusqu’à 50 Mo.\n\nL’équipe GMX Caramail.',
    date: 'Aujourd’hui, 10:15',
    read: false,
  },
  {
    id: 'cara-2',
    folder: 'inbox',
    from: 'Camille Laurent',
    avatar: 'CL',
    avatarBg: 'bg-indigo-600',
    subject: 'Tu te souviens des salons Carachat ?',
    preview: 'On passait nos mercredis après-midi à écrire ASV ? sur le salon 15-18 ans...',
    body: 'Salut !\n\nJe suis retombée sur mon ancienne adresse @caramail.fr ! Je n’arrive pas à croire qu’elle fonctionne toujours chez GMX. Par contre le Carachat me manque un peu, même si aujourd’hui tout le monde est passé sur Discord et WhatsApp.\n\nÀ très vite,\nCamille',
    date: 'Hier, 18:42',
    read: true,
  },
  {
    id: 'cara-3',
    folder: 'sent',
    from: 'Moi (moi@caramail.fr)',
    avatar: 'MO',
    avatarBg: 'bg-emerald-600',
    subject: 'Photos du week-end (12 Mo en une pièce jointe !)',
    preview: 'En 2001 il aurait fallu 8 mails séparés pour envoyer ces photos...',
    body: 'Voici l’album complet en haute définition. Dire qu’à l’époque la boîte entière saturait à 5 Mo !',
    date: '2 déc.',
    read: true,
  },
  {
    id: 'cara-4',
    folder: 'spam',
    from: 'Loterie-Web2000',
    avatar: 'SP',
    avatarBg: 'bg-amber-600',
    subject: 'Félicitations, vous êtes le 1 000 000e visiteur !',
    preview: 'Cliquez ici pour gagner une sonnerie polyphonique gratuite...',
    body: 'Ce message typique des années 2000 a été automatiquement isolé par le filtre antispam moderne de GMX.',
    date: '1 déc.',
    read: true,
  },
];

const CARACHAT_MIGRATIONS = [
  {
    before: 'Salons publics thématiques (#musique, #ciné, #régions)',
    now: 'Serveurs communautaires Discord & subreddits',
    detail: 'Modération automatisée, salons vocaux HD, partage d’écran et fils organisés.',
  },
  {
    before: 'Discussions privées éphémères (« ASV ? »)',
    now: 'Messages privés Instagram, Snapchat, WhatsApp',
    detail: 'Chiffrement de bout en bout, notes vocales et synchronisation instantanée sur smartphone.',
  },
  {
    before: 'Connexion sur navigateur desktop 56k',
    now: 'Applications mobiles temps réel 24h/24',
    detail: 'Notifications push et appels vidéo haute définition partout.',
  },
];

export const CaramailModule: React.FC = () => {
  const [emails, setEmails] = useState<CaraEmail[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CaraEmail[]) : INITIAL_EMAILS;
    } catch {
      return INITIAL_EMAILS;
    }
  });

  const [section, setSection] = useState<'mail' | 'carachat'>('mail');
  const [folder, setFolder] = useState<'inbox' | 'sent' | 'spam' | 'trash'>('inbox');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(INITIAL_EMAILS[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [composing, setComposing] = useState(false);
  const [draftTo, setDraftTo] = useState('');
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(emails));
    } catch {
      // Ignore storage quota errors
    }
  }, [emails]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return emails.filter((m) => {
      if (m.folder !== folder) return false;
      if (!q) return true;
      return (
        m.subject.toLowerCase().includes(q) ||
        m.from.toLowerCase().includes(q) ||
        m.body.toLowerCase().includes(q)
      );
    });
  }, [emails, folder, search]);

  const selectedEmail = emails.find((e) => e.id === selectedId) || filtered[0] || null;

  const openEmail = (email: CaraEmail) => {
    setSelectedId(email.id);
    if (!email.read) {
      setEmails((prev) => prev.map((m) => (m.id === email.id ? { ...m, read: true } : m)));
    }
  };

  const deleteEmail = (id: string) => {
    setEmails((prev) =>
      prev.map((m) => (m.id === id ? { ...m, folder: 'trash' } : m))
    );
    if (selectedId === id) setSelectedId(null);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTo.trim() || !draftSubject.trim()) return;
    const newMail: CaraEmail = {
      id: `cara-${Date.now()}`,
      folder: 'sent',
      from: `À : ${draftTo.trim()}`,
      avatar: draftTo.trim().slice(0, 2).toUpperCase(),
      avatarBg: 'bg-blue-600',
      subject: draftSubject.trim(),
      preview: draftBody.trim().slice(0, 80) || '(Message sans texte)',
      body: draftBody.trim() || '(Message sans texte)',
      date: 'À l’instant',
      read: true,
    };
    setEmails((prev) => [newMail, ...prev]);
    setDraftTo('');
    setDraftSubject('');
    setDraftBody('');
    setComposing(false);
    setFolder('sent');
    setSelectedId(newMail.id);
  };

  const folderItems = [
    { id: 'inbox' as const, label: 'Boîte de réception', icon: Inbox },
    { id: 'sent' as const, label: 'Envoyés', icon: Send },
    { id: 'spam' as const, label: 'Spams', icon: ShieldAlert },
    { id: 'trash' as const, label: 'Corbeille', icon: Trash2 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 space-y-4">
      {/* Bandeau discret d'information GMX Caramail */}
      <div className="rounded-2xl border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="text-xs sm:text-sm text-blue-950 dark:text-blue-100">
          <strong>GMX Caramail :</strong> votre adresse <span className="font-mono-num">@caramail.fr</span> existe
          toujours via GMX (United Internet) avec <strong>65 Go gratuits</strong>, mais le célèbre{' '}
          <strong>Carachat</strong> a disparu.
        </p>
        <div className="inline-flex p-1 rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 shrink-0 self-start">
          <button
            type="button"
            onClick={() => setSection('mail')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              section === 'mail'
                ? 'bg-[#1c449b] text-white'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            Webmail GMX
          </button>
          <button
            type="button"
            onClick={() => setSection('carachat')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              section === 'carachat'
                ? 'bg-[#1c449b] text-white'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            Souvenir Carachat
          </button>
        </div>
      </div>

      {section === 'carachat' ? (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#1c449b] dark:text-blue-300 flex items-center justify-center shrink-0">
              <MessageSquareOff className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
                Souvenir Carachat → Messageries actuelles
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">
                Lors de la reprise par GMX en 2009, seul le service de courrier électronique a été conservé. Les usages
                des salons Carachat se sont déplacés vers Discord et les réseaux sociaux modernes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CARACHAT_MIGRATIONS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2"
              >
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Carachat (2000)</div>
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.before}</div>
                <div className="text-xs font-semibold text-[#1c449b] dark:text-blue-400 pt-2 border-t border-slate-200 dark:border-slate-700">
                  Aujourd&apos;hui → {item.now}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          {/* Barre supérieure GMX */}
          <div className="bg-[#1c449b] text-white px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                aria-label="Afficher ou masquer les dossiers GMX"
                className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Mail className="w-5 h-5 shrink-0" />
              <span className="font-display font-extrabold tracking-tight text-base sm:text-lg">
                GMX <span className="font-normal text-blue-200">Caramail</span>
              </span>
            </div>

            <div className="flex-1 max-w-sm hidden sm:flex items-center gap-2 rounded-xl bg-white/15 px-3 py-1.5">
              <Search className="w-4 h-4 text-blue-200" />
              <label htmlFor="caramail-search" className="sr-only">
                Rechercher dans GMX Caramail
              </label>
              <input
                id="caramail-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un message..."
                className="w-full bg-transparent text-sm text-white placeholder:text-blue-200 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setComposing(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#1c449b] font-bold text-xs sm:text-sm hover:bg-blue-50 shrink-0 cursor-pointer"
            >
              <PenSquare className="w-4 h-4" />
              <span>Nouveau</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[460px]">
            {/* Sidebar dossiers (tiroir pliable mobile) */}
            <aside
              className={`${
                drawerOpen ? 'block' : 'hidden'
              } md:block md:col-span-3 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 p-3 space-y-4 bg-slate-50/70 dark:bg-slate-950/40`}
            >
              <nav aria-label="Dossiers Caramail" className="space-y-1">
                {folderItems.map((item) => {
                  const Icon = item.icon;
                  const count = emails.filter((m) => m.folder === item.id).length;
                  const active = folder === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFolder(item.id);
                        setDrawerOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1c449b] text-white'
                          : 'text-slate-800 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono-num text-xs opacity-80">{count}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Jauge 65 Go */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-700 dark:text-slate-300">Stockage GMX</span>
                  <span className="font-mono-num text-[#1c449b] dark:text-blue-400">0,4 / 65 Go</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full w-[4%] bg-[#1c449b] rounded-full" />
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  En 2000 : seulement 2 à 10 Mo !
                </p>
              </div>
            </aside>

            {/* Liste de messages */}
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-600 dark:text-slate-400">
                  Aucun message dans ce dossier.
                </div>
              ) : (
                filtered.map((mail) => {
                  const isSelected = selectedEmail?.id === mail.id;
                  return (
                    <button
                      key={mail.id}
                      type="button"
                      onClick={() => openEmail(mail)}
                      className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-full ${mail.avatarBg} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                        aria-hidden="true"
                      >
                        {mail.avatar}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm truncate ${mail.read ? 'font-medium' : 'font-extrabold'} text-slate-950 dark:text-white`}>
                            {mail.from}
                          </span>
                          <span className="text-[11px] text-slate-500 shrink-0">{mail.date}</span>
                        </div>
                        <div className={`text-xs truncate mt-0.5 ${mail.read ? 'text-slate-700 dark:text-slate-300' : 'font-bold text-slate-950 dark:text-white'}`}>
                          {mail.subject}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">{mail.preview}</p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Panneau de lecture / rédaction */}
            <div className="md:col-span-5 p-4 sm:p-5">
              {composing ? (
                <form onSubmit={handleSend} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-950 dark:text-white">Nouveau message (@caramail.fr)</h3>
                    <button
                      type="button"
                      onClick={() => setComposing(false)}
                      aria-label="Annuler la rédaction"
                      className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <label htmlFor="cara-to" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Destinataire
                    </label>
                    <input
                      id="cara-to"
                      type="email"
                      required
                      value={draftTo}
                      onChange={(e) => setDraftTo(e.target.value)}
                      placeholder="ami@caramail.fr"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="cara-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Objet
                    </label>
                    <input
                      id="cara-subject"
                      type="text"
                      required
                      value={draftSubject}
                      onChange={(e) => setDraftSubject(e.target.value)}
                      placeholder="Objet du message"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="cara-body" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Message
                    </label>
                    <textarea
                      id="cara-body"
                      rows={5}
                      value={draftBody}
                      onChange={(e) => setDraftBody(e.target.value)}
                      placeholder="Écrivez votre e-mail..."
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                    />
                  </div>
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1c449b] hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Envoyer</span>
                    </button>
                  </div>
                </form>
              ) : selectedEmail ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white">
                        {selectedEmail.subject}
                      </h3>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {selectedEmail.from} · {selectedEmail.date}
                      </div>
                    </div>
                    {selectedEmail.folder !== 'trash' && (
                      <button
                        type="button"
                        onClick={() => deleteEmail(selectedEmail.id)}
                        aria-label={`Supprimer le message ${selectedEmail.subject}`}
                        className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-950/50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                    {selectedEmail.body}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Sélectionnez un message pour le lire ou cliquez sur Nouveau.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
