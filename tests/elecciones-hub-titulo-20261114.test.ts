import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { ELECCIONES_HUB_TITLE, ELECCIONES_HUB_DESCRIPTION } from "@/lib/seo/elecciones-hub";
import { getGuideByPath } from "@/lib/tramites/catalog";
import { PROGRAMAS_ESTADO_20261114 } from "@/lib/tramites/refuerzo-indexacion-20261114";

// 14-11-2026: el title del hub /elecciones es estable; los titulares de actualidad no van aquí.
const NOMBRES = /S[aá]nchez|Feij[oó]o|Abascal|Colau|Montero|Wild|Revuelta|mitin|entrevista|irá a/i;

describe("hub /elecciones: title estable (14-11-2026)", () => {
  it("title y description sin titulares", () => {
    expect(ELECCIONES_HUB_TITLE).toBe("Elecciones generales del 29-N: guía para votar y plazos");
    expect(ELECCIONES_HUB_TITLE).not.toMatch(NOMBRES);
    expect(ELECCIONES_HUB_DESCRIPTION).not.toMatch(NOMBRES);
    expect(ELECCIONES_HUB_DESCRIPTION.length).toBeLessThanOrEqual(158);
  });
  it("page.tsx toma el title de la constante", () => {
    const src = fs.readFileSync("src/app/elecciones/page.tsx", "utf8");
    expect(src).toMatch(/title: ELECCIONES_HUB_TITLE/);
    expect(src).not.toMatch(/title: "/);
  });
});

describe("refuerzo 14-11-2026: cuerpo sin tocar campos protegidos", () => {
  it("programas-29n: title, description y h1 intactos; cuerpo con estado a 15-11", () => {
    const g = getGuideByPath("/elecciones/programas-electorales-29n")!;
    expect(g.title).toBe("Programas electorales del 29-N: cuándo salen y dónde verlos");
    expect(g.h1).toBe("Programas electorales del 29-N: cuándo se publican y dónde leerlos");
    expect(g.description).toMatch(/^¿Han salido ya los programas electorales del 29-N\? A 18 de octubre/);
    expect(g.reviewedAt).toBe("2026-11-15");
    expect(g.sections.some((s) => s.id === "estado-20261114")).toBe(true);
  });
  it("tarjeta-censal: title intacto (test CTR hasta 16-11)", () => {
    const g = getGuideByPath("/elecciones/tarjeta-censal-cuando-llega")!;
    expect(g.title).toBe("Tarjeta censal 29-N: cuándo llega la carta del censo electoral");
    expect(g.sections.some((s) => s.id === "si-aun-no-llega")).toBe(true);
    expect(JSON.stringify(g)).not.toMatch(/Hasta mediados de noviembre es normal no tenerla/);
  });
  it("que-pasa-si-no-voto: datos de 2023 del BOE y sin plazos en futuro ya vencidos", () => {
    const g = getGuideByPath("/elecciones/que-pasa-si-no-voto")!;
    const t = JSON.stringify(g);
    expect(t).toMatch(/12\.517\.011/);
    expect(t).toMatch(/BOE-A-2023-18907/);
    expect(t).not.toMatch(/temporalmente ausente acaba el 31 de octubre/);
  });
  it("fichas de partido: los seis con el mismo formato y en orden de 2023", () => {
    expect(PROGRAMAS_ESTADO_20261114.map((p) => p.partido)).toEqual(["PP", "PSOE", "Vox", "Frente Amplio", "Podemos", "Democracia 21"]);
    for (const p of PROGRAMAS_ESTADO_20261114) {
      const g = getGuideByPath(p.path)!;
      expect(g.reviewedAt, p.path).toBe("2026-11-15");
      expect(JSON.stringify(g.sections), p.path).not.toMatch(/Programa para el 29-N: pendiente de programa/);
      expect(g.lead, p.path).toMatch(/Programa del 29-N, a 15 de noviembre de 2026: /);
    }
  });
});
