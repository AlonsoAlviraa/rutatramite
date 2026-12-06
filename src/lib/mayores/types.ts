export type VentajaCategory =
  | "transporte"
  | "energia_hogar"
  | "cultura_ocio"
  | "salud"
  | "fiscal_tasas"
  | "turismo"
  | "comercio_servicios";

export type VentajaScope = "estatal" | "ccaa" | "local" | "empresa";

export type VentajaSituation =
  | "jubilado_contributivo"
  | "jubilado_pnc"
  | "incapacidad_permanente"
  | "mayor_sin_pension"
  | "prejubilado_60";

export type IncomeTier = "todos" | "pension_minima" | "pnc" | "bajos_ingresos";

export type AgeGroup = "lt60" | "60_64" | "65_74" | "75plus";

export type AccessMethod = "direct_dni" | "prior_application" | "check_income";

export interface VentajaItem {
  id: string;
  title: string;
  category: VentajaCategory;
  scope: VentajaScope;
  ccaaSlug?: string;
  ineCodes?: string[];
  minAge: number;
  situations: VentajaSituation[];
  incomeTier: IncomeTier;
  accessMethod: AccessMethod;
  amountOrDiscount: string;
  summary: string;
  howToClaim: string;
  guidePath?: string;
  validUntil?: string;
  verifiedAt: string;
  sourceLabel: string;
  sourceUrl: string;
  status: "verificada";
}

export interface VentajaPorVerificar {
  id: string;
  title: string;
  reason: string;
  officialCheckUrl: string;
  status: "por_verificar";
}

export interface VentajaDataset {
  version: string;
  lastUpdated: string;
  items: VentajaItem[];
  porVerificar: VentajaPorVerificar[];
}

export interface PostalRangeEntry {
  from: string;
  to: string;
  ineCode: string;
  municipioName: string;
  ccaaSlug: string;
  ccaaName: string;
}

export interface PostalPrefixEntry {
  ccaaSlug: string;
  ccaaName: string;
  provinceName: string;
}

export interface PostalDataset {
  version: string;
  prefixes: Record<string, PostalPrefixEntry>;
  ranges: PostalRangeEntry[];
}

export interface PostalResolution {
  postalCode: string;
  ineCode: string | null;
  municipioName: string | null;
  provinceName: string;
  ccaaSlug: string;
  ccaaName: string;
  isMadridCapital: boolean;
  isComunidadMadrid: boolean;
}
