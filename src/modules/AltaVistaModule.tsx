import React, { useMemo, useState } from 'react';
import { ArrowRightLeft, BookMarked, Languages } from 'lucide-react';
import {
  BABEL_COMPARISON_SAMPLES,
  type LangCode,
  translateTextOffline,
} from '../utils/retrowebLogic';

const LANG_OPTIONS: { code: LangCode; label: string }[] = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'Anglais' },
  { code: 'es', label: 'Espagnol' },
  { code: 'de', label: 'Allemand' },
];

export const AltaVistaModule: React.FC = () => {
  const [tab, setTab] = useState<'memorial' | 'babel'>('memorial');
  const [sourceLang, setSourceLang] = useState<LangCode>('en');
  const [targetLang, setTargetLang] = useState<LangCode>('fr');
  const [sourceText, setSourceText] = useState(BABEL_COMPARISON_SAMPLES[0].sourceText);
  const [activeNote, setActiveNote] = useState<string>(BABEL_COMPARISON_SAMPLES[0].note);

  const translated = useMemo(
    () => translateTextOffline(sourceText, sourceLang, targetLang),
    [sourceText, sourceLang, targetLang]
  );

  const loadSample = (sampleId: string) => {
    const found = BABEL_COMPARISON_SAMPLES.find((s) => s.id === sampleId);
    if (!found) return;
    setSourceLang(found.sourceLang);
    setTargetLang(found.targetLang);
    setSourceText(found.sourceText);
    setActiveNote(found.note);
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translated.modern || sourceText);
    setActiveNote('Inversion de langues effectuée.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Barre d'onglets AltaVista */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
            AltaVista (1995–2013) &amp; Babel Fish
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Le pionnier de la recherche plein texte et l&apos;ancêtre des traducteurs IA actuels.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setTab('memorial')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              tab === 'memorial'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>Mémorial (1995–2013)</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('babel')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              tab === 'babel'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>Héritier de Babel Fish</span>
          </button>
        </div>
      </div>

      {/* ONGLET 1 : MÉMORIAL ALTAVISTA */}
      {tab === 'memorial' && (
        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono-num">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
                <div className="text-xs text-slate-500">Naissance (DEC)</div>
                <div className="text-xl font-extrabold text-slate-950 dark:text-white mt-1">Déc. 1995</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Serveurs Alpha 64-bit ultra-rapides</div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
                <div className="text-xs text-slate-500">Rachat par Yahoo!</div>
                <div className="text-xl font-extrabold text-slate-950 dark:text-white mt-1">2003</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Via Overture Services (140 M$)</div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
                <div className="text-xs text-slate-500">Extinction définitive</div>
                <div className="text-xl font-extrabold text-rose-700 dark:text-rose-400 mt-1">8 juil. 2013</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Redirigé vers Yahoo! Search</div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              Créé par les laboratoires de <strong>Digital Equipment Corporation (DEC)</strong> en 1995, AltaVista a
              ébloui les premiers internautes par sa vitesse d&apos;indexation plein texte et ses requêtes booléennes.
              Mais à la fin des années 90, son modèle a été pris de vitesse par une idée mathématique simple : le{' '}
              <strong>PageRank de Google</strong>.
            </p>
          </section>

          {/* Schéma pédagogique : Pourquoi PageRank a changé la donne */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
              Pourquoi le PageRank de Google a détrôné AltaVista
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2">
                <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  Méthode AltaVista (1996) — Densité de mots-clés
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  Classait les pages selon la fréquence du mot recherché dans la page. Résultat : des sites peu fiables
                  répétaient un mot 500 fois en texte caché blanc sur fond blanc pour truster la première place.
                </p>
                <div className="font-mono-num text-xs bg-white dark:bg-slate-900 rounded-lg p-2.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                  Page A (spam 200× « cinéma ») &gt; Page B (vrai site officiel)
                </div>
              </div>

              <div className="rounded-2xl border border-blue-200 dark:border-blue-900 bg-blue-50/70 dark:bg-blue-950/30 p-4 space-y-2">
                <div className="text-xs font-bold text-blue-800 dark:text-blue-300">
                  Méthode Google (1998) — Autorité par liens (PageRank)
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  Chaque lien entrant depuis un site reconnu compte comme un « vote de confiance ». Une page citée par
                  des références fiables passe immédiatement devant les pages de spam.
                </p>
                <div className="font-mono-num text-xs bg-white dark:bg-slate-900 rounded-lg p-2.5 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200">
                  Site officiel (1 400 liens entrants) ≫ Page spam (0 lien)
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ONGLET 2 : HÉRITIER DE BABEL FISH (TRADUCTEUR IA) */}
      {tab === 'babel' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          {/* Exemples d'idiomes cliquables */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
              Comparer Babel Fish 1999 vs Traduction IA sur des expressions idiomatiques :
            </div>
            <div className="flex flex-wrap gap-2">
              {BABEL_COMPARISON_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => loadSample(sample.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    sourceText === sample.sourceText
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-200'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {sample.label} ({sample.sourceLang.toUpperCase()}→{sample.targetLang.toUpperCase()})
                </button>
              ))}
            </div>
          </div>

          {/* Sélecteur de langues */}
          <div className="flex items-center gap-2 sm:gap-3">
            <label htmlFor="babel-src-lang" className="sr-only">
              Langue source
            </label>
            <select
              id="babel-src-lang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value as LangCode)}
              className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-950 dark:text-white"
            >
              {LANG_OPTIONS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={swapLanguages}
              aria-label="Inverser les langues"
              className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>

            <label htmlFor="babel-tgt-lang" className="sr-only">
              Langue cible
            </label>
            <select
              id="babel-tgt-lang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value as LangCode)}
              className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-semibold text-slate-950 dark:text-white"
            >
              {LANG_OPTIONS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          {/* 2 colonnes (empilées sur mobile) façon DeepL / Google Traduction */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="babel-input" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Texte source
              </label>
              <textarea
                id="babel-input"
                rows={4}
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Saisissez une phrase à traduire..."
                className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 text-sm sm:text-base text-slate-950 dark:text-white"
              />
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/60 dark:bg-indigo-950/40 p-4">
                <div className="text-xs font-bold text-indigo-800 dark:text-indigo-300 mb-1">
                  Traduction IA moderne (fluide)
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-950 dark:text-white">
                  {translated.modern || 'Saisissez du texte à gauche...'}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-4">
                <div className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                  Souvenir Babel Fish (1999 · mot à mot)
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                  {translated.babel1999 || '—'}
                </p>
              </div>
            </div>
          </div>

          {activeNote && (
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 rounded-xl px-4 py-3">
              {activeNote}
            </p>
          )}
        </section>
      )}
    </div>
  );
};
