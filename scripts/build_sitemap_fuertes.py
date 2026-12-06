#!/usr/bin/env python3
"""Sitemap adicional /sitemap-fuertes.xml (2-nov-2026).

Subconjunto de /sitemap.xml para seguir en Search Console la indexación de las páginas
con más contenido propio. Criterio de selección (hecho una vez, a mano, con datos reales):
  - impresiones en Search Console del 1-sep al 27-oct-2026 >= 64 (antes de la caída del 28-oct)
  - >= 480 palabras de texto propio en <main> en producción
  - excluidas las series casi duplicadas (/elecciones/promesas/comunidad-*,
    /elecciones/mesa-electoral-<ciudad>, /empadronarse/formulario-empadronamiento-*)
  - más portada, /quienes-somos, /metodologia y /fuentes
La lista vive en data/sitemap-fuertes.txt. Solo se incluyen URLs que también estén en
public/sitemap.xml (nunca añade URLs nuevas). lastmod sale de data/sitemap-lastmod.json.
"""
import json, re
from pathlib import Path
from xml.sax.saxutils import escape
ROOT = Path(__file__).resolve().parents[1]
urls = [l.strip() for l in (ROOT / "data/sitemap-fuertes.txt").read_text().splitlines() if l.strip() and not l.startswith("#")]
main = set(re.findall(r"<loc>([^<]+)</loc>", (ROOT / "public/sitemap.xml").read_text()))
lm = json.loads((ROOT / "data/sitemap-lastmod.json").read_text())
out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
n = 0
for u in urls:
    if u not in main:
        print("SKIP (no está en sitemap.xml):", u); continue
    p = u.replace("https://rutatramite.com", "") or "/"
    d = lm.get(p)
    out.append(f"  <url><loc>{escape(u)}</loc>" + (f"<lastmod>{d}</lastmod>" if d else "") + "</url>"); n += 1
out.append("</urlset>")
(ROOT / "public/sitemap-fuertes.xml").write_text("\n".join(out) + "\n")
print(f"sitemap-fuertes: {n} URLs")
