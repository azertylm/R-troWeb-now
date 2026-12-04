import React, { useEffect, useState } from 'react';
import { BookOpen, Edit3, List, RotateCcw, Save, X } from 'lucide-react';

interface WikiArticle {
  id: string;
  title: string;
  subtitle: string;
  infobox: { label: string; value: string }[];
  sections: { heading: string; text: string }[];
  relatedIds: string[];
}

const DEFAULT_ARTICLES: WikiArticle[] = [
  {
    id: 'internet',
    title: 'Internet',
    subtitle: 'Réseau informatique mondial interconnecté',
    infobox: [
      { label: 'Protocole clé', value: 'TCP/IP (1983)' },
      { label: 'Utilisateurs', value: '5,5+ milliards (2026)' },
      { label: 'Accès dominant', value: 'Fibre optique & 5G' },
    ],
    sections: [
      {
        heading: 'Présentation',
        text: 'Internet est le réseau mondial reliant des milliards d’ordinateurs, de serveurs et de smartphones grâce aux protocoles ouverts TCP/IP. Né des travaux d’ARPANET dans les années 1970, il sert de socle au World Wide Web, au courrier électronique et au streaming.',
      },
      {
        heading: 'Évolution en France',
        text: 'Après l’ère pionnière du Minitel et des modems 56k de la fin des années 90, l’ADSL puis la Fibre optique ont généralisé l’accès très haut débit illimité.',
      },
    ],
    relatedIds: ['www', 'fibre-optique', 'minitel', 'smartphone'],
  },
  {
    id: 'www',
    title: 'World Wide Web',
    subtitle: 'Système hypertexte public fonctionnant sur Internet',
    infobox: [
      { label: 'Inventeur', value: 'Tim Berners-Lee (CERN)' },
      { label: 'Année', value: '1989 (public 1991)' },
      { label: 'Standards', value: 'HTML5, CSS, HTTPS' },
    ],
    sections: [
      {
        heading: 'Origines au CERN',
        text: 'Inventé par Tim Berners-Lee et Robert Cailliau en 1989, le World Wide Web permet de naviguer de document en document grâce aux liens hypertextes et aux adresses URL.',
      },
      {
        heading: 'Du Web 1.0 au Web contemporain',
        text: 'Les pages statiques des années 90 ont cédé la place aux applications web réactives, aux encyclopédies collaboratives comme Wikipédia et aux interfaces enrichies par l’Intelligence artificielle.',
      },
    ],
    relatedIds: ['internet', 'wikipedia', 'ia'],
  },
  {
    id: 'ia',
    title: 'Intelligence artificielle',
    subtitle: 'Systèmes informatiques capables d’apprendre et de raisonner',
    infobox: [
      { label: 'Terme forgé', value: '1956 (Dartmouth)' },
      { label: 'Architecture clé', value: 'Réseaux neuronaux / Transformers' },
      { label: 'Usages courants', value: 'Traduction, synthèse, code' },
    ],
    sections: [
      {
        heading: 'De la traduction mot à mot aux modèles génératifs',
        text: 'Alors que les premiers outils grand public comme Babel Fish (1997) traduisaient mot à mot, les modèles neuronaux modernes comprennent le contexte, résument des courriels et assistent la recherche sur Internet.',
      },
      {
        heading: 'Enjeux de fiabilité',
        text: 'Les sources encyclopédiques vérifiées et collaboratives telles que Wikipédia jouent un rôle majeur pour croiser et vérifier les informations générées.',
      },
    ],
    relatedIds: ['wikipedia', 'www', 'smartphone'],
  },
  {
    id: 'smartphone',
    title: 'Smartphone',
    subtitle: 'Téléphone mobile doté des fonctions d’un ordinateur connecté',
    infobox: [
      { label: 'Point de bascule', value: '2007–2008 (écrans capacitifs)' },
      { label: 'Systèmes', value: 'Android, iOS' },
      { label: 'Part du trafic web', value: '> 60 % mondial' },
    ],
    sections: [
      {
        heading: 'Internet dans la poche',
        text: 'Le smartphone a remplacé en un seul appareil le téléphone fixe, l’appareil photo, le baladeur MP3, le GPS et le terminal Minitel, transformant la conception même du World Wide Web en « mobile-first ».',
      },
    ],
    relatedIds: ['internet', 'www', 'minitel'],
  },
  {
    id: 'fibre-optique',
    title: 'Fibre optique',
    subtitle: 'Fil de verre ou plastique transmettant les données par la lumière',
    infobox: [
      { label: 'Débit résidentiel', value: '1 à 8 Gbit/s' },
      { label: 'Comparatif 56k', value: '35 714× plus rapide (à 2 Gbit/s)' },
      { label: 'Déploiement FR', value: '> 90 % raccordables' },
    ],
    sections: [
      {
        heading: 'La fin du réseau cuivre',
        text: 'Contrairement aux lignes téléphoniques utilisées par le Minitel, le 56k et l’ADSL, la fibre optique transporte des impulsions lumineuses sur de longues distances avec une latence minime.',
      },
    ],
    relatedIds: ['internet', 'minitel'],
  },
  {
    id: 'minitel',
    title: 'Minitel',
    subtitle: 'Terminal télématique français exploité de 1982 à 2012',
    infobox: [
      { label: 'Opérateur', value: 'PTT / France Télécom' },
      { label: 'Exploitation', value: '1982 – 30 juin 2012' },
      { label: 'Services 3615', value: '25 000+ au pic' },
    ],
    sections: [
      {
        heading: 'Un précurseur national',
        text: 'Avant la démocratisation d’Internet et du World Wide Web, 9 millions de terminaux Minitel permettaient déjà de consulter l’annuaire, la météo, la SNCF ou des messageries en France.',
      },
    ],
    relatedIds: ['internet', 'smartphone', 'fibre-optique'],
  },
  {
    id: 'coupe-du-monde',
    title: 'Coupe du monde de football',
    subtitle: 'Compétition internationale majeure organisée par la FIFA',
    infobox: [
      { label: 'Création', value: '1930 (Uruguay)' },
      { label: 'Victoires France', value: '1998 et 2018' },
      { label: 'Audience TV & Web', value: 'Plus de 3,5 milliards' },
    ],
    sections: [
      {
        heading: '1998 : le premier grand rendez-vous sportif sur le Web français',
        text: 'La victoire de la France en juillet 1998 a coïncidé avec les débuts de la presse sportive en ligne, avant l’arrivée des applications temps réel sur Smartphone.',
      },
    ],
    relatedIds: ['internet', 'smartphone'],
  },
  {
    id: 'wikipedia',
    title: 'Wikipédia',
    subtitle: 'Encyclopédie universelle, libre et multilingue',
    infobox: [
      { label: 'Lancement', value: '15 janvier 2001' },
      { label: 'Articles (FR)', value: 'Plus de 2,6 millions' },
      { label: 'Interface', value: 'Vector 2022 (mode sombre natif)' },
    ],
    sections: [
      {
        heading: 'Un bien commun sans publicité',
        text: 'Hébergée par la Wikimedia Foundation et financée par les dons, Wikipédia est rédigée bénévolement dans plus de 300 langues. Son habillage Vector 2022 privilégie une colonne de lecture confortable, un sommaire fixe et un mode sombre natif.',
      },
      {
        heading: 'Modifier un article',
        text: 'Le principe fondateur du wiki permet à chaque lecteur de corriger ou d’enrichir un paragraphe. Testez le bouton « Modifier » en haut de cet article pour l’éditer localement.',
      },
    ],
    relatedIds: ['www', 'internet', 'ia'],
  },
];

const EDITS_STORAGE_KEY = 'retroweb_wiki_edits_v1';

export const WikipediaModule: React.FC = () => {
  const [articleId, setArticleId] = useState<string>('wikipedia');
  const [tocOpenMobile, setTocOpenMobile] = useState(false);
  const [editing, setEditing] = useState(false);

  const [customTexts, setCustomTexts] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(EDITS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [draftText, setDraftText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(EDITS_STORAGE_KEY, JSON.stringify(customTexts));
    } catch {
      // Ignore
    }
  }, [customTexts]);

  const article = DEFAULT_ARTICLES.find((a) => a.id === articleId) || DEFAULT_ARTICLES[0];
  const leadParagraph = customTexts[article.id] ?? article.sections[0].text;
  const isModified = Boolean(customTexts[article.id]);

  const openEditor = () => {
    setDraftText(leadParagraph);
    setEditing(true);
  };

  const saveEdit = () => {
    if (!draftText.trim()) return;
    setCustomTexts((prev) => ({ ...prev, [article.id]: draftText.trim() }));
    setEditing(false);
  };

  const resetEdit = () => {
    setCustomTexts((prev) => {
      const next = { ...prev };
      delete next[article.id];
      return next;
    });
    setEditing(false);
  };

  const navigateTo = (id: string) => {
    setArticleId(id);
    setEditing(false);
    setTocOpenMobile(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-4">
      {/* En-tête Vector 2022 */}
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center font-serif font-bold text-xl text-slate-950 dark:text-white">
            W
          </span>
          <div>
            <div className="font-serif font-bold text-lg text-slate-950 dark:text-white leading-none">
              Wikipédia
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Plus de 2,6 millions d&apos;articles en français · Habillage Vector 2022
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setTocOpenMobile((o) => !o)}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
        >
          <List className="w-4 h-4" />
          <span>Sommaire &amp; Articles</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sommaire & index des 8 articles (tiroir pliable sur mobile) */}
        <aside
          className={`${
            tocOpenMobile ? 'block' : 'hidden'
          } lg:block lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4`}
        >
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Sommaire de l&apos;article
            </div>
            <ul className="space-y-1 text-sm">
              {article.sections.map((sec) => (
                <li key={sec.heading} className="text-slate-700 dark:text-slate-300">
                  · {sec.heading}
                </li>
              ))}
              <li className="text-slate-700 dark:text-slate-300">· Voir aussi</li>
            </ul>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              8 articles reliés
            </div>
            <nav aria-label="Articles Wikipédia" className="space-y-1">
              {DEFAULT_ARTICLES.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => navigateTo(a.id)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    a.id === article.id
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-bold'
                      : 'text-blue-700 dark:text-blue-400 hover:underline'
                  }`}
                >
                  {a.title}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Corps centré Vector 2022 */}
        <article className="lg:col-span-9 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                {article.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">{article.subtitle}</p>
            </div>

            <div className="flex items-center gap-2">
              {isModified && (
                <button
                  type="button"
                  onClick={resetEdit}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Réinitialiser</span>
                </button>
              )}
              <button
                type="button"
                onClick={openEditor}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                <span>Modifier</span>
              </button>
            </div>
          </div>

          {/* Grille contenu + Infobox structurée */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 space-y-5">
              {editing ? (
                <div className="rounded-2xl border border-blue-300 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <label htmlFor="wiki-edit-area" className="text-xs font-bold text-blue-900 dark:text-blue-200">
                      Édition locale de « {article.title} » (sauvegardée dans votre navigateur)
                    </label>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      aria-label="Fermer l'éditeur"
                      className="p-1 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    id="wiki-edit-area"
                    rows={5}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-sm text-slate-950 dark:text-white"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Publier la modification</span>
                    </button>
                  </div>
                </div>
              ) : (
                <section className="space-y-2">
                  <h2 className="font-serif text-lg font-bold text-slate-950 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-1">
                    {article.sections[0].heading}
                    {isModified && (
                      <span className="ml-2 font-sans text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        (modifié localement)
                      </span>
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                    {leadParagraph}
                  </p>
                </section>
              )}

              {article.sections.slice(1).map((sec) => (
                <section key={sec.heading} className="space-y-2">
                  <h2 className="font-serif text-lg font-bold text-slate-950 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-1">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">{sec.text}</p>
                </section>
              ))}

              {/* Liens internes bleus cliquables */}
              <section className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <h2 className="font-serif text-base font-bold text-slate-950 dark:text-white flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  <span>Voir aussi (liens internes)</span>
                </h2>
                <div className="flex flex-wrap gap-3">
                  {article.relatedIds.map((rid) => {
                    const target = DEFAULT_ARTICLES.find((a) => a.id === rid);
                    if (!target) return null;
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={() => navigateTo(rid)}
                        className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        {target.title}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Infobox structurée */}
            <aside className="md:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-3 self-start">
              <div className="text-center font-serif font-bold text-base text-slate-950 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">
                {article.title}
              </div>
              <dl className="divide-y divide-slate-200 dark:divide-slate-700 text-xs sm:text-sm">
                {article.infobox.map((row) => (
                  <div key={row.label} className="py-2 flex justify-between gap-2">
                    <dt className="font-semibold text-slate-600 dark:text-slate-400">{row.label}</dt>
                    <dd className="text-right font-medium text-slate-950 dark:text-white">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </article>
      </div>
    </div>
  );
};
