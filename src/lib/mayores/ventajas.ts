import ventajasRaw from "../../../data/ventajas/ventajas.json";
import cpMadridRaw from "../../../data/ventajas/cp-madrid.json";
import type {
  AccessMethod,
  AgeGroup,
  IncomeTier,
  PostalDataset,
  PostalResolution,
  VentajaCategory,
  VentajaDataset,
  VentajaItem,
  VentajaPorVerificar,
  VentajaSituation,
} from "./types";

const DATASET = ventajasRaw as VentajaDataset;
const POSTAL_DATA = cpMadridRaw as PostalDataset;

export const DEFAULT_REFERENCE_DATE = "2026-11-15";

export const CATEGORY_LABELS: Record<VentajaCategory, string> = {
  transporte: "Transporte y movilidad",
  energia_hogar: "Luz, calefacción y vivienda",
  cultura_ocio: "Cine, museos y deporte",
  salud: "Salud y farmacia",
  fiscal_tasas: "Impuestos y tasas (IRPF / DGT)",
  turismo: "Viajes Imserso y turismo",
  comercio_servicios: "Comercio y supermercados",
};

export const ACCESS_METHOD_META: Record<
  AccessMethod,
  { label: string; shortTag: string; description: string }
> = {
  direct_dni: {
    label: "Directo con DNI / tarjeta sanitaria",
    shortTag: "Directo",
    description: "No requiere trámite previo complejo: basta acreditar edad o pensión al usar el servicio.",
  },
  prior_application: {
    label: "Requiere solicitud o carné previo",
    shortTag: "Solicitud previa",
    description: "Debes pedir antes una tarjeta, alta o abono ante el organismo o empresa gestora.",
  },
  check_income: {
    label: "Sujeto a requisitos de renta",
    shortTag: "Comprobar renta",
    description: "Exige acreditar umbrales IPREM, pensión mínima o Pensión No Contributiva.",
  },
};

export interface FilterProfile {
  postalCode: string;
  ageGroup: AgeGroup;
  situation: VentajaSituation;
  incomeTier: IncomeTier;
  categoryFilter?: VentajaCategory | "todas";
  referenceDate?: string;
}

export interface EvaluatedVentaja extends VentajaItem {
  expiringSoon: boolean;
  daysUntilExpiry: number | null;
}

export interface FilterResultOk {
  ok: true;
  postal: PostalResolution;
  totalMatched: number;
  grouped: Record<AccessMethod, EvaluatedVentaja[]>;
  allMatched: EvaluatedVentaja[];
  expiringMatches: EvaluatedVentaja[];
}

export interface FilterResultError {
  ok: false;
  error: string;
}

export type FilterResult = FilterResultOk | FilterResultError;

export interface ChangelogEntry {
  date: string;
  program: string;
  change: string;
  deadline?: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const CHANGELOG_MAYORES: ChangelogEntry[] = [
  {
    date: "2026-11-15",
    program: "Bono Social Eléctrico (MITECO)",
    change:
      "Descuentos transitorios del 42,5 % (vulnerable) y 57,5 % (vulnerable severo) en tarifa PVPC confirmados vigentes hasta el 31 de diciembre de 2026.",
    deadline: "2026-12-31",
    sourceLabel: "MITECO — Bono Social",
    sourceUrl: "https://www.bonosocial.gob.es/",
  },
  {
    date: "2026-11-15",
    program: "Abono Transporte +65 Madrid (CRTM)",
    change:
      "Recarga anual gratuita a 0 € en todas las zonas A–C2 (con 4 € de emisión inicial de tarjeta TTP) prorrogada hasta el 31 de diciembre de 2026.",
    deadline: "2026-12-31",
    sourceLabel: "Consorcio Regional de Transportes de Madrid",
    sourceUrl: "https://www.crtm.es/",
  },
  {
    date: "2026-11-15",
    program: "Complemento de alquiler para PNC (525 €)",
    change:
      "Plazo abierto hasta el 31 de diciembre para solicitar el pago único anual de 525 € por arrendamiento habitual.",
    deadline: "2026-12-31",
    sourceLabel: "Imserso / Seguridad Social",
    sourceUrl: "https://www.seg-social.es/",
  },
  {
    date: "2026-11-15",
    program: "Programa de Turismo y Termalismo Imserso",
    change:
      "Verificadas 879.213 plazas de turismo (BOE-A-2026-12865) con 7.447 plazas de tarifa plana a 50 € para rentas de Pensión No Contributiva y ~199.000 plazas de termalismo.",
    sourceLabel: "Imserso (BOE-A-2026-12865)",
    sourceUrl: "https://www.imserso.es/",
  },
  {
    date: "2026-11-15",
    program: "Cine Sénior y cultura estatal",
    change:
      "Verificadas entradas a 2 € los martes para mayores de 65 años en más de 400 cines y entrada gratuita permanente en Museos Estatales y Reina Sofía.",
    sourceLabel: "Ministerio de Cultura (ICAA)",
    sourceUrl: "https://www.cultura.gob.es/",
  },
];

function ensureDatasetValid(): VentajaDataset {
  if (!Array.isArray(DATASET.items) || DATASET.items.length === 0 || !Array.isArray(DATASET.porVerificar)) {
    throw new Error("Dataset ventajas.json inválido: estructura incompleta.");
  }
  return DATASET;
}

export function getAllVerifiedVentajas(): VentajaItem[] {
  return ensureDatasetValid().items.filter((item) => item.status === "verificada");
}

export function getUnverifiedVentajas(): VentajaPorVerificar[] {
  return ensureDatasetValid().porVerificar.filter(
    (item) => item.status === "por_verificar"
  );
}

export function lookupPostalCode(rawCp: string): PostalResolution | null {
  const cp = rawCp.trim();
  if (!/^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/.test(cp)) {
    return null;
  }

  const prefix = cp.slice(0, 2);
  const prefixMeta = POSTAL_DATA.prefixes[prefix];
  if (!prefixMeta) return null;

  const exactRange = POSTAL_DATA.ranges.find(
    (range) => cp >= range.from && cp <= range.to
  );

  if (exactRange) {
    return {
      postalCode: cp,
      ineCode: exactRange.ineCode,
      municipioName: exactRange.municipioName,
      provinceName: prefixMeta.provinceName,
      ccaaSlug: exactRange.ccaaSlug,
      ccaaName: exactRange.ccaaName,
      isMadridCapital: exactRange.ineCode === "28079",
      isComunidadMadrid: exactRange.ccaaSlug === "madrid",
    };
  }

  return {
    postalCode: cp,
    ineCode: null,
    municipioName: null,
    provinceName: prefixMeta.provinceName,
    ccaaSlug: prefixMeta.ccaaSlug,
    ccaaName: prefixMeta.ccaaName,
    isMadridCapital: false,
    isComunidadMadrid: prefixMeta.ccaaSlug === "madrid",
  };
}

export function computeDaysUntilExpiry(
  validUntil: string | undefined,
  referenceDate: string = DEFAULT_REFERENCE_DATE
): number | null {
  if (!validUntil) return null;
  const target = Date.parse(`${validUntil}T00:00:00Z`);
  const ref = Date.parse(`${referenceDate}T00:00:00Z`);
  if (Number.isNaN(target) || Number.isNaN(ref)) return null;
  return Math.ceil((target - ref) / 86_400_000);
}

export function isExpiringWithinDays(
  validUntil: string | undefined,
  maxDays: number = 60,
  referenceDate: string = DEFAULT_REFERENCE_DATE
): boolean {
  const diff = computeDaysUntilExpiry(validUntil, referenceDate);
  return diff !== null && diff >= 0 && diff <= maxDays;
}

export function getExpiringVentajas(
  maxDays: number = 60,
  referenceDate: string = DEFAULT_REFERENCE_DATE
): EvaluatedVentaja[] {
  return getAllVerifiedVentajas()
    .filter((item) => isExpiringWithinDays(item.validUntil, maxDays, referenceDate))
    .map((item) => ({
      ...item,
      expiringSoon: true,
      daysUntilExpiry: computeDaysUntilExpiry(item.validUntil, referenceDate),
    }));
}

function resolveEffectiveAge(ageGroup: AgeGroup): number {
  switch (ageGroup) {
    case "lt60":
      return 59;
    case "60_64":
      return 62;
    case "65_74":
      return 67;
    case "75plus":
      return 76;
  }
}

function incomeMatches(itemTier: IncomeTier, userTier: IncomeTier): boolean {
  if (itemTier === "todos") return true;
  if (itemTier === "pension_minima") {
    return (
      userTier === "pension_minima" ||
      userTier === "pnc" ||
      userTier === "bajos_ingresos"
    );
  }
  if (itemTier === "bajos_ingresos") {
    return userTier === "bajos_ingresos" || userTier === "pnc";
  }
  return userTier === "pnc";
}

function ageMatches(
  item: VentajaItem,
  effectiveAge: number,
  situation: VentajaSituation
): boolean {
  if (item.id === "renfe-tarjeta-dorada") {
    return effectiveAge >= 60 || situation === "incapacidad_permanente";
  }
  if (item.id === "imserso-turismo-social" || item.id === "imserso-termalismo-balnearios" || item.id === "imserso-tarifa-plana-50") {
    if (
      situation === "jubilado_contributivo" ||
      situation === "jubilado_pnc" ||
      situation === "incapacidad_permanente"
    ) {
      return effectiveAge >= 55;
    }
    return effectiveAge >= 65;
  }
  if (item.id === "madridmayor-centros-comercio-madrid") {
    if (effectiveAge >= 65) return true;
    return (
      effectiveAge >= 60 &&
      (situation === "jubilado_contributivo" ||
        situation === "jubilado_pnc" ||
        situation === "incapacidad_permanente")
    );
  }
  return effectiveAge >= item.minAge;
}

function scopeMatches(item: VentajaItem, postal: PostalResolution): boolean {
  if (item.scope === "estatal" || item.scope === "empresa") return true;
  if (item.scope === "ccaa") {
    return item.ccaaSlug === postal.ccaaSlug;
  }
  if (item.scope === "local") {
    if (!postal.ineCode || !item.ineCodes) return false;
    return item.ineCodes.includes(postal.ineCode);
  }
  return false;
}

export function filterVentajasForProfile(profile: FilterProfile): FilterResult {
  const postal = lookupPostalCode(profile.postalCode);
  if (!postal) {
    return {
      ok: false,
      error:
        "Introduce un código postal español válido de 5 cifras (por ejemplo, 28001, 28901, 08001 o 41001).",
    };
  }

  const effectiveAge = resolveEffectiveAge(profile.ageGroup);
  const referenceDate = profile.referenceDate ?? DEFAULT_REFERENCE_DATE;

  const matchedRaw = getAllVerifiedVentajas().filter((item) => {
    if (
      profile.categoryFilter &&
      profile.categoryFilter !== "todas" &&
      item.category !== profile.categoryFilter
    ) {
      return false;
    }
    if (!item.situations.includes(profile.situation)) return false;
    if (!ageMatches(item, effectiveAge, profile.situation)) return false;
    if (!incomeMatches(item.incomeTier, profile.incomeTier)) return false;
    return scopeMatches(item, postal);
  });

  const allMatched: EvaluatedVentaja[] = matchedRaw.map((item) => {
    const days = computeDaysUntilExpiry(item.validUntil, referenceDate);
    return {
      ...item,
      expiringSoon: days !== null && days >= 0 && days <= 60,
      daysUntilExpiry: days,
    };
  });

  const grouped: Record<AccessMethod, EvaluatedVentaja[]> = {
    direct_dni: [],
    prior_application: [],
    check_income: [],
  };

  for (const item of allMatched) {
    grouped[item.accessMethod].push(item);
  }

  const expiringMatches = allMatched.filter((item) => item.expiringSoon);

  return {
    ok: true,
    postal,
    totalMatched: allMatched.length,
    grouped,
    allMatched,
    expiringMatches,
  };
}
