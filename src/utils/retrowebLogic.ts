import type { SearchEntry, SiteDefinition } from '../data/sites';

export interface TransferComparison {
  sizeMB: number;
  dialupSeconds: number;
  fiberSeconds: number;
  dialupFormatted: string;
  fiberFormatted: string;
  forfait50hPercent: number;
  speedupFactor: number;
}

/**
 * Extracts a clean 11-character YouTube video ID from a URL or raw ID.
 */
export function parseYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Direct 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const normalized = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const candidate = url.pathname.split('/').filter(Boolean)[0];
      return candidate && /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
        return vParam;
      }

      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live')) {
        const candidate = parts[1];
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Formats seconds into human-readable French duration.
 */
export function formatDurationFr(totalSeconds: number): string {
  if (totalSeconds < 1) {
    return `${Math.max(0.02, totalSeconds).toFixed(2).replace('.', ',')} s`;
  }
  if (totalSeconds < 60) {
    return `${Math.round(totalSeconds)} s`;
  }
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  if (minutes < 60) {
    return seconds > 0 ? `${minutes} min ${seconds} s` : `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remMin = minutes % 60;
  if (hours < 24) {
    return remMin > 0 ? `${hours} h ${remMin} min` : `${hours} h`;
  }
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return remHours > 0 ? `${days} j ${remHours} h` : `${days} jours`;
}

/**
 * Computes exact download comparison between a 56 kbit/s dial-up modem (1999)
 * and a 2 Gbit/s fiber connection (today).
 */
export function calculateTransferComparison(sizeMB: number): TransferComparison {
  const safeMB = Math.max(0.1, sizeMB);
  const totalBits = safeMB * 8 * 1024 * 1024;
  const dialupBps = 56_000;
  const fiberBps = 2_000_000_000;

  const dialupSeconds = totalBits / dialupBps;
  const fiberSeconds = totalBits / fiberBps;
  const forfait50hSeconds = 50 * 3600;
  const forfait50hPercent = Math.round((dialupSeconds / forfait50hSeconds) * 1000) / 10;

  return {
    sizeMB: safeMB,
    dialupSeconds,
    fiberSeconds,
    dialupFormatted: formatDurationFr(dialupSeconds),
    fiberFormatted: formatDurationFr(fiberSeconds),
    forfait50hPercent,
    speedupFactor: Math.round(fiberBps / dialupBps),
  };
}

/**
 * Normalizes French text for accent-insensitive search.
 */
export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Deterministic ranked search over the internal knowledge base.
 */
export function searchKnowledgeBase(query: string, items: SearchEntry[]): SearchEntry[] {
  const q = normalizeText(query);
  if (!q) return items;

  const tokens = q.split(/\s+/).filter(Boolean);

  return items
    .map((item) => {
      const titleNorm = normalizeText(item.title);
      const snippetNorm = normalizeText(item.snippet);
      const keywordsNorm = item.keywords.map(normalizeText);

      let score = 0;
      for (const token of tokens) {
        if (titleNorm.includes(token)) score += 10;
        if (keywordsNorm.some((kw) => kw === token)) score += 12;
        else if (keywordsNorm.some((kw) => kw.includes(token))) score += 6;
        if (snippetNorm.includes(token)) score += 3;
      }

      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

export type LangCode = 'fr' | 'en' | 'es' | 'de';

export interface IdiomTranslationSample {
  id: string;
  label: string;
  sourceLang: LangCode;
  targetLang: LangCode;
  sourceText: string;
  babelFish1999: string;
  modernAI: string;
  note: string;
}

export const BABEL_COMPARISON_SAMPLES: IdiomTranslationSample[] = [
  {
    id: 'raining-cats',
    label: 'Il pleut des cordes',
    sourceLang: 'en',
    targetLang: 'fr',
    sourceText: "It's raining cats and dogs outside, don't forget your umbrella.",
    babelFish1999: 'Il pleut des chats et des chiens dehors, ne pas oublier votre parapluie.',
    modernAI: 'Il pleut des cordes dehors, n’oubliez pas votre parapluie.',
    note: 'En 1999, Babel Fish traduisait les idiomes mot à mot sans comprendre le sens figuré.',
  },
  {
    id: 'coup-de-foudre',
    label: 'Coup de foudre',
    sourceLang: 'fr',
    targetLang: 'en',
    sourceText: "J'ai eu un vrai coup de foudre pour cette vieille chanson des années 90.",
    babelFish1999: 'I had a true blow of lightning for this old song of the years 90.',
    modernAI: 'I fell head over heels for this classic 90s song.',
    note: 'Les traducteurs neuronaux actuels adaptent le registre et les expressions culturelles.',
  },
  {
    id: 'tomber-pommes',
    label: 'Tomber dans les pommes',
    sourceLang: 'fr',
    targetLang: 'es',
    sourceText: 'Il faisait tellement chaud dans le métro que j’ai failli tomber dans les pommes.',
    babelFish1999: 'Hacía tan caliente en el metro que casi caí en las manzanas.',
    modernAI: 'Hacía tanto calor en el metro que casi me desmayo.',
    note: '« Caí en las manzanas » était une erreur classique des moteurs statistiques des années 90.',
  },
  {
    id: 'break-a-leg',
    label: 'Bon courage / Merde !',
    sourceLang: 'en',
    targetLang: 'de',
    sourceText: 'Break a leg for your presentation tomorrow morning!',
    babelFish1999: 'Brechen Sie ein Bein für Ihre Präsentation morgen Morgen!',
    modernAI: 'Hals- und Beinbruch für deine Präsentation morgen früh!',
    note: 'Les modèles modernes choisissent l’équivalent idiomatique naturel en allemand.',
  },
];

const MINI_LEXICON: Record<string, Partial<Record<LangCode, string>>> = {
  bonjour: { en: 'Hello', es: 'Hola', de: 'Hallo', fr: 'Bonjour' },
  merci: { en: 'Thank you', es: 'Gracias', de: 'Danke', fr: 'Merci' },
  internet: { en: 'Internet', es: 'Internet', de: 'Internet', fr: 'Internet' },
  bienvenue: { en: 'Welcome', es: 'Bienvenido', de: 'Willkommen', fr: 'Bienvenue' },
  monde: { en: 'world', es: 'mundo', de: 'Welt', fr: 'monde' },
  hello: { fr: 'Bonjour', es: 'Hola', de: 'Hallo', en: 'Hello' },
  world: { fr: 'monde', es: 'mundo', de: 'Welt', en: 'world' },
  thank: { fr: 'merci', es: 'gracias', de: 'danke', en: 'thank' },
  web: { fr: 'web', es: 'web', de: 'Web', en: 'web' },
  moderne: { en: 'modern', es: 'moderno', de: 'modern', fr: 'moderne' },
  rapide: { en: 'fast', es: 'rápido', de: 'schnell', fr: 'rapide' },
  recherche: { en: 'search', es: 'búsqueda', de: 'Suche', fr: 'recherche' },
};

export function translateTextOffline(
  text: string,
  sourceLang: LangCode,
  targetLang: LangCode
): { modern: string; babel1999: string } {
  const cleaned = text.trim();
  if (!cleaned) {
    return { modern: '', babel1999: '' };
  }

  if (sourceLang === targetLang) {
    return { modern: cleaned, babel1999: cleaned };
  }

  const normalizedInput = normalizeText(cleaned);
  const exactSample = BABEL_COMPARISON_SAMPLES.find(
    (s) =>
      s.sourceLang === sourceLang &&
      s.targetLang === targetLang &&
      normalizeText(s.sourceText) === normalizedInput
  );

  if (exactSample) {
    return { modern: exactSample.modernAI, babel1999: exactSample.babelFish1999 };
  }

  // Fallback word-by-word demo translation for arbitrary offline text
  const words = cleaned.split(/(\s+|[.,!?;:])/);
  const translatedTokens = words.map((part) => {
    const key = normalizeText(part);
    const entry = MINI_LEXICON[key];
    if (entry && entry[targetLang]) {
      return entry[targetLang]!;
    }
    return part;
  });

  const joined = translatedTokens.join('');
  const langLabel: Record<LangCode, string> = {
    fr: 'FR',
    en: 'EN',
    es: 'ES',
    de: 'DE',
  };

  return {
    modern: joined === cleaned ? `[Traduction IA ${langLabel[sourceLang]}→${langLabel[targetLang]}] ${cleaned}` : joined,
    babel1999: `[Babel Fish 1999 · littéral] ${joined}`,
  };
}

export interface BilanStats {
  total: number;
  active: number;
  transformed: number;
  closed: number;
  activePct: number;
  transformedPct: number;
  closedPct: number;
}

/**
 * Computes exact distribution stats across the 24 sites for the Bilan modal.
 */
export function computeBilanStats(sites: SiteDefinition[]): BilanStats {
  const total = sites.length;
  const active = sites.filter((s) => s.status === 'active').length;
  const transformed = sites.filter((s) => s.status === 'transformed').length;
  const closed = sites.filter((s) => s.status === 'closed').length;
  const safeTotal = total || 1;
  return {
    total,
    active,
    transformed,
    closed,
    activePct: Math.round((active / safeTotal) * 100),
    transformedPct: Math.round((transformed / safeTotal) * 100),
    closedPct: Math.round((closed / safeTotal) * 100),
  };
}

/**
 * Validates structural integrity of the 24-site catalog.
 */
export function validateSiteCatalog(sites: SiteDefinition[]): {
  valid: boolean;
  total: number;
  implementedCount: number;
  pendingCount: number;
} {
  const ids = new Set(sites.map((s) => s.id));
  const ordersValid = sites.every((s, idx) => s.order === idx + 1);
  const historiesValid = sites.every(
    (s) => s.timeline.length >= 3 && s.comparison.length === 3
  );
  const implementedCount = sites.filter((s) => s.implemented).length;
  const pendingCount = sites.filter((s) => !s.implemented).length;

  return {
    valid: sites.length === 24 && ids.size === 24 && ordersValid && historiesValid && implementedCount === 24,
    total: sites.length,
    implementedCount,
    pendingCount,
  };
}
