// Marchés (langue + pays) servis par le site. Source unique pour : <html lang>, og:locale, hreflang,
// sitemap (astro.config.mjs) et liens entre versions d'une même page.
//
// Organisation des URL : un seul domaine (alefia.co), le français de France à la racine,
// les autres marchés dans un sous-dossier nommé d'après leur code hreflang en minuscules
// (/fr-be, /fr-ch, /fr-lu ; plus tard /en, /de...).
// Pour ajouter une langue : ajouter le marché ici, créer ses pages sous src/pages/<prefix>/,
// puis déclarer les versions de chaque page dans PAGE_VERSIONS.

export type MarketId = 'fr' | 'fr-be' | 'fr-ch' | 'fr-lu';

export interface Market {
  id: MarketId;
  /** Sous-dossier d'URL, vide pour le marché par défaut */
  prefix: string;
  /** Code hreflang et attribut lang */
  hreflang: string;
  ogLocale: string;
  /** Code pays ISO 3166-1 */
  country: string;
  countryName: string;
  /** "en France", "en Belgique", "au Luxembourg" */
  countryIn: string;
}

export const DEFAULT_MARKET: MarketId = 'fr';

export const MARKETS: Record<MarketId, Market> = {
  fr: { id: 'fr', prefix: '', hreflang: 'fr', ogLocale: 'fr_FR', country: 'FR', countryName: 'France', countryIn: 'en France' },
  'fr-be': { id: 'fr-be', prefix: '/fr-be', hreflang: 'fr-BE', ogLocale: 'fr_BE', country: 'BE', countryName: 'Belgique', countryIn: 'en Belgique' },
  'fr-ch': { id: 'fr-ch', prefix: '/fr-ch', hreflang: 'fr-CH', ogLocale: 'fr_CH', country: 'CH', countryName: 'Suisse', countryIn: 'en Suisse' },
  'fr-lu': { id: 'fr-lu', prefix: '/fr-lu', hreflang: 'fr-LU', ogLocale: 'fr_LU', country: 'LU', countryName: 'Luxembourg', countryIn: 'au Luxembourg' },
};

export const MARKET_IDS = Object.keys(MARKETS) as MarketId[];

// Pages qui existent en plusieurs versions : chemin de la version par défaut -> marchés disponibles.
// Sert aux balises hreflang. Une page absente d'ici n'existe qu'en français de France.
export const PAGE_VERSIONS: Record<string, MarketId[]> = {
  '/adv': ['fr', 'fr-be', 'fr-ch', 'fr-lu'],
};

// Pages indexables (sitemap), sans préfixe de marché. Le reste est noindex ou archivé.
export const INDEXABLE_PATHS = ['/', '/adv', '/formation-ia', '/agent-ia', '/automatisation'];
export const INDEXABLE_PREFIXES = ['/formation-ia/', '/consultant-ia/', '/agent-ia/', '/automatisation/'];

export const localizedPath = (market: MarketId, path: string) => {
  const prefix = MARKETS[market].prefix;
  if (!prefix) return path;
  return path === '/' ? prefix : `${prefix}${path}`;
};

/** Marché d'un chemin d'URL, et chemin "de base" sans le préfixe */
export const splitPath = (pathname: string): { market: MarketId; basePath: string } => {
  const clean = pathname.replace(/\/$/, '') || '/';
  for (const id of MARKET_IDS) {
    const prefix = MARKETS[id].prefix;
    if (!prefix) continue;
    if (clean === prefix) return { market: id, basePath: '/' };
    if (clean.startsWith(`${prefix}/`)) return { market: id, basePath: clean.slice(prefix.length) };
  }
  return { market: DEFAULT_MARKET, basePath: clean };
};

/** Balises hreflang d'une page : une par version, plus x-default vers la version par défaut */
export const alternatesFor = (pathname: string, site: string) => {
  const { basePath } = splitPath(pathname);
  const versions = PAGE_VERSIONS[basePath];
  if (!versions || versions.length < 2) return [];
  const url = (market: MarketId) => new URL(localizedPath(market, basePath), site).href.replace(/\/$/, '');
  return [
    ...versions.map((id) => ({ hreflang: MARKETS[id].hreflang, href: url(id) })),
    { hreflang: 'x-default', href: url(DEFAULT_MARKET) },
  ];
};

export const isIndexable = (pathname: string) => {
  const { basePath } = splitPath(pathname);
  return INDEXABLE_PATHS.includes(basePath) || INDEXABLE_PREFIXES.some((p) => basePath.startsWith(p));
};
