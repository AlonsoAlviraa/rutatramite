import data from "@/lib/seo/consolidacion-20261110.json";

/** 2026-11-10 plan fuerte (autorizado por Alonso): URLs casi duplicadas con 301 a su canónica y sitemap solo con las KEEP.
 * Lo consumen next.config.ts (redirects 301), scripts/build_sitemaps.py y scripts/audit_build.py. */
export const CONSOLIDACION_20261110 = data as { version: string; redirects: Record<string, string>; sitemap_keep: string[]; keep_out: string[] };
export const REDIRECTS_20261110: Record<string, string> = CONSOLIDACION_20261110.redirects;
const KEEP = new Set(CONSOLIDACION_20261110.sitemap_keep);
const KEEP_OUT = new Set(CONSOLIDACION_20261110.keep_out);
/** URL en el sitemap (KEEP). */
export function isKeep(path: string): boolean {
  return KEEP.has(path);
}
/** La URL sigue cubierta: KEEP, KEEP-OUT (200, enlazada, fuera del sitemap) o 301 a una KEEP. */
export function isCovered(path: string): boolean {
  return KEEP.has(path) || KEEP_OUT.has(path) || (isMerged(path) && KEEP.has(REDIRECTS_20261110[path]));
}
export function isMerged(path: string): boolean {
  return Object.prototype.hasOwnProperty.call(REDIRECTS_20261110, path);
}

const ALLOWED_NON_HTML_PREFIXES = ["/pdf/", "/datos/", "/plantillas/"];
const ALLOWED_UTILITY_PATHS = new Set([
  "/buscar",
  "/feed.xml",
  "/sitemap.xml",
  "/sitemap-fuertes.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/robots.txt",
  "/ads.txt",
]);

/** True solo si el enlace interno apunta a una ruta HTML indexable (KEEP) o a un activo permitido (/pdf, /datos, /buscar). */
export function isIndexableInternalHref(href: string): boolean {
  if (!href) return false;
  if (href.startsWith("#")) return true;
  if (/^(https?:|mailto:|tel:)/i.test(href)) {
    if (!/^https?:\/\/(www\.)?rutatramite\.(com|es)(\/|$)/i.test(href)) return true;
    try {
      href = new URL(href).pathname;
    } catch {
      return false;
    }
  }
  if (!href.startsWith("/")) return false;
  const noFrag = href.split("#")[0] ?? "/";
  const noQuery = noFrag.split("?")[0] ?? "/";
  const clean = noQuery.length > 1 ? noQuery.replace(/\/+$/, "") : "/";
  if (ALLOWED_UTILITY_PATHS.has(clean)) return true;
  if (ALLOWED_NON_HTML_PREFIXES.some((p) => clean.startsWith(p))) return true;
  return isKeep(clean);
}
