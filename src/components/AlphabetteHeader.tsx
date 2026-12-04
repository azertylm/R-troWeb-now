import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart2,
  Crown,
  Heart,
  LayoutGrid,
  Moon,
  MoreHorizontal,
  Star,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

interface AlphabetteHeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  bigMode: boolean;
  onToggleBigMode: () => void;
  simpleMode: boolean;
  onToggleSimpleMode: () => void;
  onGoHome: () => void;
  getSpeechText: () => string;
}

interface SuiteAppItem {
  id: string;
  name: string;
  description: string;
  url: string;
  isNew?: boolean;
}

const SUITE_APPS: SuiteAppItem[] = [
  {
    id: 'retroweb-plus',
    name: 'RétroWeb+now',
    description: 'Les 24 sites cultes des années 90-2000 dans ce qu’ils sont devenus.',
    url: '#',
    isNew: true,
  },
  {
    id: 'info-perso',
    name: 'Info Perso',
    description: 'Coffre-fort local clair pour vos démarches et mémos essentiels.',
    url: 'https://alphabette.fr',
  },
  {
    id: 'chrono-zen',
    name: 'Chrono Zen',
    description: 'Minuteur lisible et routines quotidiennes sans distraction.',
    url: 'https://alphabette.fr',
    isNew: true,
  },
  {
    id: 'mots-clairs',
    name: 'Mots Clairs',
    description: 'Jeux de lettres accessibles en grand format, hors-ligne.',
    url: 'https://alphabette.fr',
    isNew: true,
  },
  {
    id: 'budget-clair',
    name: 'Budget Clair',
    description: 'Suivi simple des dépenses mensuelles 100 % sur votre appareil.',
    url: 'https://alphabette.fr',
  },
  {
    id: 'carnet-sante',
    name: 'Carnet Mémo',
    description: 'Rendez-vous, contacts d’urgence et notes de lecture.',
    url: 'https://alphabette.fr',
  },
];

type ActiveModal =
  | null
  | 'apps'
  | 'news'
  | 'subscription'
  | 'donate'
  | 'install'
  | 'feedback'
  | 'language';

export const AlphabetteHeader: React.FC<AlphabetteHeaderProps> = ({
  theme,
  onToggleTheme,
  bigMode,
  onToggleBigMode,
  simpleMode,
  onToggleSimpleMode,
  onGoHome,
  getSpeechText,
}) => {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [language, setLanguage] = useState<'FR' | 'EN' | 'ES'>('FR');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const [pinned, setPinned] = useState<boolean>(() => {
    try {
      return localStorage.getItem('alphabette_pinned_retroweb') === '1';
    } catch {
      return false;
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('alphabette_suite_favorites');
      return saved ? (JSON.parse(saved) as string[]) : ['retroweb-plus'];
    } catch {
      return ['retroweb-plus'];
    }
  });

  const menuRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setActiveModal(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('alphabette_suite_favorites', JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const togglePinned = () => {
    setPinned((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('alphabette_pinned_retroweb', next ? '1' : '0');
      } catch {
        // Ignore
      }
      showToast(next ? 'RétroWeb+now épinglée dans votre en-tête.' : 'Épingle retirée.');
      return next;
    });
    setMenuOpen(false);
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Synthèse vocale indisponible sur ce navigateur.');
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const content = getSpeechText().slice(0, 1400);
    if (!content) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(content);
    utterance.lang = language === 'FR' ? 'fr-FR' : language === 'ES' ? 'es-ES' : 'en-US';
    utterance.rate = 0.98;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackSent(true);
    setFeedbackText('');
    showToast('Merci pour votre avis sur RétroWeb+now.');
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 w-full select-none">
        {/* 1. BARRE SUPÉRIEURE (Top Bar Écosystème — dimensions strictes en px) */}
        <div
          className={`flex w-full flex-nowrap items-center justify-between gap-[6px] px-[10px] sm:px-[16px] h-[46px] sm:h-[50px] text-white transition-colors ${
            theme === 'dark' ? 'bg-[#0b1220]' : 'bg-[#182334]'
          }`}
        >
          {/* Bloc de gauche */}
          <div className="flex items-center gap-[5px] sm:gap-[10px] min-w-0">
            {/* Logo + Nom */}
            <a
              href="https://alphabette.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-[5px] sm:gap-[7px] shrink-0 rounded-[8px] py-[2px] pr-[2px] hover:opacity-90 transition-opacity"
              aria-label="Accueil de l'écosystème Alphabette (alphabette.fr)"
            >
              <span className="flex items-center justify-center w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] rounded-full bg-[#3355d1] text-white font-bold text-[15px] sm:text-[16px] leading-none shrink-0">
                a
              </span>
              <span className="font-bold lowercase tracking-tight text-[14.5px] sm:text-[17px] leading-none text-white whitespace-nowrap">
                alphabette
              </span>
            </a>

            {/* Bouton .eu */}
            <a
              href="https://alphabette.eu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-[32px] h-[32px] sm:w-[36px] sm:h-[36px] rounded-full bg-white/10 hover:bg-white/20 text-white text-[11.5px] sm:text-[13px] font-semibold leading-none shrink-0 transition-colors"
              aria-label="Laboratoire Alphabette Europe (alphabette.eu)"
            >
              .eu
            </a>

            {/* Bouton Toutes les applis */}
            <button
              type="button"
              onClick={() => setActiveModal('apps')}
              aria-label="Toutes les applis de la suite Alphabette"
              className="flex items-center justify-center gap-[6px] w-[32px] h-[32px] sm:w-auto sm:h-[36px] sm:px-[11px] rounded-full bg-white/10 hover:bg-white/20 text-white shrink-0 transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-[16px] h-[16px] sm:w-[17px] sm:h-[17px] shrink-0" />
              <span className="hidden sm:inline text-[12.5px] font-semibold whitespace-nowrap leading-none">
                Toutes les applis
              </span>
            </button>

            {/* Bouton NEW */}
            <button
              type="button"
              onClick={() => setActiveModal('news')}
              aria-label="Nouveautés Alphabette"
              className="flex items-center justify-center w-[32px] h-[32px] sm:w-[36px] sm:h-[36px] rounded-full bg-white/10 hover:bg-white/20 shrink-0 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center justify-center px-[4px] py-[2px] rounded-[4px] bg-gradient-to-b from-sky-200 to-sky-400 text-[#0f172a] font-extrabold text-[8.5px] sm:text-[9px] uppercase leading-none tracking-tight">
                NEW
              </span>
            </button>
          </div>

          {/* Bloc de droite : Abonnement */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveModal('subscription')}
              aria-label="Informations sur l'abonnement Alphabette"
              className="flex items-center justify-center gap-[5px] h-[32px] sm:h-[36px] px-[8px] sm:px-[14px] rounded-full bg-white/10 hover:bg-white/15 border-[1.5px] border-[#f59e0b] text-[#fbbf24] font-bold text-[11.5px] sm:text-[13.5px] leading-none whitespace-nowrap transition-colors cursor-pointer"
            >
              <Crown className="w-[13px] h-[13px] sm:w-[14px] sm:h-[14px] text-[#f59e0b] shrink-0" />
              <span>Abonnement</span>
            </button>
          </div>
        </div>

        {/* 2. BARRE INFÉRIEURE (Barre d'Application & Accessibilité — dimensions strictes en px) */}
        <div
          className={`flex w-full flex-nowrap items-center justify-between gap-[6px] px-[10px] sm:px-[16px] h-[54px] sm:h-[58px] border-b transition-colors ${
            theme === 'dark'
              ? 'bg-[#0f172a] border-[#334155] text-white'
              : 'bg-[#ffffff] border-[#e2e8f0] text-[#0f172a]'
          }`}
        >
          {/* Bloc de gauche : Application active */}
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={onGoHome}
              className="text-left max-w-full block group cursor-pointer rounded-[6px]"
              aria-label="Retour à l'écran d'accueil de RétroWeb+now"
            >
              <div className="flex items-center gap-[4px] min-w-0">
                <span
                  className={`font-display font-extrabold tracking-tight text-[13.5px] sm:text-[20px] leading-[1.15] truncate ${
                    theme === 'dark' ? 'text-white' : 'text-[#3f51b5]'
                  }`}
                >
                  RétroWeb+now
                </span>
                {pinned && (
                  <Star
                    className="w-[13px] h-[13px] text-amber-400 fill-amber-400 shrink-0"
                    aria-label="Application épinglée"
                  />
                )}
              </div>
              <div
                className={`text-[9px] sm:text-[10.5px] font-semibold uppercase tracking-[0.04em] leading-[1.2] truncate ${
                  theme === 'dark' ? 'text-slate-400' : 'text-[#64748b]'
                }`}
              >
                LE WEB 90-2000 EN 2026
              </div>
            </button>
          </div>

          {/* Bloc de droite : 5 boutons d'action exactement */}
          <div className="flex items-center gap-[4px] sm:gap-[7px] shrink-0">
            {/* 1. Bouton Don */}
            <button
              type="button"
              onClick={() => setActiveModal('donate')}
              aria-label="Soutenir Alphabette par un don"
              className="flex items-center justify-center w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-[10px] sm:rounded-[11px] bg-[#db2777] hover:bg-[#be185d] text-white shrink-0 transition-colors cursor-pointer"
            >
              <Heart className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] fill-white text-white" />
            </button>

            {/* 2. Bouton BIG */}
            <button
              type="button"
              onClick={onToggleBigMode}
              aria-pressed={bigMode}
              aria-label={bigMode ? 'Désactiver le mode grand texte BIG' : 'Activer le mode grand texte BIG'}
              className={`flex items-center justify-center gap-[3px] sm:gap-[4px] h-[34px] sm:h-[38px] px-[7px] sm:px-[11px] rounded-[10px] sm:rounded-[11px] font-extrabold text-[11.5px] sm:text-[14px] leading-none whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                bigMode
                  ? 'bg-[#312e81] text-amber-200 ring-2 ring-amber-400'
                  : 'bg-[#4338ca] hover:bg-[#3730a3] text-white'
              }`}
            >
              <span>BIG</span>
              <BarChart2 className="w-[13px] h-[13px] sm:w-[15px] sm:h-[15px]" />
            </button>

            {/* 3. Bouton Mode Nuit / Jour */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Passer en mode jour Clarté' : 'Passer en mode nuit Onyx'}
              className={`flex items-center justify-center w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full border shrink-0 transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#1e293b] border-[#334155] text-[#fbbf24] hover:bg-[#334155]'
                  : 'bg-[#f1f5f9] border-[#e2e8f0] text-[#334155] hover:bg-[#e2e8f0]'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
              ) : (
                <Moon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
              )}
            </button>

            {/* 4. Bouton Lecture à haute voix */}
            <button
              type="button"
              onClick={handleToggleSpeech}
              aria-pressed={speaking}
              aria-label={speaking ? 'Arrêter la lecture à haute voix' : 'Lire la page à haute voix'}
              className={`flex items-center justify-center w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full border shrink-0 transition-colors cursor-pointer ${
                speaking
                  ? 'bg-[#047857] border-[#047857] text-white hover:bg-[#065f46]'
                  : theme === 'dark'
                  ? 'bg-[#1e293b] border-[#334155] text-slate-200 hover:bg-[#334155]'
                  : 'bg-[#f1f5f9] border-[#e2e8f0] text-[#334155] hover:bg-[#e2e8f0]'
              }`}
            >
              {speaking ? (
                <VolumeX className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
              ) : (
                <Volume2 className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
              )}
            </button>

            {/* 5. Bouton Plus d'options (...) */}
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Plus d'options"
                className={`flex items-center justify-center w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] rounded-full border shrink-0 transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#1e293b] border-[#334155] text-slate-200 hover:bg-[#334155]'
                    : 'bg-[#f1f5f9] border-[#e2e8f0] text-[#334155] hover:bg-[#e2e8f0]'
                }`}
              >
                <MoreHorizontal className="w-[18px] h-[18px]" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  aria-label="Menu d'options de l'application"
                  className="absolute right-0 mt-[8px] w-[260px] rounded-[14px] border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl py-[6px] z-50 text-[14px]"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={togglePinned}
                    className="w-full flex items-center justify-between px-[14px] py-[10px] text-left text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>⭐ Épingler cette appli</span>
                    {pinned && <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">Actif</span>}
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal('subscription');
                    }}
                    className="w-full flex items-center justify-between px-[14px] py-[10px] text-left text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>👤 Mon inscription</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onToggleSimpleMode();
                      setMenuOpen(false);
                      showToast(
                        !simpleMode
                          ? 'Mode simple activé : lecture agrandie et épurée.'
                          : 'Mode simple désactivé.'
                      );
                    }}
                    className="w-full flex items-center justify-between px-[14px] py-[10px] text-left text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>🧘 Mode simple</span>
                    {simpleMode && <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">Actif</span>}
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal('install');
                    }}
                    className="w-full flex items-center justify-between px-[14px] py-[10px] text-left text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>📱 Installer sur mon téléphone</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setFeedbackSent(false);
                      setActiveModal('feedback');
                    }}
                    className="w-full flex items-center justify-between px-[14px] py-[10px] text-left text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>💬 Donner mon avis</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      window.print();
                    }}
                    className="w-full flex items-center justify-between px-[14px] py-[10px] text-left text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>🖨️ Imprimer</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveModal('language');
                    }}
                    className="w-full flex items-center justify-between px-[14px] py-[10px] text-left text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>🌐 Langue</span>
                    <span className="font-mono-num text-[12px] font-bold text-slate-600 dark:text-slate-300">
                      {language}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Toast discret de confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-4 py-2.5 text-sm font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      {/* MODALES AUTONOMES DE LA DOUBLE BARRE */}
      {activeModal && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="alphabette-modal-title"
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modale : Toutes les applis */}
            {activeModal === 'apps' && (
              <div>
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                  <h2 id="alphabette-modal-title" className="text-lg font-bold">
                    Toutes les applis Alphabette
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Fermer la fenêtre Toutes les applis"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <ul className="divide-y divide-slate-200 dark:divide-slate-800 max-h-[60vh] overflow-y-auto">
                  {SUITE_APPS.map((app) => {
                    const isFav = favorites.includes(app.id);
                    return (
                      <li key={app.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-950 dark:text-white">{app.name}</div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{app.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(app.id)}
                          aria-label={isFav ? `Retirer ${app.name} des favoris` : `Ajouter ${app.name} aux favoris`}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-lg cursor-pointer"
                        >
                          {isFav ? '⭐' : '☆'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            )}

            {/* Modale : Nouveautés */}
            {activeModal === 'news' && (
              <div>
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
                  <h2 id="alphabette-modal-title" className="text-lg font-bold">
                    Nouveautés Alphabette
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Fermer la fenêtre Nouveautés"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SUITE_APPS.filter((a) => a.isNew).map((app) => {
                    const isFav = favorites.includes(app.id);
                    return (
                      <li key={app.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-950 dark:text-white">{app.name}</div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{app.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(app.id)}
                          aria-label={isFav ? `Retirer ${app.name} des favoris` : `Ajouter ${app.name} aux favoris`}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-lg cursor-pointer"
                        >
                          {isFav ? '⭐' : '☆'}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            )}

            {/* Modale : Abonnement (7 mai — 15 € / an ou 40 € / an) */}
            {activeModal === 'subscription' && (
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 id="alphabette-modal-title" className="text-lg font-bold flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-500" />
                    Abonnement Alphabette
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Fermer la fenêtre Abonnement"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Lancement de l’abonnement payant prévu le <strong>7 mai</strong> pour soutenir des applications
                  européennes sans publicité ni pistage :
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-slate-50 dark:bg-slate-800/60">
                    <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">Une application</div>
                    <div className="font-mono-num text-2xl font-extrabold text-slate-950 dark:text-white mt-1">
                      15 € <span className="text-sm font-normal text-slate-600 dark:text-slate-400">/ an</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Accès complet à l’appli de votre choix.</p>
                  </div>
                  <div className="rounded-xl border-2 border-amber-500 p-4 bg-amber-50/60 dark:bg-amber-950/30">
                    <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">Toute la suite</div>
                    <div className="font-mono-num text-2xl font-extrabold text-slate-950 dark:text-white mt-1">
                      40 € <span className="text-sm font-normal text-slate-600 dark:text-slate-400">/ an</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">Toutes les applis Alphabette en un compte.</p>
                  </div>
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            )}

            {/* Modale : Don */}
            {activeModal === 'donate' && (
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 id="alphabette-modal-title" className="text-lg font-bold">
                    Soutenir Alphabette
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Fermer la fenêtre Don"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Alphabette est indépendant, sans publicité et respectueux de votre vie privée. Votre contribution aide à
                  maintenir les serveurs et développer de nouvelles applications accessibles.
                </p>
                <div className="flex gap-2">
                  {['5 €', '10 €', '20 €'].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        showToast(`Merci pour votre intention de soutien (${amount}) !`);
                      }}
                      className="flex-1 py-2.5 rounded-xl border border-pink-300 dark:border-pink-800 bg-pink-50 dark:bg-pink-950/40 text-pink-800 dark:text-pink-200 font-bold text-sm hover:bg-pink-100 dark:hover:bg-pink-900/50 cursor-pointer"
                    >
                      {amount}
                    </button>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            )}

            {/* Modale : Installer */}
            {activeModal === 'install' && (
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 id="alphabette-modal-title" className="text-lg font-bold">
                    Installer sur mon téléphone
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Fermer la fenêtre d'installation"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  <li>Sur Android (Chrome) : ouvrez le menu ⋮ puis touchez <strong>Ajouter à l’écran d’accueil</strong>.</li>
                  <li>Sur iPhone (Safari) : touchez l’icône Partager puis <strong>Sur l’écran d’accueil</strong>.</li>
                  <li>RétroWeb+now s’ouvrira alors comme une application native, hors-ligne.</li>
                </ol>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 text-sm font-semibold cursor-pointer"
                  >
                    Compris
                  </button>
                </div>
              </div>
            )}

            {/* Modale : Avis */}
            {activeModal === 'feedback' && (
              <form onSubmit={handleFeedbackSubmit} className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 id="alphabette-modal-title" className="text-lg font-bold">
                    Donner mon avis
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Fermer la fenêtre d'avis"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                {feedbackSent ? (
                  <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">
                    Votre retour a bien été enregistré localement. Merci !
                  </p>
                ) : (
                  <>
                    <label htmlFor="alphabette-feedback-input" className="block text-sm text-slate-700 dark:text-slate-300">
                      Un souvenir à ajouter ou une suggestion sur RétroWeb+now ?
                    </label>
                    <textarea
                      id="alphabette-feedback-input"
                      rows={3}
                      required
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Écrivez votre message ici..."
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-white"
                    />
                  </>
                )}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold cursor-pointer"
                  >
                    Fermer
                  </button>
                  {!feedbackSent && (
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
                    >
                      Envoyer
                    </button>
                  )}
                </div>
              </form>
            )}

            {/* Modale : Langue */}
            {activeModal === 'language' && (
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 id="alphabette-modal-title" className="text-lg font-bold">
                    Langue de l’interface
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Fermer le sélecteur de langue"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-2">
                  {([
                    { code: 'FR', label: 'Français (principal)' },
                    { code: 'EN', label: 'English (synthèse vocale)' },
                    { code: 'ES', label: 'Español (synthèse vocale)' },
                  ] as const).map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLanguage(item.code);
                        setActiveModal(null);
                        showToast(`Langue sélectionnée : ${item.code}`);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-medium cursor-pointer ${
                        language === item.code
                          ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-200'
                          : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-num font-bold">{item.code}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
