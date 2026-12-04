import React, { useState } from 'react';
import { Disc3, Mail, Newspaper, Radio } from 'lucide-react';

const AOL_STAGES = [
  {
    id: 'cd',
    year: '1996–2003',
    title: 'L’ère du CD « 50 heures offertes »',
    metric: '500 M+ de CD distribués',
    detail:
      'AOL inonde les boîtes aux lettres, magazines et supermarchés de CD d’installation gratuits pour démocratiser l’accès Internet en 56k et son fameux « Vous avez un e-mail ! ».',
  },
  {
    id: 'neuf',
    year: '2006',
    title: 'Vente d’AOL France à Neuf Cegetel (SFR)',
    metric: '288 M€',
    detail:
      'AOL cède ses abonnés ADSL français à Neuf Cegetel (absorbé ensuite par SFR) pour se recentrer sur son portail média et sa messagerie.',
  },
  {
    id: 'verizon',
    year: '2015–2021',
    title: 'Verizon puis Apollo Global Management',
    metric: 'Fusion Yahoo + AOL',
    detail:
      'Racheté par Verizon en 2015, regroupé avec Yahoo! sous Oath/Verizon Media, puis cédé au fonds Apollo Global Management en 2021.',
  },
  {
    id: 'end-dialup',
    year: '2025 → 2026',
    title: 'Arrêt définitif du bas débit (dial-up) & 5G illimitée',
    metric: 'Fin d’une époque',
    detail:
      'AOL met fin à son service historique d’accès par ligne téléphonique en 2025, laissant place à la Fibre et la 5G illimitée. Le portail aol.com et AOL Mail restent actifs.',
  },
];

const AOL_NEWS = [
  {
    title: 'AOL.com en 2026 : un portail épuré centré sur l’essentiel',
    excerpt: 'Fini le logiciel propriétaire fermé : AOL fonctionne aujourd’hui comme un site d’actualités léger et un webmail moderne.',
    tag: 'Média',
  },
  {
    title: 'Pourquoi les adresses @aol.com restent prisées des pionniers du web',
    excerpt: 'Plus de trente ans après leur création, les adresses AOL Mail continuent de recevoir vos messages sur mobile et navigateur.',
    tag: 'Webmail',
  },
];

const AOL_MAIL_PREVIEW = [
  { from: 'AOL Mail', subject: 'Bienvenue sur la nouvelle interface minimaliste AOL', time: '09:12' },
  { from: 'Souvenirs 90s', subject: '« Vous avez un e-mail ! » — L’histoire de la voix mythique', time: 'Hier' },
  { from: 'Actualités Tech', subject: 'De 50 heures de forfait mensuel à la 5G illimitée', time: '1 déc.' },
];

export const AolModule: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>(AOL_STAGES[0].id);
  const [selectedMailIdx, setSelectedMailIdx] = useState<number>(0);

  const activeStage = AOL_STAGES.find((s) => s.id === activeStageId) || AOL_STAGES[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* En-tête minimaliste géométrique AOL.com */}
      <header className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display font-black text-3xl sm:text-4xl tracking-tight text-slate-950 dark:text-white">
            Aol<span className="text-[#00B0F0]">.</span>
          </span>
          <span className="h-6 w-px bg-slate-300 dark:bg-slate-700" />
          <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Portail épuré &amp; Fin de l&apos;ère du CD 50h
          </span>
        </div>
        <div className="text-xs font-mono-num text-slate-700 dark:text-slate-300">
          Dial-up arrêté en 2025 · Portail &amp; Mail actifs
        </div>
      </header>

      {/* Infographie interactive : Du CD 50h offertes à la 5G illimitée */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Disc3 className="w-5 h-5 text-[#00B0F0]" />
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 dark:text-white">
            Du CD 50h offertes à la 5G illimitée
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {AOL_STAGES.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`text-left rounded-2xl border p-3.5 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#00B0F0] bg-sky-50 dark:bg-sky-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-400'
                }`}
              >
                <div className="font-mono-num text-xs font-bold text-[#0082b3] dark:text-[#00B0F0]">
                  {stage.year}
                </div>
                <div className="font-bold text-sm text-slate-950 dark:text-white mt-1 leading-snug">
                  {stage.title}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{stage.metric}</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-slate-950 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-mono-num font-bold text-[#00B0F0]">
              {activeStage.year} · {activeStage.metric}
            </div>
            <h3 className="text-lg font-extrabold">{activeStage.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">{activeStage.detail}</p>
          </div>
          <Radio className="w-10 h-10 text-[#00B0F0] shrink-0 hidden sm:block" />
        </div>
      </section>

      {/* Portail Actu + Aperçu Webmail épuré */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 font-extrabold text-slate-950 dark:text-white">
            <Newspaper className="w-5 h-5 text-[#00B0F0]" />
            <h2>Actualités AOL.com</h2>
          </div>
          <div className="space-y-3">
            {AOL_NEWS.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-1.5"
              >
                <div className="text-xs font-bold text-[#0082b3] dark:text-[#00B0F0]">{item.tag}</div>
                <h3 className="font-bold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="text-sm text-slate-700 dark:text-slate-300">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-extrabold text-slate-950 dark:text-white">
              <Mail className="w-5 h-5 text-[#00B0F0]" />
              <h2>Aperçu AOL Mail</h2>
            </div>
            <span className="text-xs text-slate-500 font-mono-num">prenom@aol.com</span>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {AOL_MAIL_PREVIEW.map((m, idx) => (
              <button
                key={m.subject}
                type="button"
                onClick={() => setSelectedMailIdx(idx)}
                className={`w-full text-left py-3 px-2 rounded-xl transition-colors cursor-pointer ${
                  selectedMailIdx === idx
                    ? 'bg-sky-50 dark:bg-sky-950/40'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-900 dark:text-white">{m.from}</span>
                  <span>{m.time}</span>
                </div>
                <div className="text-sm text-slate-800 dark:text-slate-200 mt-0.5">{m.subject}</div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
