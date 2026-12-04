import React, { useEffect, useMemo, useState } from 'react';
import { GraduationCap, MapPin, MessageSquarePlus, Search, Users } from 'lucide-react';

interface SchoolPromo {
  id: string;
  school: string;
  city: string;
  year: string;
  membersCount: number;
  classLabel: string;
  teacherNote: string;
}

interface MemoryPost {
  id: string;
  author: string;
  promo: string;
  text: string;
  date: string;
}

const SCHOOLS: SchoolPromo[] = [
  {
    id: 'sc-1',
    school: 'Lycée Victor-Hugo',
    city: 'Paris',
    year: '2004',
    membersCount: 42,
    classLabel: 'Terminale S2 — Promo 2004',
    teacherNote: 'Voyage scolaire à Londres et remise des résultats du bac en juillet.',
  },
  {
    id: 'sc-2',
    school: 'Collège Jean-Moulin',
    city: 'Lyon',
    year: '2001',
    membersCount: 31,
    classLabel: '3e B — Année 2000-2001',
    teacherNote: 'Photo de classe sur les marches de la cour + tournoi interclasses.',
  },
  {
    id: 'sc-3',
    school: 'Lycée Montaigne',
    city: 'Bordeaux',
    year: '2006',
    membersCount: 54,
    classLabel: 'Première ES1 — Promo 2006',
    teacherNote: 'Club radio du lycée et concert de fin d’année.',
  },
  {
    id: 'sc-4',
    school: 'École Jules-Ferry',
    city: 'Nantes',
    year: '1999',
    membersCount: 24,
    classLabel: 'CM2 — Classe de neige 1999',
    teacherNote: 'Séjour en Savoie et correspondance avec l’école jumelée.',
  },
];

const MEMORIES_KEY = 'retroweb_copains_memories_v1';

const INITIAL_MEMORIES: MemoryPost[] = [
  {
    id: 'mem-1',
    author: 'Julien R.',
    promo: 'Lycée Victor-Hugo · Paris (2004)',
    text: 'Incroyable de revoir la photo de classe de Terminale S2 ! Si quelqu’un a encore les photos du voyage à Londres, faites signe.',
    date: 'Il y a 2 jours',
  },
  {
    id: 'mem-2',
    author: 'Sophie M.',
    promo: 'Collège Jean-Moulin · Lyon (2001)',
    text: 'Coucou à toute la 3e B ! J’avais créé mon profil en 2005 et il existe toujours.',
    date: 'La semaine dernière',
  },
];

export const CopainsDavantModule: React.FC = () => {
  const [tab, setTab] = useState<'annuaire' | 'evolution'>('annuaire');
  const [cityFilter, setCityFilter] = useState('Toutes');
  const [yearFilter, setYearFilter] = useState('Toutes');
  const [query, setQuery] = useState('');
  const [selectedSchool, setSelectedSchool] = useState<SchoolPromo>(SCHOOLS[0]);

  const [memories, setMemories] = useState<MemoryPost[]>(() => {
    try {
      const saved = localStorage.getItem(MEMORIES_KEY);
      return saved ? (JSON.parse(saved) as MemoryPost[]) : INITIAL_MEMORIES;
    } catch {
      return INITIAL_MEMORIES;
    }
  });
  const [authorInput, setAuthorInput] = useState('');
  const [memoryInput, setMemoryInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(MEMORIES_KEY, JSON.stringify(memories));
    } catch {
      // Ignore
    }
  }, [memories]);

  const filteredSchools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCHOOLS.filter((s) => {
      if (cityFilter !== 'Toutes' && s.city !== cityFilter) return false;
      if (yearFilter !== 'Toutes' && s.year !== yearFilter) return false;
      if (!q) return true;
      return s.school.toLowerCase().includes(q) || s.city.toLowerCase().includes(q);
    });
  }, [cityFilter, yearFilter, query]);

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memoryInput.trim()) return;
    const item: MemoryPost = {
      id: `mem-${Date.now()}`,
      author: authorInput.trim() || 'Ancien camarade',
      promo: `${selectedSchool.school} · ${selectedSchool.city} (${selectedSchool.year})`,
      text: memoryInput.trim(),
      date: 'À l’instant',
    };
    setMemories((prev) => [item, ...prev]);
    setAuthorInput('');
    setMemoryInput('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* En-tête sobre Copains d'avant (Figaro / CCM Benchmark) */}
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-sky-700 text-white flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </span>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
              Copains d&apos;avant
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Annuaire scolaire actif (groupe Figaro / CCM Benchmark)
            </p>
          </div>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start">
          <button
            type="button"
            onClick={() => setTab('annuaire')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              tab === 'annuaire'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            Établissements &amp; Souvenirs
          </button>
          <button
            type="button"
            onClick={() => setTab('evolution')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              tab === 'evolution'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-xs'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            Ce qui a changé
          </button>
        </div>
      </header>

      {tab === 'evolution' ? (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
            Annuaire scolaire (2001) vs Réseaux actuels
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-bold text-sky-700 dark:text-sky-400">Copains d&apos;avant</div>
              <div className="font-bold text-slate-950 dark:text-white">Mémoire des photos de classe</div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Toujours consulté pour les retrouvailles par école, collège ou lycée et l&apos;archivage des promotions.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-bold text-blue-700 dark:text-blue-400">Facebook &amp; Instagram</div>
              <div className="font-bold text-slate-950 dark:text-white">Vie personnelle &amp; groupes privés</div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Ont repris les nouvelles du quotidien, les albums photos et l&apos;organisation des soirées d&apos;anciens élèves.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2 border border-slate-200 dark:border-slate-800">
              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400">LinkedIn</div>
              <div className="font-bold text-slate-950 dark:text-white">Parcours pro &amp; réseaux d&apos;alumni</div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Devenu la référence pour suivre la carrière des anciens camarades d&apos;université ou de grande école.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Colonne recherche d'établissements */}
          <section className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
              <div className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2">
                <Search className="w-4 h-4 text-slate-500 shrink-0" />
                <label htmlFor="copains-search" className="sr-only">
                  Rechercher un établissement scolaire
                </label>
                <input
                  id="copains-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Nom d’école, collège, lycée..."
                  className="w-full bg-transparent text-sm text-slate-950 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  aria-label="Filtrer par ville"
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                >
                  <option value="Toutes">Toutes les villes</option>
                  <option value="Paris">Paris</option>
                  <option value="Lyon">Lyon</option>
                  <option value="Bordeaux">Bordeaux</option>
                  <option value="Nantes">Nantes</option>
                </select>
                <select
                  aria-label="Filtrer par année"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
                >
                  <option value="Toutes">Toutes les années</option>
                  <option value="1999">1999</option>
                  <option value="2001">2001</option>
                  <option value="2004">2004</option>
                  <option value="2006">2006</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              {filteredSchools.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm text-slate-600 dark:text-slate-400">
                  Aucun établissement ne correspond à ces filtres.
                </div>
              ) : (
                filteredSchools.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSelectedSchool(sc)}
                    className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                      selectedSchool.id === sc.id
                        ? 'border-sky-600 bg-sky-50/70 dark:bg-sky-950/40'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-950 dark:text-white flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                        <span>{sc.school}</span>
                      </span>
                      <span className="font-mono-num text-xs font-bold text-sky-800 dark:text-sky-300">
                        Promo {sc.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{sc.city}</span>
                      <span>·</span>
                      <span>{sc.membersCount} anciens inscrits</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-2">{sc.classLabel}</p>
                  </button>
                ))
              )}
            </div>
          </section>

          {/* Colonne Mur de souvenirs */}
          <section className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Fiche promotion · {selectedSchool.city} ({selectedSchool.year})
              </div>
              <h2 className="text-lg font-extrabold text-slate-950 dark:text-white mt-0.5">
                {selectedSchool.school} — {selectedSchool.classLabel}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">{selectedSchool.teacherNote}</p>
            </div>

            <form onSubmit={handleAddMemory} className="space-y-2.5">
              <label htmlFor="memory-author" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Ajouter un souvenir sur le mur
              </label>
              <input
                id="memory-author"
                type="text"
                value={authorInput}
                onChange={(e) => setAuthorInput(e.target.value)}
                placeholder="Votre prénom (ex. Camille)"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
              />
              <textarea
                rows={2}
                required
                value={memoryInput}
                onChange={(e) => setMemoryInput(e.target.value)}
                placeholder="Partagez un souvenir de classe, une anecdote..."
                aria-label="Votre souvenir de classe"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-950 dark:text-white"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Publier ce souvenir</span>
              </button>
            </form>

            <ul className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              {memories.map((m) => (
                <li key={m.id} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-950 dark:text-white">{m.author}</span>
                    <span className="text-slate-500">{m.date}</span>
                  </div>
                  <div className="text-[11px] font-medium text-sky-700 dark:text-sky-400">{m.promo}</div>
                  <p className="text-sm text-slate-800 dark:text-slate-200">{m.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
};
