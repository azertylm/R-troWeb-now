import React, { useMemo, useState } from 'react';
import { Building2, CloudRain, Landmark, QrCode, Search, Star, Train } from 'lucide-react';

type ServiceId = 'sncf' | 'meteo' | 'annuaire' | 'admin';

const SNCF_ROUTES = [
  { id: 'r1', route: 'Paris – Montpellier', train: 'TGV INOUI 6207', dep: '09h07', arr: '12h31', duration: '3h24', price: '49 €' },
  { id: 'r2', route: 'Paris – Lille', train: 'TGV INOUI 7031', dep: '10h16', arr: '11h20', duration: '1h04', price: '29 €' },
  { id: 'r3', route: 'Lyon – Marseille', train: 'OUIGO 7843', dep: '11h12', arr: '12h54', duration: '1h42', price: '19 €' },
];

const LOCAL_PROS = [
  { name: 'Boulangerie Artisanale du Coin', category: 'Boulangerie', rating: '4,8 / 5', hours: 'Ouvert · 06h30 – 20h00' },
  { name: 'Pharmacie Centrale', category: 'Santé', rating: '4,7 / 5', hours: 'Ouvert · 08h30 – 19h30' },
  { name: 'Atelier Vélo & Mobilité', category: 'Réparation', rating: '4,9 / 5', hours: 'Ouvert · 09h00 – 18h30' },
  { name: 'Cabinet Dentaire République', category: 'Santé', rating: '4,6 / 5', hours: 'Sur RDV · 09h00 – 19h00' },
];

const PUBLIC_PROCEDURES = [
  { title: 'Demande ou renouvellement de passeport / CNI', portal: 'ANTS · FranceConnect', delay: 'Pré-demande en 5 min' },
  { title: 'Déclaration de revenus et avis d’imposition', portal: 'impots.gouv.fr', delay: 'Instantané en ligne' },
  { title: 'Carte grise & changement d’adresse en 1 clic', portal: 'Service-Public.fr', delay: '100 % dématérialisé' },
];

export const MinitelHubModule: React.FC = () => {
  const [service, setService] = useState<ServiceId>('sncf');
  const [routeId, setRouteId] = useState(SNCF_ROUTES[0].id);
  const [bookedQr, setBookedQr] = useState(false);
  const [proQuery, setProQuery] = useState('');

  const selectedRoute = SNCF_ROUTES.find((r) => r.id === routeId) || SNCF_ROUTES[0];
  const filteredPros = useMemo(() => {
    const q = proQuery.trim().toLowerCase();
    if (!q) return LOCAL_PROS;
    return LOCAL_PROS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [proQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* Bandeau historique Minitel */}
      <section className="rounded-3xl bg-stone-900 text-white p-5 sm:p-6 space-y-2">
        <div className="font-mono-num text-xs font-bold text-emerald-400">
          3615 MINITEL · 1982 – 30 JUIN 2012
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
          L&apos;Héritage du 3615 dans nos poches
        </h1>
        <p className="text-sm text-stone-300 max-w-2xl">
          Le Minitel s&apos;est éteint le <strong>30 juin 2012</strong> — Voici les 4 services modernes qui ont remplacé
          les codes 3615 sur nos smartphones.
        </p>
      </section>

      {/* 4 cartes sélectrices tactiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {([
          { id: 'sncf', legacy: '3615 SNCF', modern: 'SNCF Connect', icon: Train, color: 'text-cyan-600 dark:text-cyan-400' },
          { id: 'meteo', legacy: '3615 METEO', modern: 'Météo-France', icon: CloudRain, color: 'text-blue-600 dark:text-blue-400' },
          { id: 'annuaire', legacy: '3615 ANNUAIRE', modern: 'PagesJaunes', icon: Building2, color: 'text-amber-600 dark:text-amber-400' },
          { id: 'admin', legacy: '3615 ADMIN', modern: 'Service-Public.fr', icon: Landmark, color: 'text-indigo-600 dark:text-indigo-400' },
        ] as const).map((card) => {
          const Icon = card.icon;
          const active = service === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                setService(card.id);
                setBookedQr(false);
              }}
              className={`rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-stone-950 dark:border-white bg-white dark:bg-slate-900 shadow-xs'
                  : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <Icon className={`w-5 h-5 mb-2 ${card.color}`} />
              <div className="font-mono-num text-[11px] font-bold text-slate-500">{card.legacy}</div>
              <div className="font-display font-extrabold text-sm sm:text-base text-slate-950 dark:text-white mt-0.5">
                → {card.modern}
              </div>
            </button>
          );
        })}
      </div>

      {/* SERVICE 1 : 3615 SNCF -> SNCF CONNECT */}
      {service === 'sncf' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
              SNCF Connect — Billets dématérialisés en Euros
            </h2>
            <span className="font-mono-num text-xs text-slate-500">Fini les 2,23 F/min du 3615 SNCF</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SNCF_ROUTES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRouteId(r.id);
                  setBookedQr(false);
                }}
                className={`rounded-2xl border p-4 text-left cursor-pointer ${
                  routeId === r.id
                    ? 'border-cyan-600 bg-cyan-50/70 dark:bg-cyan-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40'
                }`}
              >
                <div className="font-bold text-slate-950 dark:text-white">{r.route}</div>
                <div className="font-mono-num text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {r.dep} → {r.arr} ({r.duration})
                </div>
                <div className="font-mono-num text-lg font-black text-cyan-700 dark:text-cyan-400 mt-1.5">
                  {r.price}
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-950 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono-num text-cyan-400">{selectedRoute.train}</div>
              <div className="text-lg font-extrabold">{selectedRoute.route}</div>
              <div className="text-sm text-slate-300 font-mono-num">
                Départ {selectedRoute.dep} · Arrivée {selectedRoute.arr} · Tarif {selectedRoute.price}
              </div>
            </div>

            {bookedQr ? (
              <div className="flex items-center gap-3 rounded-2xl bg-white text-slate-950 px-4 py-3">
                <QrCode className="w-10 h-10 shrink-0" />
                <div className="text-xs">
                  <div className="font-extrabold">E-Billet QR prêt</div>
                  <div className="font-mono-num text-slate-600">Dossier #RW2026</div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setBookedQr(true)}
                className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm cursor-pointer shrink-0"
              >
                Générer le billet QR
              </button>
            )}
          </div>
        </section>
      )}

      {/* SERVICE 2 : 3615 METEO -> MÉTÉO-FRANCE */}
      {service === 'meteo' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
                Météo-France — Prévisions géolocalisées
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Vigilance météo nationale · Courbe horaire des températures
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              Vigilance Verte · Aucune alerte
            </span>
          </div>

          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3">
            <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
              Courbe de températures du jour (08h → 20h)
            </div>
            <svg viewBox="0 0 420 110" className="w-full h-28" role="img" aria-label="Courbe des températures de 7 à 15 degrés">
              <polyline
                fill="none"
                stroke="#0284c7"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="20,82 100,60 180,35 260,26 340,48 400,68"
              />
              {[
                { x: 20, y: 82, t: '7°', h: '08h' },
                { x: 100, y: 60, t: '10°', h: '10h' },
                { x: 180, y: 35, t: '14°', h: '13h' },
                { x: 260, y: 26, t: '15°', h: '15h' },
                { x: 340, y: 48, t: '12°', h: '18h' },
                { x: 400, y: 68, t: '9°', h: '20h' },
              ].map((pt) => (
                <g key={pt.h}>
                  <circle cx={pt.x} cy={pt.y} r="5" fill="#0284c7" />
                  <text x={pt.x} y={pt.y - 10} textAnchor="middle" fill="currentColor" fontSize="11" fontWeight="700">
                    {pt.t}
                  </text>
                  <text x={pt.x} y="105" textAnchor="middle" fill="#64748b" fontSize="10">
                    {pt.h}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </section>
      )}

      {/* SERVICE 3 : 3615 ANNUAIRE -> PAGESJAUNES */}
      {service === 'annuaire' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
            PagesJaunes — Services locaux, notes &amp; horaires
          </h2>
          <div className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5">
            <Search className="w-4 h-4 text-amber-600 shrink-0" />
            <label htmlFor="pj-search" className="sr-only">
              Rechercher un professionnel sur PagesJaunes
            </label>
            <input
              id="pj-search"
              type="text"
              value={proQuery}
              onChange={(e) => setProQuery(e.target.value)}
              placeholder="Rechercher un commerce ou professionnel (ex. Santé, Boulangerie)..."
              className="w-full bg-transparent text-sm text-slate-950 dark:text-white focus:outline-none"
            />
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredPros.map((pro) => (
              <div key={pro.name} className="py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-slate-950 dark:text-white">{pro.name}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {pro.category} · {pro.hours}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 font-mono-num text-xs font-bold text-amber-700 dark:text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{pro.rating}</span>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SERVICE 4 : 3615 ADMIN -> SERVICE-PUBLIC.FR */}
      {service === 'admin' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-950 dark:text-white">
            Service-Public.fr — Démarches 100 % dématérialisées
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PUBLIC_PROCEDURES.map((proc) => (
              <div
                key={proc.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2"
              >
                <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400">{proc.portal}</div>
                <div className="font-bold text-sm text-slate-950 dark:text-white">{proc.title}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">{proc.delay}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
