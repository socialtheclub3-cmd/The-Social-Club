export type Language = 'en' | 'ar';

export const SITE_URL = 'https://thesocialclubgrowth.com';

/** Determine language from a URL pathname */
export function getLangFromPath(pathname: string): Language {
  return pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';
}

/** Strip leading /ar prefix to get the language-neutral base path (always starts with '/') */
export function getBasePath(pathname: string): string {
  if (pathname === '/ar' || pathname === '/ar/') return '/';
  if (pathname.startsWith('/ar/')) return pathname.slice(3) || '/';
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

/** Build a localized pathname for a given base path and language */
export function localizePath(basePath: string, lang: Language): string {
  const clean = getBasePath(basePath);
  if (lang === 'ar') {
    return clean === '/' ? '/ar' : `/ar${clean}`;
  }
  return clean;
}

/** Switch any current pathname (optionally with #hash) to the target language */
export function getSwitchedPath(pathname: string, targetLang: Language, hash = ''): string {
  if (pathname.startsWith('/admin')) return pathname;
  const localized = localizePath(pathname, targetLang);
  return hash ? `${localized}${hash}` : localized;
}

/** Build absolute canonical and hreflang URLs for a base path */
export function getAlternateUrls(basePath: string) {
  const clean = getBasePath(basePath);
  const enPath = localizePath(clean, 'en');
  const arPath = localizePath(clean, 'ar');
  return {
    enUrl: `${SITE_URL}${enPath}`,
    arUrl: `${SITE_URL}${arPath}`,
    xDefaultUrl: `${SITE_URL}${enPath}`,
  };
}
