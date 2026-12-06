import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CONSOLIDACION_20261110, isIndexableInternalHref, isKeep } from "@/lib/seo/consolidacion";
import { ALL_GUIDES } from "@/lib/tramites/catalog";
import { MAYORES_DESCUENTOS_GUIDES } from "@/lib/mayores/guias";
import { titleWithExperiment } from "@/lib/seo/titleExperiment";
import { loadMunicipio } from "@/lib/data/load";
import { renderFichaHtml, renderPilarHtml } from "@/lib/render/server";
import AvisoLegalPage from "@/app/aviso-legal/page";
import ContactoPage from "@/app/contacto/page";
import PrivacidadPage from "@/app/privacidad/page";
import QuienesSomosPage from "@/app/quienes-somos/page";
import DescargasPage from "@/app/descargas/page";
import DescuentosMayoresPage from "@/app/mayores/descuentos/page";

function countBreadcrumbSchemas(html: string): number {
  const matches = html.match(/"@type"\s*:\s*"BreadcrumbList"/g);
  return matches ? matches.length : 0;
}

describe("cirugía SEO y calidad estructural 2026-12-06", () => {
  it("isIndexableInternalHref admite KEEP, activos oficiales y externos, y rechaza rutas keep_out", () => {
    expect(isIndexableInternalHref("/pasaporte")).toBe(true);
    expect(isIndexableInternalHref("/trabajo/como-pedir-la-jubilacion#calculadora")).toBe(true);
    expect(isIndexableInternalHref("/pdf/ex13-autorizacion-regreso.pdf")).toBe(true);
    expect(isIndexableInternalHref("/datos/descuentos-mayores.json")).toBe(true);
    expect(isIndexableInternalHref("/plantillas/escrito-excusa-mesa-electoral.pdf")).toBe(true);
    expect(isIndexableInternalHref("/buscar")).toBe(true);
    expect(isIndexableInternalHref("/feed.xml")).toBe(true);
    expect(isIndexableInternalHref("#preguntas-frecuentes")).toBe(true);
    expect(isIndexableInternalHref("https://www.boe.es/")).toBe(true);

    expect(isIndexableInternalHref("/alquiler/ayudas-alquiler-cataluna")).toBe(false);
    expect(isIndexableInternalHref("/elecciones/quiere-vox-quitar-las-pensiones")).toBe(false);
    expect(isIndexableInternalHref("https://rutatramite.com/elecciones/mesa-electoral-madrid")).toBe(false);
  });

  it("todas las guías y títulos experimentales KEEP cumplen <= 60 caracteres", () => {
    expect(CONSOLIDACION_20261110.sitemap_keep).toHaveLength(135);
    for (const guide of [...ALL_GUIDES, ...MAYORES_DESCUENTOS_GUIDES]) {
      if (!isKeep(guide.path)) continue;
      expect(guide.title.length, `${guide.path}: ${guide.title}`).toBeLessThanOrEqual(60);
      const resolved = titleWithExperiment(guide.title, guide.path);
      const renderedLen =
        typeof resolved === "string"
          ? resolved.length + " | RutaTrámite".length
          : resolved && typeof resolved === "object" && "absolute" in resolved
            ? resolved.absolute.length
            : 999;
      expect(renderedLen, `rendered title too long on ${guide.path}`).toBeLessThanOrEqual(60);
    }
  });

  it("elimina GovernmentService de PilarView y FichaView", () => {
    const pilarHtml = renderPilarHtml();
    expect(pilarHtml).not.toContain('"GovernmentService"');
    const madridHtml = renderFichaHtml(loadMunicipio("28079"));
    expect(madridHtml).not.toContain('"GovernmentService"');
  });

  it("mantiene exactamente un BreadcrumbList en /descargas y /mayores/descuentos", () => {
    const descargasHtml = renderToStaticMarkup(createElement(DescargasPage));
    expect(countBreadcrumbSchemas(descargasHtml)).toBe(1);

    const mayoresHtml = renderToStaticMarkup(createElement(DescuentosMayoresPage));
    expect(countBreadcrumbSchemas(mayoresHtml)).toBe(1);
    expect(mayoresHtml).toContain('"@type":"Dataset"');
    expect(mayoresHtml).toContain("/datos/descuentos-mayores.json");
    expect(mayoresHtml).toContain("/datos/descuentos-mayores.csv");
  });

  it("no emite enlaces mailto en SSR en páginas legales o de contacto para evitar 404 de Cloudflare", () => {
    for (const Page of [AvisoLegalPage, ContactoPage, PrivacidadPage, QuienesSomosPage]) {
      const html = renderToStaticMarkup(createElement(Page));
      expect(html).not.toContain('href="mailto:');
      expect(html).not.toContain("/cdn-cgi/l/email-protection");
    }
  });
});
