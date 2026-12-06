import type { Dataset, WithContext } from "schema-dts";
import { csvCell } from "@/lib/aid-data";
import { DATASET_LICENSE, DATASET_LICENSE_URL } from "@/lib/dataset-license";
import { getAllVerifiedVentajas } from "@/lib/mayores/ventajas";
import { PRODUCT_NAME, SITE_ORIGIN } from "@/lib/types";

export const MAYORES_DATA_PATH = "/mayores/descuentos";

const verifiedItems = getAllVerifiedVentajas();
export const MAYORES_DATA_REVIEWED =
  verifiedItems.map((item) => item.verifiedAt).sort().at(-1) ?? "2026-11-15";

export function descuentosMayoresDataset(now = new Date()) {
  const items = getAllVerifiedVentajas();
  return {
    schema_version: "1.0",
    title: "Descuentos y ventajas verificadas para jubilados y mayores en España",
    publisher: PRODUCT_NAME,
    documentation_url: `${SITE_ORIGIN}${MAYORES_DATA_PATH}`,
    license_url: DATASET_LICENSE_URL,
    generated_at: now.toISOString(),
    last_editorial_review: MAYORES_DATA_REVIEWED,
    scope:
      "Catálogo verificado en fuentes oficiales estatales, autonómicas, municipales y operadores. Excluye programas pendientes de verificación.",
    total_records: items.length,
    records: items.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      scope: item.scope,
      ccaa_slug: item.ccaaSlug ?? null,
      ine_codes: item.ineCodes ?? [],
      min_age: item.minAge,
      situations: item.situations,
      income_tier: item.incomeTier,
      access_method: item.accessMethod,
      amount_or_discount: item.amountOrDiscount,
      summary: item.summary,
      how_to_claim: item.howToClaim,
      guide_url: item.guidePath ? `${SITE_ORIGIN}${item.guidePath}` : null,
      valid_until: item.validUntil ?? null,
      verified_at: item.verifiedAt,
      source_name: item.sourceLabel,
      source_url: item.sourceUrl,
    })),
  };
}

export function descuentosMayoresCsv(now = new Date()): string {
  const rows = descuentosMayoresDataset(now).records;
  if (rows.length === 0) return "\uFEFF";
  const keys = Object.keys(rows[0]) as (keyof (typeof rows)[number])[];
  const format = (value: unknown) =>
    csvCell(Array.isArray(value) ? JSON.stringify(value) : value);
  return (
    "\uFEFF" +
    [
      keys.map(csvCell).join(","),
      ...rows.map((row) => keys.map((k) => format(row[k])).join(",")),
    ].join("\r\n") +
    "\r\n"
  );
}

export function descuentosMayoresDatasetJsonLd(): WithContext<Dataset> {
  const items = getAllVerifiedVentajas();
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${SITE_ORIGIN}${MAYORES_DATA_PATH}#dataset`,
    name: "Descuentos y ventajas verificadas para jubilados y mayores en España (2026)",
    description:
      "Catálogo verificado de descuentos y ayudas para personas mayores de 60 y 65 años y pensionistas en España, con ámbito territorial, requisitos de edad y renta, plazo y enlaces oficiales.",
    url: `${SITE_ORIGIN}${MAYORES_DATA_PATH}`,
    mainEntityOfPage: `${SITE_ORIGIN}${MAYORES_DATA_PATH}`,
    creator: {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}#organization`,
      name: PRODUCT_NAME,
      url: SITE_ORIGIN,
    },
    inLanguage: "es",
    dateModified: MAYORES_DATA_REVIEWED,
    isAccessibleForFree: true,
    license: DATASET_LICENSE,
    spatialCoverage: { "@type": "Place", name: "España" },
    citation: [...new Set(items.map((item) => item.sourceUrl))],
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${SITE_ORIGIN}/datos/descuentos-mayores.json`,
      },
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `${SITE_ORIGIN}/datos/descuentos-mayores.csv`,
      },
    ],
  };
}
