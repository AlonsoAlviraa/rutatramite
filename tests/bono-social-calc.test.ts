import { describe, expect, it } from "vitest";
import {
  BONO_SOCIAL_CONSTANTS,
  evaluateBonoSocial,
} from "@/lib/mayores/bono-social-calc";

describe("comprobador de Bono Social Eléctrico, Térmico y Abono Telefónico", () => {
  it("reconoce consumidor vulnerable severo (57,5 %) y Bono Térmico con PVPC <= 10 kW", () => {
    const res = evaluateBonoSocial({
      contractType: "pvpc",
      powerLimit: "lte_10kw",
      economicProfile: "severo_imv",
      landlineLowIncome: true,
    });
    expect(res.eligible).toBe(true);
    expect(res.tier).toBe("severo");
    expect(res.discountPercent).toBe(57.5);
    expect(res.requiresSwitchToPvpc).toBe(false);
    expect(res.bonoTermicoEligible).toBe(true);
    expect(res.abonoTelefonicoEligible).toBe(true);
    expect(res.validUntil).toBe(BONO_SOCIAL_CONSTANTS.VALID_UNTIL);
  });

  it("reconoce pensión mínima y límite IPREM vulnerable (42,5 %)", () => {
    const resPension = evaluateBonoSocial({
      contractType: "pvpc",
      powerLimit: "lte_10kw",
      economicProfile: "pension_minima",
      landlineLowIncome: false,
    });
    expect(resPension.eligible).toBe(true);
    expect(resPension.tier).toBe("vulnerable");
    expect(resPension.discountPercent).toBe(42.5);
    expect(resPension.requiredDocuments.some((d) => d.includes("pensión mínima"))).toBe(true);

    const resIprem = evaluateBonoSocial({
      contractType: "pvpc",
      powerLimit: "lte_10kw",
      economicProfile: "iprem_vulnerable",
      landlineLowIncome: false,
    });
    expect(resIprem.eligible).toBe(true);
    expect(resIprem.discountPercent).toBe(42.5);
  });

  it("indica cambio a tarifa PVPC cuando el hogar está en mercado libre", () => {
    const res = evaluateBonoSocial({
      contractType: "mercado_libre",
      powerLimit: "lte_10kw",
      economicProfile: "pension_minima",
      landlineLowIncome: true,
    });
    expect(res.eligible).toBe(false);
    expect(res.tier).toBe("pendiente_pvpc");
    expect(res.requiresSwitchToPvpc).toBe(true);
    expect(res.discountPercent).toBe(42.5);
    expect(res.abonoTelefonicoEligible).toBe(true);
  });

  it("rechaza correctamente si la potencia supera 10 kW o supera límites económicos", () => {
    const resPower = evaluateBonoSocial({
      contractType: "pvpc",
      powerLimit: "gt_10kw",
      economicProfile: "pension_minima",
      landlineLowIncome: false,
    });
    expect(resPower.eligible).toBe(false);
    expect(resPower.tier).toBe("no_cumple");
    expect(resPower.discountPercent).toBe(0);
    expect(resPower.bonoTermicoEligible).toBe(false);

    const resIncome = evaluateBonoSocial({
      contractType: "pvpc",
      powerLimit: "lte_10kw",
      economicProfile: "supera_limites",
      landlineLowIncome: false,
    });
    expect(resIncome.eligible).toBe(false);
    expect(resIncome.tier).toBe("no_cumple");
    expect(resIncome.reasons.length).toBeGreaterThanOrEqual(1);
  });
});
