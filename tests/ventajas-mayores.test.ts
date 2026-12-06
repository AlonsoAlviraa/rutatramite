import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import rawDataset from "../data/ventajas/ventajas.json";
import { DescuentosFinder } from "@/components/mayores/DescuentosFinder";
import { MAYORES_DESCUENTOS_GUIDES } from "@/lib/mayores/guias";
import { validateVentajasDataset } from "@/lib/mayores/schema";
import {
  DEFAULT_REFERENCE_DATE,
  filterVentajasForProfile,
  getAllVerifiedVentajas,
  getExpiringVentajas,
  getUnverifiedVentajas,
  lookupPostalCode,
} from "@/lib/mayores/ventajas";
import { ALL_GUIDES } from "@/lib/tramites/catalog";
import type { Guide } from "@/lib/tramites/types";

function extractGuideText(g: Guide): string {
  const parts: string[] = [
    g.h1,
    g.lead,
    ...g.sections.flatMap((s) => [
      s.title,
      ...s.paragraphs,
      ...(s.lists?.flat() ?? []),
      ...(s.table?.rows.flatMap((r) => r.cells) ?? []),
    ]),
    ...(g.faqs?.flatMap((f) => [f.q, f.a]) ?? []),
  ];
  return parts.join(" ");
}

function wordTrigrams(text: string): Set<string> {
  const words = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const grams = new Set<string>();
  for (let i = 0; i <= words.length - 3; i += 1) {
    grams.add(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
  }
  return grams;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  let intersection = 0;
  for (const x of a) {
    if (b.has(x)) intersection += 1;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

describe("ventajas jubilados y mayores (/mayores/descuentos)", () => {
  it("valida el dataset oficial con Ajv (>= 36 verificadas, todas https y verifiedAt 2026-11-15)", () => {
    const res = validateVentajasDataset(rawDataset);
    expect(res.errors).toEqual([]);
    expect(res.valid).toBe(true);

    const verified = getAllVerifiedVentajas();
    expect(verified.length).toBeGreaterThanOrEqual(36);
    for (const item of verified) {
      expect(item.status).toBe("verificada");
      expect(item.verifiedAt).toBe("2026-11-15");
      expect(item.sourceUrl.startsWith("https://")).toBe(true);
    }
  });

  it("rechaza un dataset malformado en el validador Ajv (prueba negativa)", () => {
    const malformed = {
      version: "2026-11-15",
      lastUpdated: "2026-11-15",
      items: [
        {
          id: "bad-item",
          title: "Test inválido",
          category: "transporte",
          scope: "estatal",
          minAge: 60,
          situations: ["jubilado_contributivo"],
          incomeTier: "todos",
          accessMethod: "direct_dni",
          amountOrDiscount: "10 %",
          summary: "Descripción de prueba suficientemente larga.",
          howToClaim: "Presentar DNI en taquilla.",
          verifiedAt: "2026-11-15",
          sourceLabel: "Fuente",
          sourceUrl: "http://insegura.example.com",
          status: "verificada",
        },
      ],
      porVerificar: [],
    };
    const res = validateVentajasDataset(malformed);
    expect(res.valid).toBe(false);
    expect(res.errors.length).toBeGreaterThan(0);
  });

  it("separa estrictamente los ítems por_verificar fuera del buscador y catálogo verificado", () => {
    const verifiedIds = new Set(getAllVerifiedVentajas().map((v) => v.id));
    const pending = getUnverifiedVentajas();
    expect(pending.length).toBeGreaterThanOrEqual(5);
    for (const p of pending) {
      expect(p.status).toBe("por_verificar");
      expect(verifiedIds.has(p.id)).toBe(false);
    }

    const res = filterVentajasForProfile({
      postalCode: "28001",
      ageGroup: "65_74",
      situation: "jubilado_contributivo",
      incomeTier: "pnc",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      const matchedIds = new Set(res.allMatched.map((m) => m.id));
      for (const p of pending) {
        expect(matchedIds.has(p.id)).toBe(false);
      }
    }
  });

  it("resuelve códigos postales reales y rechaza códigos inválidos", () => {
    expect(lookupPostalCode("28001")).toMatchObject({
      ineCode: "28079",
      municipioName: "Madrid",
      isMadridCapital: true,
    });
    expect(lookupPostalCode("28901")).toMatchObject({
      ineCode: "28065",
      municipioName: "Getafe",
      isComunidadMadrid: true,
      isMadridCapital: false,
    });
    expect(lookupPostalCode("08001")).toMatchObject({
      ineCode: "08019",
      municipioName: "Barcelona (AMB)",
      ccaaSlug: "cataluna",
    });
    expect(lookupPostalCode("41001")).toMatchObject({
      ineCode: "41091",
      municipioName: "Sevilla",
      ccaaSlug: "andalucia",
    });
    expect(lookupPostalCode("28801")).toMatchObject({
      ineCode: "28005",
      municipioName: "Alcalá de Henares",
    });

    expect(lookupPostalCode("99999")).toBeNull();
    expect(lookupPostalCode("123")).toBeNull();
    expect(lookupPostalCode("abcde")).toBeNull();
  });

  it("filtra correctamente 10 perfiles representativos (CP, edad, situación y renta)", () => {
    const ids = (
      params: Parameters<typeof filterVentajasForProfile>[0]
    ): Set<string> => {
      const r = filterVentajasForProfile(params);
      expect(r.ok).toBe(true);
      return new Set(r.ok ? r.allMatched.map((m) => m.id) : []);
    };

    // 1. Madrid capital 65-74 contributivo ingresos medios
    const p1 = ids({ postalCode: "28001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(p1.has("crtm-abono-65-madrid")).toBe(true);
    expect(p1.has("madridmayor-centros-comercio-madrid")).toBe(true);
    expect(p1.has("cine-senior-martes-2-euros")).toBe(true);
    expect(p1.has("renfe-tarjeta-dorada")).toBe(true);
    expect(p1.has("getafe-piscinas-municipales-65")).toBe(false);
    expect(p1.has("bono-social-electrico-vulnerable")).toBe(false);

    // 2. Getafe 65-74 contributivo
    const p2 = ids({ postalCode: "28901", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(p2.has("getafe-piscinas-municipales-65")).toBe(true);
    expect(p2.has("crtm-abono-65-madrid")).toBe(true);
    expect(p2.has("madridmayor-centros-comercio-madrid")).toBe(false);

    // 3. Madrid 60-64 prejubilado
    const p3 = ids({ postalCode: "28001", ageGroup: "60_64", situation: "prejubilado_60", incomeTier: "todos" });
    expect(p3.has("renfe-tarjeta-dorada")).toBe(true);
    expect(p3.has("alsa-plus-mayores-60")).toBe(true);
    expect(p3.has("crtm-abono-65-madrid")).toBe(false);
    expect(p3.has("cine-senior-martes-2-euros")).toBe(false);

    // 4. <60 con incapacidad permanente
    const p4 = ids({ postalCode: "28001", ageGroup: "lt60", situation: "incapacidad_permanente", incomeTier: "todos" });
    expect(p4.has("renfe-tarjeta-dorada")).toBe(true);
    expect(p4.has("imserso-turismo-social")).toBe(true);

    // 5. Pensión mínima
    const p5 = ids({ postalCode: "28001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "pension_minima" });
    expect(p5.has("bono-social-electrico-vulnerable")).toBe(true);
    expect(p5.has("bono-social-termico-miteco")).toBe(true);

    // 6. Pensión No Contributiva (PNC)
    const p6 = ids({ postalCode: "28001", ageGroup: "65_74", situation: "jubilado_pnc", incomeTier: "pnc" });
    expect(p6.has("complemento-alquiler-pnc")).toBe(true);
    expect(p6.has("imserso-tarifa-plana-50")).toBe(true);
    expect(p6.has("exencion-copago-farmaceutico-pnc-minimas")).toBe(true);

    // 7. Barcelona bajos ingresos
    const p7 = ids({ postalCode: "08001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "bajos_ingresos" });
    expect(p7.has("tarjeta-rosa-amb-gratuita")).toBe(true);
    expect(p7.has("bono-social-electrico-severo")).toBe(true);
    expect(p7.has("crtm-abono-65-madrid")).toBe(false);

    // 8. Sevilla (Andalucía)
    const p8 = ids({ postalCode: "41001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(p8.has("junta-andalucia-sesentaycinco-transporte")).toBe(true);

    // 9. Oviedo (Asturias)
    const p9 = ids({ postalCode: "33001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(p9.has("alsa-regional-asturias-mayores")).toBe(true);

    // 10. 75+ (DGT tasa 0 e IRPF ampliado)
    const p10 = ids({ postalCode: "28001", ageGroup: "75plus", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(p10.has("dgt-tasa-cero-renovacion-70")).toBe(true);
    expect(p10.has("irpf-minimo-edad-65-75")).toBe(true);

    // 11. Nuevos municipios de alta población y ventajas locales oficiales
    expect(lookupPostalCode("46001")?.municipioName).toBe("València");
    expect(lookupPostalCode("29001")?.municipioName).toBe("Málaga");
    expect(lookupPostalCode("50001")?.municipioName).toBe("Zaragoza");
    expect(lookupPostalCode("35001")?.municipioName).toBe("Las Palmas de Gran Canaria");
    expect(lookupPostalCode("07001")?.municipioName).toBe("Palma");
    expect(lookupPostalCode("08901")?.ineCode).toBe("08101");

    const pVal = ids({ postalCode: "46001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(pVal.has("emt-valencia-bono-oro")).toBe(true);
    expect(p8.has("tussam-sevilla-tarjeta-tercera-edad")).toBe(true);

    const pZgz = ids({ postalCode: "50001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "pension_minima" });
    expect(pZgz.has("zaragoza-tarjeta-gratuita-pensionista")).toBe(true);

    const pBil = ids({ postalCode: "48001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(pBil.has("bizkaia-barik-giza-gizatrans")).toBe(true);

    const pMal = ids({ postalCode: "29001", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "todos" });
    expect(pMal.has("emt-malaga-tarjeta-oro")).toBe(true);

    const pHosp = ids({ postalCode: "08901", ageGroup: "65_74", situation: "jubilado_contributivo", incomeTier: "bajos_ingresos" });
    expect(pHosp.has("tarjeta-rosa-amb-gratuita")).toBe(true);
  });

  it("detecta medidas que vencen en <= 60 días (31-12-2026 -> 46 días)", () => {
    const expiring = getExpiringVentajas(60, DEFAULT_REFERENCE_DATE);
    const ids = new Set(expiring.map((e) => e.id));
    expect(ids.has("bono-social-electrico-vulnerable")).toBe(true);
    expect(ids.has("crtm-abono-65-madrid")).toBe(true);
    expect(ids.has("complemento-alquiler-pnc")).toBe(true);
    for (const item of expiring) {
      expect(item.daysUntilExpiry).toBe(46);
    }
  });

  it("cumple las invariantes modern-web-guidance en layout, buscador y páginas", () => {
    const layoutSrc = fs.readFileSync(path.join(process.cwd(), "src/app/layout.tsx"), "utf8");
    expect(layoutSrc).toContain('<meta name="text-scale" content="scale" />');

    const finderSrc = fs.readFileSync(
      path.join(process.cwd(), "src/components/mayores/DescuentosFinder.tsx"),
      "utf8"
    );
    expect(finderSrc).not.toContain('type="number"');
    expect(finderSrc).toContain('inputMode="numeric"');
    expect(finderSrc).toContain('autoComplete="postal-code"');

    const html = renderToStaticMarkup(createElement(DescuentosFinder));
    expect(html).toContain("<search");
    expect(html).toContain('noValidate=""');
    expect(html).toContain("<progress");
    expect(html).toContain('type="text"');
    expect(html).not.toContain('type="number"');
    expect(html).toContain("<fieldset");
    expect(html).toContain("<legend");
    // No heading inside <summary>
    expect(finderSrc).not.toMatch(/<summary[^>]*>[\s\S]*<h[1-6]/i);

    // Enlace WhatsApp sin código postal ni datos de renta
    const waHrefMatch = finderSrc.match(/wa\.me\/\?text=/);
    expect(waHrefMatch).toBeTruthy();
    expect(finderSrc).toContain(
      "He consultado ${evaluation.totalMatched} descuentos oficiales para mayores y jubilados en RutaTrámite: https://rutatramite.com/mayores/descuentos"
    );

    // Tabla comparativa en region focusable
    const hubSrc = fs.readFileSync(
      path.join(process.cwd(), "src/app/mayores/descuentos/page.tsx"),
      "utf8"
    );
    expect(hubSrc).toContain('role="region"');
    expect(hubSrc).toContain("tabIndex={0}");
    expect(hubSrc).not.toMatch(/<summary[^>]*>[\s\S]*<h[1-6]/i);

    // CSP sin 'unsafe-eval': ni DescuentosFinder ni ventajas.ts deben importar Ajv o schema.ts
    const ventajasSrc = fs.readFileSync(
      path.join(process.cwd(), "src/lib/mayores/ventajas.ts"),
      "utf8"
    );
    expect(finderSrc).not.toMatch(/ajv|schema/);
    expect(ventajasSrc).not.toMatch(/ajv|schema/);
  });

  it("mantiene similitud Jaccard de 3-gramas < 0.50 entre las 5 guías y pensiones", () => {
    const targetPaths = [
      "/trabajo/como-pedir-la-jubilacion",
      "/trabajo/revalorizacion-pensiones-2026",
      "/trabajo/jubilacion-anticipada-2026",
      "/trabajo/pension-no-contributiva-2026",
    ];
    const pensionGuides = ALL_GUIDES.filter((g) => targetPaths.includes(g.path));
    expect(pensionGuides.length).toBe(4);

    const corpus = [...MAYORES_DESCUENTOS_GUIDES, ...pensionGuides].map((g) => ({
      path: g.path,
      grams: wordTrigrams(extractGuideText(g)),
    }));

    for (let i = 0; i < MAYORES_DESCUENTOS_GUIDES.length; i += 1) {
      for (let j = i + 1; j < corpus.length; j += 1) {
        const sim = jaccard(corpus[i].grams, corpus[j].grams);
        expect(
          sim,
          `Jaccard demasiado alto (${sim.toFixed(3)}) entre ${corpus[i].path} y ${corpus[j].path}`
        ).toBeLessThan(0.5);
      }
    }
  });
});
