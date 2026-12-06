import { describe, expect, it } from "vitest";
import {
  descuentosMayoresCsv,
  descuentosMayoresDataset,
  descuentosMayoresDatasetJsonLd,
  MAYORES_DATA_PATH,
} from "@/lib/mayores/dataset";
import { GET as getJson } from "@/app/datos/descuentos-mayores.json/route";
import { GET as getCsv } from "@/app/datos/descuentos-mayores.csv/route";

describe("dataset público de descuentos para mayores (/mayores/descuentos)", () => {
  it("genera JSON y CSV coherentes con atribución oficial", () => {
    const json = descuentosMayoresDataset(new Date("2026-12-06T12:00:00Z"));
    expect(json.schema_version).toBe("1.0");
    expect(json.total_records).toBeGreaterThan(0);
    expect(json.records).toHaveLength(json.total_records);
    for (const r of json.records) {
      expect(r.source_url).toMatch(/^https:\/\//);
      expect(r.verified_at).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }

    const csv = descuentosMayoresCsv(new Date("2026-12-06T12:00:00Z"));
    expect(csv.startsWith("\uFEFF")).toBe(true);
    const lines = csv.slice(1).trim().split("\r\n");
    expect(lines.length).toBe(json.total_records + 1);
    expect(lines[0]).toContain("source_url");
  });

  it("emite JSON-LD Dataset con licencia y dos DataDownload", () => {
    const schema = descuentosMayoresDatasetJsonLd();
    expect(schema["@type"]).toBe("Dataset");
    expect(schema.mainEntityOfPage).toContain(MAYORES_DATA_PATH);
    expect(schema.isAccessibleForFree).toBe(true);
    expect(Array.isArray(schema.distribution)).toBe(true);
    expect(schema.distribution).toHaveLength(2);
  });

  it("sirve /datos/descuentos-mayores.{json,csv} con cabeceras de seguridad y noindex", async () => {
    const jsonRes = await getJson();
    expect(jsonRes.status).toBe(200);
    expect(jsonRes.headers.get("Content-Type")).toContain("application/json");
    expect(jsonRes.headers.get("X-Robots-Tag")).toBe("noindex");
    expect(jsonRes.headers.get("X-Content-Type-Options")).toBe("nosniff");
    const parsed = JSON.parse(await jsonRes.text());
    expect(parsed.total_records).toBeGreaterThan(0);

    const csvRes = await getCsv();
    expect(csvRes.status).toBe(200);
    expect(csvRes.headers.get("Content-Type")).toContain("text/csv");
    expect(csvRes.headers.get("X-Robots-Tag")).toBe("noindex");
    expect(csvRes.headers.get("X-Content-Type-Options")).toBe("nosniff");
  });
});
