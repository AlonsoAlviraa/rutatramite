import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { CONSOLIDACION_20261110, REDIRECTS_20261110, isKeep } from "@/lib/seo/consolidacion";
import { buildIndexableEntries, buildSitemapEntries } from "@/lib/seo/sitemapEntries";
import { renderLlmsFullTxt, renderLlmsTxt } from "@/lib/seo/llms";
import { tramiteMetadata } from "@/components/tramites/TramitePage";
import { SITE_ORIGIN } from "@/lib/types";

const C = CONSOLIDACION_20261110;
const locs = (f: string) => [...fs.readFileSync(f, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pathOf = (u: string) => (u === `${SITE_ORIGIN}/` ? "/" : u.slice(SITE_ORIGIN.length));

describe("opción A 2026-11-23: núcleo evergreen indexable, 301 de duplicadas y keep_out en noindex", () => {
  it("public/sitemap.xml y el builder de Next son exactamente la lista KEEP", () => {
    expect(locs("public/sitemap.xml").map(pathOf).sort()).toEqual([...C.sitemap_keep].sort());
    expect(buildSitemapEntries().map((e) => pathOf(e.url)).sort()).toEqual([...C.sitemap_keep].sort());
    for (const u of locs("public/sitemap-fuertes.xml")) expect(isKeep(pathOf(u)), u).toBe(true);
  });
  it("los pilares evergreen y el núcleo cívico electoral permanecen en el sitemap", () => {
    for (const p of [
      "/",
      "/empadronarse",
      "/dni",
      "/pasaporte",
      "/extranjeria",
      "/becas",
      "/alquiler",
      "/trabajo",
      "/mayores/descuentos",
      "/elecciones",
      "/elecciones/voto-por-correo",
      "/elecciones/tarjeta-censal-cuando-llega",
      "/elecciones/que-pasa-si-no-voto",
    ]) {
      expect(isKeep(p), p).toBe(true);
    }
  });
  it("cada 301 va directo a una URL KEEP (sin cadenas) y nunca está en sitemap ni llms", () => {
    const keep = new Set(C.sitemap_keep);
    const indexable = new Set(buildIndexableEntries().map((e) => pathOf(e.url)));
    const short = renderLlmsTxt();
    const full = renderLlmsFullTxt();
    for (const [from, to] of Object.entries(REDIRECTS_20261110)) {
      expect(keep.has(to), `${from} -> ${to}`).toBe(true);
      expect(REDIRECTS_20261110[to], to).toBeUndefined();
      expect(keep.has(from) || C.keep_out.includes(from), from).toBe(false);
      expect(indexable.has(from), from).toBe(false);
      expect(short.includes(`${SITE_ORIGIN}${from})`), from).toBe(false);
      expect(full.includes(`${SITE_ORIGIN}${from})`), from).toBe(false);
    }
  });
  it("KEEP-OUT emite noindex, follow real y queda fuera de buildIndexableEntries y llms", () => {
    const indexable = new Set(buildIndexableEntries().map((e) => pathOf(e.url)));
    expect(indexable.size).toBe(C.sitemap_keep.length);
    for (const p of C.sitemap_keep) expect(indexable.has(p), p).toBe(true);
    for (const p of C.keep_out) expect(indexable.has(p), p).toBe(false);
    expect(tramiteMetadata("/elecciones/quiere-vox-quitar-las-pensiones").robots).toEqual({ index: false, follow: true });
    expect(tramiteMetadata("/elecciones/mesa-electoral-madrid").robots).toEqual({ index: false, follow: true });
    expect(tramiteMetadata("/alquiler/caso-maricarmen-desahucio").robots).toEqual({ index: false, follow: true });
  });
  it("next.config.ts declara los 301 desde el JSON con statusCode 301 (no 308)", () => {
    const cfg = fs.readFileSync("next.config.ts", "utf8");
    expect(cfg).toContain("consolidacion-20261110.json");
    expect(cfg).toContain("statusCode: 301");
  });
});
