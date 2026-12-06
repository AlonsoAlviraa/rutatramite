/**
 * Comprobador orientativo del Bono Social Eléctrico, Bono Social Térmico y
 * Abono Social Telefónico para pensionistas y hogares.
 *
 * Cifras fundamentadas exclusivamente en:
 * - src/lib/mayores/guias.ts (bono-social-electrico-pensionistas)
 * - data/ventajas/ventajas.json (bono-social-electrico-vulnerable, severo, termico, abono-social-telefonica-movistar)
 */

export type ContractType = "pvpc" | "mercado_libre";
export type PowerLimitOption = "lte_10kw" | "gt_10kw";
export type EconomicProfile =
  | "pension_minima"
  | "severo_imv"
  | "iprem_vulnerable"
  | "supera_limites";

export interface BonoSocialInput {
  contractType: ContractType;
  powerLimit: PowerLimitOption;
  economicProfile: EconomicProfile;
  landlineLowIncome: boolean;
}

export type BonoSocialTier =
  | "severo"
  | "vulnerable"
  | "pendiente_pvpc"
  | "no_cumple";

export interface BonoSocialResult {
  eligible: boolean;
  tier: BonoSocialTier;
  tierLabel: string;
  discountPercent: 57.5 | 42.5 | 0;
  discountLabel: string;
  requiresSwitchToPvpc: boolean;
  bonoTermicoEligible: boolean;
  abonoTelefonicoEligible: boolean;
  validUntil: "2026-12-31";
  summaryMessage: string;
  reasons: string[];
  requiredDocuments: string[];
}

export const BONO_SOCIAL_CONSTANTS = {
  VULNERABLE_DISCOUNT_PERCENT: 42.5,
  SEVERO_DISCOUNT_PERCENT: 57.5,
  MAX_POWER_KW: 10,
  PENSION_MINIMA_OTHER_INCOME_MAX_EUR: 500,
  BONO_TERMICO_MIN_EUR: 50,
  ABONO_TELEFONICO_ALTA_PERCENT: 70,
  ABONO_TELEFONICO_CUOTA_PERCENT: 95,
  ABONO_TELEFONICO_IPREM_PERCENT: 120,
  ABONO_TELEFONICO_APPROX_EUR: 10080,
  VALID_UNTIL: "2026-12-31",
} as const;

const REQUIRED_DOCS_BASE = [
  "Contrato eléctrico PVPC en vivienda habitual a nombre de persona física y potencia ≤ 10 kW.",
  "Copia del DNI del titular y de todos los miembros mayores de 14 años del hogar.",
  "Certificado de empadronamiento en vigor o libro de familia si conviven más personas.",
];

export function evaluateBonoSocial(input: BonoSocialInput): BonoSocialResult {
  const reasons: string[] = [];
  const abonoTelefonicoEligible = Boolean(input.landlineLowIncome);

  if (input.powerLimit === "gt_10kw") {
    reasons.push(
      "La potencia contratada supera los 10 kW: el Bono Social Eléctrico exige potencia igual o inferior a 10 kW en tu vivienda habitual."
    );
  }

  if (input.economicProfile === "supera_limites") {
    reasons.push(
      "Sin pensión mínima (con otros ingresos ≤ 500 €/año) y por encima de los límites IPREM vigentes (1,5 × IPREM de 14 pagas, ampliable según miembros del hogar) no se cumplen los requisitos económicos."
    );
  }

  const meetsPower = input.powerLimit === "lte_10kw";
  const meetsEconomy = input.economicProfile !== "supera_limites";
  const isSevero = input.economicProfile === "severo_imv";
  const expectedDiscount: 57.5 | 42.5 = isSevero ? 57.5 : 42.5;
  const expectedLabel = isSevero ? "57,5 %" : "42,5 %";

  if (!meetsPower || !meetsEconomy) {
    return {
      eligible: false,
      tier: "no_cumple",
      tierLabel: "No cumple requisitos actuales",
      discountPercent: 0,
      discountLabel: "0 %",
      requiresSwitchToPvpc: false,
      bonoTermicoEligible: false,
      abonoTelefonicoEligible,
      validUntil: "2026-12-31",
      summaryMessage:
        "Según los datos indicados, ahora mismo no cumples las condiciones del Bono Social Eléctrico.",
      reasons,
      requiredDocuments: [],
    };
  }

  if (input.contractType === "mercado_libre") {
    reasons.push(
      `Cumples potencia (≤ 10 kW) y perfil económico para un descuento del ${expectedLabel}, pero el Bono Social solo se aplica en tarifa regulada PVPC con una Comercializadora de Referencia (COR).`
    );
    reasons.push(
      "La propia solicitud ante una Comercializadora de Referencia incluye el cambio desde el mercado libre a tarifa PVPC."
    );
    return {
      eligible: false,
      tier: "pendiente_pvpc",
      tierLabel: `Apto al pasar a PVPC (${expectedLabel})`,
      discountPercent: expectedDiscount,
      discountLabel: expectedLabel,
      requiresSwitchToPvpc: true,
      bonoTermicoEligible: true,
      abonoTelefonicoEligible,
      validUntil: "2026-12-31",
      summaryMessage: `Puedes obtener el ${expectedLabel} de descuento si solicitas el cambio a tarifa regulada PVPC ante una Comercializadora de Referencia (COR).`,
      reasons,
      requiredDocuments: [
        ...REQUIRED_DOCS_BASE,
        input.economicProfile === "pension_minima"
          ? "Certificado de pensión mínima de la Seguridad Social (y acreditar otros ingresos ≤ 500 €/año)."
          : "Comprobación fiscal de renta ante la Comercializadora de Referencia (o acreditación de familia numerosa / IMV).",
      ],
    };
  }

  if (isSevero) {
    reasons.push(
      "Cumples los criterios de consumidor vulnerable severo (renta ≤ 50 % del umbral vulnerable o situación severa equivalente) en tarifa PVPC ≤ 10 kW."
    );
  } else if (input.economicProfile === "pension_minima") {
    reasons.push(
      "Cumples la vía específica de pensión mínima de jubilación o incapacidad permanente (con otros ingresos ≤ 500 €/año) en tarifa PVPC ≤ 10 kW."
    );
  } else {
    reasons.push(
      "Cumples la vía general de renta (≤ 1,5 × IPREM de 14 pagas, ampliable según miembros del hogar, o familia numerosa) en tarifa PVPC ≤ 10 kW."
    );
  }

  reasons.push(
    "Vigencia de los porcentajes reforzados confirmada hasta el 31 de diciembre de 2026 (salvo nueva prórroga en el BOE)."
  );
  reasons.push(
    "Si mantienes activo el Bono Social Eléctrico a 31 de diciembre, percibirás automáticamente el Bono Social Térmico del año siguiente (pago único anual mínimo de 50 €, mayor en zonas climáticas frías)."
  );

  return {
    eligible: true,
    tier: isSevero ? "severo" : "vulnerable",
    tierLabel: isSevero ? "Consumidor vulnerable severo" : "Consumidor vulnerable",
    discountPercent: expectedDiscount,
    discountLabel: expectedLabel,
    requiresSwitchToPvpc: false,
    bonoTermicoEligible: true,
    abonoTelefonicoEligible,
    validUntil: "2026-12-31",
    summaryMessage: `Cumples requisitos orientativos para el Bono Social Eléctrico del ${expectedLabel} en factura PVPC hasta el 31-12-2026, más el Bono Social Térmico automático (≥ 50 €).`,
    reasons,
    requiredDocuments: [
      ...REQUIRED_DOCS_BASE,
      input.economicProfile === "pension_minima"
        ? "Certificado de pensión mínima de la Seguridad Social."
        : "Comprobación fiscal de renta ante la Comercializadora de Referencia (o título de familia numerosa / IMV).",
    ],
  };
}
