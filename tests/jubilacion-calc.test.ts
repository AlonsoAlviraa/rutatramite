import { describe, expect, it } from "vitest";
import {
  calculateJubilacion,
  formatEur,
  JUBILACION_2026_CONSTANTS,
} from "@/lib/trabajo/jubilacion-calc";

describe("calculadora orientativa de jubilación (LGSS DT 7.ª y RDL 3/2026)", () => {
  it("aplica correctamente la DT 7.ª para 2025, 2026 y 2027 en el umbral de 65 años", () => {
    const r2025Under = calculateJubilacion({
      retirementYear: 2025,
      yearsContributed: 38,
      monthsContributed: 2,
      delayYears: 0,
      delayMonths: 0,
      children: 0,
      familySituation: "sin_conyuge",
    });
    expect(r2025Under.ordinaryAge).toEqual({
      years: 66,
      months: 8,
      label: "66 años y 8 meses",
    });

    const r2026Exact = calculateJubilacion({
      retirementYear: 2026,
      yearsContributed: 38,
      monthsContributed: 3,
      delayYears: 0,
      delayMonths: 0,
      children: 0,
      familySituation: "sin_conyuge",
    });
    expect(r2026Exact.ordinaryAge).toEqual({
      years: 65,
      months: 0,
      label: "65 años",
    });

    const r2027ShortByOneMonth = calculateJubilacion({
      retirementYear: 2027,
      yearsContributed: 38,
      monthsContributed: 5,
      delayYears: 0,
      delayMonths: 0,
      children: 0,
      familySituation: "sin_conyuge",
    });
    expect(r2027ShortByOneMonth.ordinaryAge).toEqual({
      years: 67,
      months: 0,
      label: "67 años",
    });

    const r2027Exact = calculateJubilacion({
      retirementYear: 2027,
      yearsContributed: 38,
      monthsContributed: 6,
      delayYears: 0,
      delayMonths: 0,
      children: 0,
      familySituation: "sin_conyuge",
    });
    expect(r2027Exact.ordinaryAge).toEqual({
      years: 65,
      months: 0,
      label: "65 años",
    });
  });

  it("evalúa requisito mínimo de 15 años, PNC 2026 y modalidades anticipadas", () => {
    const belowMin = calculateJubilacion({
      retirementYear: 2027,
      yearsContributed: 14,
      monthsContributed: 11,
      delayYears: 3,
      delayMonths: 8,
      children: 2,
      familySituation: "sin_conyuge",
    });
    expect(belowMin.meetsMinimumContributory).toBe(false);
    expect(belowMin.delayedBonusPercent).toBe(0);
    expect(belowMin.genderGapMonthlyEur).toBe(0);
    expect(belowMin.pnc2026).toEqual({
      annualEur: 8803.2,
      monthlyEur: 628.8,
      rentalComplementAnnualEur: 525,
    });

    const involOnly = calculateJubilacion({
      retirementYear: 2026,
      yearsContributed: 33,
      monthsContributed: 6,
      delayYears: 0,
      delayMonths: 0,
      children: 0,
      familySituation: "conyuge_no_a_cargo",
    });
    expect(involOnly.earlyInvoluntary.eligibleByContribution).toBe(true);
    expect(involOnly.earlyVoluntary.eligibleByContribution).toBe(false);

    const volEligible = calculateJubilacion({
      retirementYear: 2027,
      yearsContributed: 39,
      monthsContributed: 0,
      delayYears: 0,
      delayMonths: 0,
      children: 1,
      familySituation: "conyuge_a_cargo",
    });
    expect(volEligible.earlyVoluntary.eligibleByContribution).toBe(true);
    expect(volEligible.earlyVoluntary.minAge.years).toBe(63);
    expect(volEligible.earlyInvoluntary.minAge.years).toBe(61);
  });

  it("aplica el +4 % anual de demora y el +2 % adicional (> 6 meses desde el 2.º año) y brecha de género con tope de 4 hijos", () => {
    const delayUnderOneYear = calculateJubilacion({
      retirementYear: 2026,
      yearsContributed: 30,
      monthsContributed: 0,
      delayYears: 0,
      delayMonths: 9,
      children: 4,
      familySituation: "sin_conyuge",
    });
    expect(delayUnderOneYear.delayedBonusPercent).toBe(0);
    expect(delayUnderOneYear.genderGapMonthlyEur).toBe(147.6);
    expect(delayUnderOneYear.genderGapAnnualEur).toBe(2066.4);

    const delayOneYearEightMonths = calculateJubilacion({
      retirementYear: 2026,
      yearsContributed: 30,
      monthsContributed: 0,
      delayYears: 1,
      delayMonths: 8,
      children: 2,
      familySituation: "sin_conyuge",
    });
    expect(delayOneYearEightMonths.delayedBonusPercent).toBe(4);

    const delayTwoYearsSevenMonths = calculateJubilacion({
      retirementYear: 2026,
      yearsContributed: 30,
      monthsContributed: 0,
      delayYears: 2,
      delayMonths: 7,
      children: 3,
      familySituation: "conyuge_a_cargo",
    });
    expect(delayTwoYearsSevenMonths.delayedBonusPercent).toBe(10);
    expect(delayTwoYearsSevenMonths.minimumPension2026.over65AnnualEur).toBe(17592.4);
    expect(delayTwoYearsSevenMonths.pensionCeiling2026.monthlyEur).toBe(
      JUBILACION_2026_CONSTANTS.MAX_PENSION_MONTHLY_EUR,
    );
    expect(formatEur(3359.6)).toContain("3359,60");
  });
});
