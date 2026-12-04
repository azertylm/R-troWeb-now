import React, { useEffect, useMemo, useState } from 'react';
import { Gavel, Heart, ShieldCheck, ShoppingBag, Wallet } from 'lucide-react';

interface CollectorItem {
  id: string;
  name: string;
  saleType: 'achat' | 'enchere';
  priceEur: number;
  price2000: string;
  evolutionNote: string;
  condition: string;
  gradient: string;
}

const INITIAL_ITEMS: CollectorItem[] = [
  {
    id: 'eb-nokia',
    name: 'Nokia 3310 (Original bleu nuit + chargeur)',
    saleType: 'achat',
    priceEur: 65,
    price2000: '990 F en 2000 (~150 €)',
    evolutionNote: '990 F neuf → 65 € reconditionné vintage',
    condition: 'Testé · Batterie neuve',
    gradient: 'from-blue-700 to-slate-900',
  },
  {
    id: 'eb-gbc',
    name: 'Game Boy Color + Pokémon Version Bleue (boîte)',
    saleType: 'enchere',
    priceEur: 185,
    price2000: '450 F en 2000',
    evolutionNote: '450 F en 2000 → 185 € collector aujourd’hui',
    condition: 'Complet avec notice',
    gradient: 'from-indigo-600 to-purple-800',
  },
  {
    id: 'eb-tama',
    name: 'Tamagotchi Original Bandai 1997 (sous blister)',
    saleType: 'achat',
    priceEur: 110,
    price2000: '99 F en 1998',
    evolutionNote: '99 F en 1998 → 110 € scellé aujourd’hui',
    condition: 'Neuf scellé d’époque',
    gradient: 'from-pink-600 to-rose-700',
  },
  {
    id: 'eb-dracaufeu',
    name: 'Carte Dracaufeu Set de Base 1ère Édition (Gradée)',
    saleType: 'enchere',
    priceEur: 640,
    price2000: '25 F le booster en 1999',
    evolutionNote: '25 F en 1999 → 640 €+ selon l’état',
    condition: 'Authentifiée · Garantie eBay',
    gradient: 'from-orange-500 to-red-700',
  },
  {
    id: 'eb-ps1',
    name: 'PlayStation 1 complète + 2 manettes + carte mémoire',
    saleType: 'achat',
    priceEur: 145,
    price2000: '790 F en 2000',
    evolutionNote: '790 F en 2000 → 145 € en boîte complète',
    condition: 'Très bon état · Câbles inclus',
    gradient: 'from-slate-600 to-slate-900',
  },
  {
    id: 'eb-walkman',
    name: 'Sony Walkman Cassette métal (Révisé courroie neuve)',
    saleType: 'enchere',
    priceEur: 120,
    price2000: '350 F en 1999',
    evolutionNote: '350 F en 1999 → 120 € révisé aujourd’hui',
    condition: 'Fonctionnel · Casque inclus',
    gradient: 'from-amber-600 to-stone-800',
  },
];

const EBAY_STORAGE_KEY = 'retroweb_ebay_state_v1';

interface SavedEbayState {
  wallet: number;
  watchlist: string[];
  owned: string[];
  bids: Record<string, number>;
}

export const EbayModule: React.FC = () => {
  const [filter, setFilter] = useState<'tous' | 'achat' | 'enchere' | 'suivi'>('tous');
  const [notice, setNotice] = useState<string | null>(null);

  const [state, setState] = useState<SavedEbayState>(() => {
    try {
      const saved = localStorage.getItem(EBAY_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as SavedEbayState;
    } catch {
      // Ignore
    }
    return { wallet: 1000, watchlist: ['eb-gbc'], owned: [], bids: {} };
  });

  useEffect(() => {
    try {
      localStorage.setItem(EBAY_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore
    }
  }, [state]);

  const getCurrentPrice = (item: CollectorItem) => state.bids[item.id] ?? item.priceEur;

  const toggleWatch = (id: string) => {
    setState((prev) => ({
      ...prev,
      watchlist: prev.watchlist.includes(id)
        ? prev.watchlist.filter((x) => x !== id)
        : [...prev.watchlist, id],
    }));
  };

  const handleAction = (item: CollectorItem) => {
    const price = getCurrentPrice(item);
    if (item.saleType === 'achat') {
      if (state.owned.includes(item.id)) {
        setNotice(`Vous possédez déjà « ${item.name} » dans vos achats simulés.`);
        return;
      }
      if (state.wallet < price) {
        setNotice('Solde virtuel insuffisant (cliquez sur Réinitialiser le budget pour recharger 1 000 €).');
        return;
      }
      setState((prev) => ({
        ...prev,
        wallet: prev.wallet - price,
        owned: [...prev.owned, item.id],
      }));
      setNotice(`Achat immédiat validé : ${item.name} pour ${price} € (Garantie client eBay).`);
    } else {
      const nextBid = price + 10;
      if (state.wallet < nextBid) {
        setNotice('Solde virtuel insuffisant pour surenchérir.');
        return;
      }
      setState((prev) => ({
        ...prev,
        bids: { ...prev.bids, [item.id]: nextBid },
      }));
      setNotice(`Enchère enregistrée : vous êtes meilleur enchérisseur à ${nextBid} € sur ${item.name} !`);
    }
  };

  const visibleItems = useMemo(() => {
    return INITIAL_ITEMS.filter((it) => {
      if (filter === 'tous') return true;
      if (filter === 'suivi') return state.watchlist.includes(it.id);
      return it.saleType === filter;
    });
  }, [filter, state.watchlist]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* En-tête eBay France moderne */}
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-display font-black text-2xl sm:text-3xl tracking-tight">
            <span className="text-[#E53238]">e</span>
            <span className="text-[#0064D2]">b</span>
            <span className="text-[#F5AF02]">a</span>
            <span className="text-[#86B817]">y</span>
            <span className="text-xs font-semibold text-slate-500 ml-2">France · Euros (€)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            La cote collector des objets cultes de 1999-2000 aujourd&apos;hui · Garantie client eBay
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-mono-num font-bold text-slate-950 dark:text-white">
            <Wallet className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>{state.wallet.toLocaleString('fr-FR')} €</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setState({ wallet: 1000, watchlist: ['eb-gbc'], owned: [], bids: {} });
              setNotice('Porte-monnaie virtuel réinitialisé à 1 000 €.');
            }}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Recharger 1 000 €
          </button>
        </div>
      </header>

      {/* Filtres */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {([
            { id: 'tous', label: 'Tous les objets (6)' },
            { id: 'achat', label: 'Achat immédiat' },
            { id: 'enchere', label: 'Enchères' },
            { id: 'suivi', label: `Suivis (${state.watchlist.length})` },
          ] as const).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-[#0064D2] text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-slate-600 dark:text-slate-400 font-mono-num">
          {state.owned.length} achat(s) simulé(s)
        </span>
      </div>

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-4 py-3 text-sm font-medium text-blue-950 dark:text-blue-100"
        >
          {notice}
        </div>
      )}

      {/* Grille d'objets collector */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleItems.map((item) => {
          const currentPrice = getCurrentPrice(item);
          const isWatched = state.watchlist.includes(item.id);
          const isOwned = state.owned.includes(item.id);
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className={`h-24 bg-gradient-to-br ${item.gradient} p-4 flex items-start justify-between text-white`}>
                  <span className="text-xs font-bold">
                    {item.saleType === 'achat' ? 'Achat immédiat' : 'Enchère en cours'}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleWatch(item.id)}
                    aria-label={isWatched ? `Retirer ${item.name} du suivi` : `Suivre ${item.name}`}
                    className="w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${isWatched ? 'text-rose-400 fill-rose-400' : 'text-white'}`} />
                  </button>
                </div>

                <div className="p-4 space-y-2.5">
                  <h2 className="font-bold text-base text-slate-950 dark:text-white leading-snug">{item.name}</h2>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-num text-2xl font-black text-slate-950 dark:text-white">
                      {currentPrice} €
                    </span>
                    <span className="text-xs text-slate-500">{item.condition}</span>
                  </div>
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 px-3 py-2 text-xs font-semibold text-amber-950 dark:text-amber-200">
                    Cote : {item.evolutionNote}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Garantie client eBay incluse</span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => handleAction(item)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    isOwned
                      ? 'bg-emerald-700 text-white'
                      : item.saleType === 'achat'
                      ? 'bg-[#0064D2] hover:bg-blue-700 text-white'
                      : 'bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:opacity-90'
                  }`}
                >
                  {item.saleType === 'achat' ? (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>{isOwned ? 'Acheté (simulé)' : `Achat immédiat · ${currentPrice} €`}</span>
                    </>
                  ) : (
                    <>
                      <Gavel className="w-4 h-4" />
                      <span>Enchérir (+10 € → {currentPrice + 10} €)</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Note d'évolution concurrence France */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <strong className="text-slate-950 dark:text-white">eBay en France aujourd&apos;hui :</strong> face à la montée
        en puissance de <strong>Leboncoin</strong> (petites annonces locales), <strong>Vinted</strong> (mode seconde
        main) et <strong>Amazon</strong> (neuf livré en 24h), eBay s&apos;est recentré avec succès sur les{' '}
        <strong>objets de collection, le rétro-gaming, les pièces auto et le reconditionné certifié</strong>, avec plus
        de 80 % de ventes désormais en Achat immédiat.
      </section>
    </div>
  );
};
