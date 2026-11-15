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
