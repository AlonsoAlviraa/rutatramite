/**
 * Cálculo orientativo de edad ordinaria, jubilación anticipada, demorada,
 * complemento de brecha de género y topes 2026.
 *
 * Cifras fundamentadas exclusivamente en:
 * - LGSS (BOE-A-2015-11724): DT 7.ª, arts. 58, 60, 207, 208, 210.2, 363, 369
 * - Real Decreto-ley 3/2026 (revalorización 2026 y cuantías mínimas/máximas)
 * - Real Decreto 241/2026 (BOE-A-2026-6977), art. 21 (PNC 2026 y alquiler)
 */

export type RetirementYear = 2025 | 2026 | 2027;

export type FamilySituation =
  | "conyuge_a_cargo"
  | "sin_conyuge"
  | "conyuge_no_a_cargo";

export interface JubilacionInput {
  retirementYear: RetirementYear;
  yearsContributed: number;
  monthsContributed: number;
  delayYears: number;
  delayMonths: number;
  children: 0 | 1 | 2 | 3 | 4;
  familySituation: FamilySituation;
}

export interface AgeSpec {
  years: number;
  months: number;
  label: string;
}

export interface JubilacionResult {
  retirementYear: RetirementYear;
  totalContributedMonths: number;
  contributedLabel: string;
  meetsMinimumContributory: boolean;
  ordinaryAge: AgeSpec;
  thresholdFor65: AgeSpec;
  earlyVoluntary: {
    eligibleByContribution: boolean;
    minAge: AgeSpec;
    requiredYears: 35;
    maxAdvanceYears: 2;
  };
  earlyInvoluntary: {
    eligibleByContribution: boolean;
    minAge: AgeSpec;
    requiredYears: 33;
    maxAdvanceYears: 4;
  };
  delayedBonusPercent: number;
  delayedBreakdown: string;
  genderGapMonthlyEur: number;
  genderGapAnnualEur: number;
  pensionCeiling2026: {
    monthlyEur: number;
    annualEur: number;
  };
  minimumPension2026: {
    over65AnnualEur: number;
    over65MonthlyEur: number;
    under65AnnualEur: number;
    under65MonthlyEur: number;
    incomeLimitAnnualEur: number;
    situationLabel: string;
  };
  pnc2026: {
    annualEur: number;
    monthlyEur: number;
    rentalComplementAnnualEur: number;
  };
  applicationWindow: string;
  revaluation2026Percent: number;
}

export const JUBILACION_2026_CONSTANTS = {
  REVALUACION_2026_PERCENT: 2.7,
  MAX_PENSION_MONTHLY_EUR: 3359.6,
  MAX_PENSION_ANNUAL_EUR: 47034.4,
  GENDER_GAP_PER_CHILD_MONTHLY_EUR: 36.9,
  GENDER_GAP_MAX_CHILDREN: 4,
  GENDER_GAP_MAX_MONTHLY_EUR: 147.6,
  PAGAS_POR_ANO: 14,
  MIN_CONTRIBUTORY_YEARS: 15,
  EARLY_VOLUNTARY_YEARS: 35,
  EARLY_INVOLUNTARY_YEARS: 33,
  DELAY_BONUS_PER_YEAR_PERCENT: 4,
  DELAY_BONUS_HALF_YEAR_PERCENT: 2,
  PNC_ANNUAL_EUR: 8803.2,
  PNC_MONTHLY_EUR: 628.8,
  PNC_RENTAL_COMPLEMENT_ANNUAL_EUR: 525,
} as const;

const DT7_RULES: Record<
  RetirementYear,
  { thresholdMonths: number; thresholdLabel: string; reducedAge: AgeSpec }
> = {
  2025: {
    thresholdMonths: 38 * 12 + 3,
    thresholdLabel: "38 años y 3 meses",
    reducedAge: { years: 66, months: 8, label: "66 años y 8 meses" },
  },
  2026: {
    thresholdMonths: 38 * 12 + 3,
    thresholdLabel: "38 años y 3 meses",
    reducedAge: { years: 66, months: 10, label: "66 años y 10 meses" },
  },
  2027: {
    thresholdMonths: 38 * 12 + 6,
    thresholdLabel: "38 años y 6 meses",
    reducedAge: { years: 67, months: 0, label: "67 años" },
  },
};

const MINIMUMS_2026: Record<
  FamilySituation,
  {
    label: string;
    over65AnnualEur: number;
    under65AnnualEur: number;
    incomeLimitAnnualEur: number;
  }
> = {
  conyuge_a_cargo: {
    label: "Con cónyuge a cargo",
    over65AnnualEur: 17592.4,
    under65AnnualEur: 17592.4,
    incomeLimitAnnualEur: 11013.0,
  },
  sin_conyuge: {
    label: "Sin cónyuge (unipersonal)",
    over65AnnualEur: 13106.8,
    under65AnnualEur: 12262.6,
    incomeLimitAnnualEur: 9442.0,
  },
  conyuge_no_a_cargo: {
    label: "Con cónyuge no a cargo",
    over65AnnualEur: 12441.8,
    under65AnnualEur: 11590.6,
    incomeLimitAnnualEur: 9442.0,
  },
};

function formatAge(years: number, months: number): AgeSpec {
  const label =
    months === 0
      ? `${years} años`
      : `${years} años y ${months} ${months === 1 ? "mes" : "meses"}`;
  return { years, months, label };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function formatEur(amount: number): string {
  return (
    amount.toLocaleString("es-ES", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " €"
  );
}

export function calculateJubilacion(input: JubilacionInput): JubilacionResult {
  const safeYears = Math.max(0, Math.min(65, Math.trunc(input.yearsContributed)));
  const safeMonths = Math.max(0, Math.min(11, Math.trunc(input.monthsContributed)));
  const totalContributedMonths = safeYears * 12 + safeMonths;
  const contributedLabel = formatAge(safeYears, safeMonths).label;

  const rule = DT7_RULES[input.retirementYear];
  const meetsMinimumContributory =
    totalContributedMonths >= JUBILACION_2026_CONSTANTS.MIN_CONTRIBUTORY_YEARS * 12;

  const ordinaryAge: AgeSpec =
    totalContributedMonths >= rule.thresholdMonths
      ? formatAge(65, 0)
      : rule.reducedAge;

  const thresholdFor65: AgeSpec = {
    years: Math.floor(rule.thresholdMonths / 12),
    months: rule.thresholdMonths % 12,
    label: rule.thresholdLabel,
  };

  const earlyVoluntary = {
    eligibleByContribution:
      totalContributedMonths >= JUBILACION_2026_CONSTANTS.EARLY_VOLUNTARY_YEARS * 12,
    minAge: formatAge(ordinaryAge.years - 2, ordinaryAge.months),
    requiredYears: 35 as const,
    maxAdvanceYears: 2 as const,
  };

  const earlyInvoluntary = {
    eligibleByContribution:
      totalContributedMonths >= JUBILACION_2026_CONSTANTS.EARLY_INVOLUNTARY_YEARS * 12,
    minAge: formatAge(ordinaryAge.years - 4, ordinaryAge.months),
    requiredYears: 33 as const,
    maxAdvanceYears: 4 as const,
  };

  const safeDelayYears = Math.max(0, Math.min(15, Math.trunc(input.delayYears)));
  const safeDelayMonths = Math.max(0, Math.min(11, Math.trunc(input.delayMonths)));

  let delayedBonusPercent = 0;
  let delayedBreakdown = "Sin demora adicional.";
  if (!meetsMinimumContributory && (safeDelayYears > 0 || safeDelayMonths > 0)) {
    delayedBreakdown =
      "Requiere tener al menos 15 años cotizados al cumplir la edad ordinaria (art. 210.2 LGSS).";
  } else if (safeDelayYears > 0 || safeDelayMonths > 0) {
    const yearBonus =
      safeDelayYears * JUBILACION_2026_CONSTANTS.DELAY_BONUS_PER_YEAR_PERCENT;
    // Art. 210.2 LGSS (RDL 11/2024): desde el segundo año completo, > 6 meses suma +2 %.
    const extraHalfBonus =
      safeDelayYears >= 2 && safeDelayMonths > 6
        ? JUBILACION_2026_CONSTANTS.DELAY_BONUS_HALF_YEAR_PERCENT
        : 0;
    delayedBonusPercent = yearBonus + extraHalfBonus;
    if (safeDelayYears === 0) {
      delayedBreakdown =
        "Con menos de 1 año completo de demora no se aplica el +4 % anual del art. 210.2 LGSS.";
    } else if (extraHalfBonus > 0) {
      delayedBreakdown = `${safeDelayYears} años completos (${yearBonus} %) + ${safeDelayMonths} meses tras el 2.º año (+2 %) = +${delayedBonusPercent} % adicional sobre la pensión.`;
    } else {
      delayedBreakdown = `${safeDelayYears} ${safeDelayYears === 1 ? "año completo" : "años completos"} × 4 % = +${delayedBonusPercent} % adicional sobre la pensión.`;
    }
  }

  const cappedChildren = Math.max(
    0,
    Math.min(JUBILACION_2026_CONSTANTS.GENDER_GAP_MAX_CHILDREN, Math.trunc(input.children))
  );
  const genderGapMonthlyEur = meetsMinimumContributory
    ? round2(cappedChildren * JUBILACION_2026_CONSTANTS.GENDER_GAP_PER_CHILD_MONTHLY_EUR)
    : 0;
  const genderGapAnnualEur = round2(
    genderGapMonthlyEur * JUBILACION_2026_CONSTANTS.PAGAS_POR_ANO
  );

  const minMeta = MINIMUMS_2026[input.familySituation];

  return {
    retirementYear: input.retirementYear,
    totalContributedMonths,
    contributedLabel,
    meetsMinimumContributory,
    ordinaryAge,
    thresholdFor65,
    earlyVoluntary,
    earlyInvoluntary,
    delayedBonusPercent,
    delayedBreakdown,
    genderGapMonthlyEur,
    genderGapAnnualEur,
    pensionCeiling2026: {
      monthlyEur: JUBILACION_2026_CONSTANTS.MAX_PENSION_MONTHLY_EUR,
      annualEur: JUBILACION_2026_CONSTANTS.MAX_PENSION_ANNUAL_EUR,
    },
    minimumPension2026: {
      over65AnnualEur: minMeta.over65AnnualEur,
      over65MonthlyEur: round2(minMeta.over65AnnualEur / 14),
      under65AnnualEur: minMeta.under65AnnualEur,
      under65MonthlyEur: round2(minMeta.under65AnnualEur / 14),
      incomeLimitAnnualEur: minMeta.incomeLimitAnnualEur,
      situationLabel: minMeta.label,
    },
    pnc2026: {
      annualEur: JUBILACION_2026_CONSTANTS.PNC_ANNUAL_EUR,
      monthlyEur: JUBILACION_2026_CONSTANTS.PNC_MONTHLY_EUR,
      rentalComplementAnnualEur: JUBILACION_2026_CONSTANTS.PNC_RENTAL_COMPLEMENT_ANNUAL_EUR,
    },
    applicationWindow:
      "Dentro de los 3 meses anteriores o posteriores a la fecha en que dejas de trabajar (retroactividad máxima de 3 meses si se pide después).",
    revaluation2026Percent: JUBILACION_2026_CONSTANTS.REVALUACION_2026_PERCENT,
  };
}
