"use client";

import { useId, useRef, useState } from "react";
import { sendMetric } from "@/lib/metrics/events";
import {
  evaluateBonoSocial,
  type BonoSocialResult,
  type ContractType,
  type EconomicProfile,
  type PowerLimitOption,
} from "@/lib/mayores/bono-social-calc";

const CONTRACT_OPTIONS: { value: ContractType; label: string; hint: string }[] = [
  {
    value: "pvpc",
    label: "Tarifa regulada PVPC (con Comercializadora de Referencia)",
    hint: "Requisito imprescindible para aplicar el descuento en la factura.",
  },
  {
    value: "mercado_libre",
    label: "Mercado libre (tarifa fija u otra oferta privada)",
    hint: "La solicitud ante la Comercializadora de Referencia incluye el cambio a PVPC.",
  },
];

const POWER_OPTIONS: { value: PowerLimitOption; label: string }[] = [
  { value: "lte_10kw", label: "Sí, potencia contratada ≤ 10 kW en vivienda habitual" },
  { value: "gt_10kw", label: "No, potencia superior a 10 kW (o segunda residencia)" },
];

const ECONOMIC_OPTIONS: { value: EconomicProfile; label: string; hint: string }[] = [
  {
    value: "pension_minima",
    label: "Pensión mínima de jubilación o incapacidad permanente",
    hint: "Todos los perceptores del hogar cobran cuantía mínima y otros ingresos ≤ 500 €/año.",
  },
  {
    value: "severo_imv",
    label: "Vulnerable severo o perceptor de Ingreso Mínimo Vital (IMV)",
    hint: "Renta ≤ 50 % del umbral vulnerable (descuento reforzado del 57,5 %).",
  },
  {
    value: "iprem_vulnerable",
    label: "Renta familiar ≤ 1,5 × IPREM de 14 pagas o familia numerosa",
    hint: "El límite IPREM se amplía según miembros de la unidad de convivencia y circunstancias especiales.",
  },
  {
    value: "supera_limites",
    label: "Ingresos superiores a los umbrales anteriores",
    hint: "Sin pensión mínima ni renta dentro de los tramos IPREM.",
  },
];

export function ComprobadorBonoSocial() {
  const headingId = useId();
  const landlineId = useId();

  const [contractType, setContractType] = useState<ContractType>("pvpc");
  const [powerLimit, setPowerLimit] = useState<PowerLimitOption>("lte_10kw");
  const [economicProfile, setEconomicProfile] =
    useState<EconomicProfile>("pension_minima");
  const [landlineLowIncome, setLandlineLowIncome] = useState(false);

  const [result, setResult] = useState<BonoSocialResult>(() =>
    evaluateBonoSocial({
      contractType: "pvpc",
      powerLimit: "lte_10kw",
      economicProfile: "pension_minima",
      landlineLowIncome: false,
    })
  );

  const [copyStatus, setCopyStatus] = useState("");
  const copyToggleRef = useRef(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const evaluated = evaluateBonoSocial({
      contractType,
      powerLimit,
      economicProfile,
      landlineLowIncome,
    });
    setResult(evaluated);
    sendMetric("calculator_use");
  }

  async function handleCopySummary() {
    const lines = [
      "Comprobador orientativo Bono Social Eléctrico y Térmico 2026 (RutaTrámite):",
      `- Resultado: ${result.tierLabel} (${result.discountLabel})`,
      `- Vigencia de porcentajes reforzados: hasta el ${result.validUntil}`,
      result.bonoTermicoEligible
        ? "- Bono Social Térmico: automático si tienes el eléctrico activo a 31 de diciembre (mínimo 50 €)."
        : "- Bono Social Térmico: requiere tener activo el Bono Social Eléctrico a 31 de diciembre.",
      result.abonoTelefonicoEligible
        ? "- Abono Social Telefónico: 70 % cuota de alta y 95 % cuota mensual en línea fija individual (≤ 120 % IPREM, ~10.080 €)."
        : "",
      "Guía oficial paso a paso: https://rutatramite.com/mayores/descuentos/bono-social-electrico-pensionistas",
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
    } catch {
      // Silencioso si no hay permiso de portapapeles
    }
    copyToggleRef.current = !copyToggleRef.current;
    setCopyStatus(
      `Resumen copiado (sin guardar tus datos).${copyToggleRef.current ? "\u00A0" : ""}`
    );
  }

  const whatsappText =
    "Comprobador del Bono Social Eléctrico (42,5 % / 57,5 %) y Bono Térmico hasta 31-12-2026 en RutaTrámite: https://rutatramite.com/mayores/descuentos/bono-social-electrico-pensionistas";
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section aria-labelledby={headingId} className="rt-calc-card">
      <div className="mayores-no-print">
        <h2 id={headingId} className="font-display text-xl sm:text-2xl text-mossDark">
          Comprobador orientativo: Bono Social Eléctrico, Térmico y Telefónico (2026)
        </h2>
        <p className="mt-1.5 text-base leading-relaxed text-ink/85">
          Verifica si cumples los requisitos de tarifa PVPC, potencia ≤ 10 kW y tramo económico (pensión mínima o IPREM) vigentes hasta el <strong>31-12-2026</strong>.
        </p>

        <form noValidate onSubmit={handleSubmit} aria-labelledby={headingId} className="mt-5 space-y-6">
          <fieldset className="mayores-fieldset">
            <legend className="mayores-legend">1. Tipo de contrato eléctrico</legend>
            <div className="mayores-radio-group">
              {CONTRACT_OPTIONS.map((opt) => (
                <label key={opt.value} className="mayores-radio-label">
                  <input
                    type="radio"
                    name="contractType"
                    value={opt.value}
                    checked={contractType === opt.value}
                    onChange={() => setContractType(opt.value)}
                    className="mayores-radio-input"
                  />
                  <span>
                    <span className="block font-bold text-ink">{opt.label}</span>
                    <span className="block text-sm text-ink/80">{opt.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mayores-fieldset">
            <legend className="mayores-legend">2. Potencia contratada en vivienda habitual</legend>
            <div className="mayores-radio-group">
              {POWER_OPTIONS.map((opt) => (
                <label key={opt.value} className="mayores-radio-label">
                  <input
                    type="radio"
                    name="powerLimit"
                    value={opt.value}
                    checked={powerLimit === opt.value}
                    onChange={() => setPowerLimit(opt.value)}
                    className="mayores-radio-input"
                  />
                  <span className="font-bold text-ink">{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mayores-fieldset">
            <legend className="mayores-legend">3. Situación económica o pensión</legend>
            <div className="mayores-radio-group">
              {ECONOMIC_OPTIONS.map((opt) => (
                <label key={opt.value} className="mayores-radio-label">
                  <input
                    type="radio"
                    name="economicProfile"
                    value={opt.value}
                    checked={economicProfile === opt.value}
                    onChange={() => setEconomicProfile(opt.value)}
                    className="mayores-radio-input"
                  />
                  <span>
                    <span className="block font-bold text-ink">{opt.label}</span>
                    <span className="block text-sm text-ink/80">{opt.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor={landlineId} className="mayores-radio-label">
              <input
                id={landlineId}
                type="checkbox"
                name="landlineLowIncome"
                checked={landlineLowIncome}
                onChange={(e) => setLandlineLowIncome(e.target.checked)}
                className="mayores-radio-input"
              />
              <span>
                <span className="block font-bold text-ink">
                  Comprobar también Abono Social de telefonía fija
                </span>
                <span className="block text-sm text-ink/80">
                  Soy pensionista con renta familiar ≤ 120 % del IPREM (~10.080 €/año) y tengo línea fija individual (sin paquete de fibra/móvil).
                </span>
              </span>
            </label>
          </div>

          <div>
            <button type="submit" className="mayores-btn">
              Comprobar mi derecho
            </button>
          </div>
        </form>
      </div>

      <div
        role="status"
        aria-live="polite"
        className="mayores-print-card mt-6 rounded-xl border border-sand bg-mist/60 p-5"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              result.eligible
                ? "mayores-badge"
                : result.requiresSwitchToPvpc
                  ? "mayores-badge mayores-badge--alert"
                  : "mayores-badge mayores-badge--income"
            }
          >
            {result.tierLabel}
          </span>
          <span className="mayores-badge mayores-badge--alert">
            Prórroga vigente hasta el {result.validUntil}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl text-mossDark">
          {result.summaryMessage}
        </h3>

        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm sm:text-base text-ink">
          {result.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
          {result.abonoTelefonicoEligible && (
            <li>
              <strong>Abono Social Telefónico (Movistar Servicio Universal):</strong>{" "}
              70 % de rebaja en cuota de alta y 95 % en la cuota mensual de línea fija individual (≤ 120 % IPREM, ~10.080 €).
            </li>
          )}
        </ul>

        {result.requiredDocuments.length > 0 && (
          <div className="mt-4 rounded-lg border border-sand bg-white p-4">
            <p className="font-bold text-mossDark">Documentación habitual ante la Comercializadora de Referencia (COR)</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">
              {result.requiredDocuments.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mayores-no-print mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            sendMetric("print_summary");
            window.print();
          }}
          className="mayores-btn mayores-btn--secondary"
        >
          Imprimir resumen en A4
        </button>
        <button
          type="button"
          onClick={handleCopySummary}
          className="mayores-btn mayores-btn--secondary"
        >
          Copiar resumen
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sendMetric("whatsapp_share")}
          className="mayores-btn mayores-btn--secondary"
        >
          Compartir por WhatsApp
        </a>
        <span role="status" aria-live="polite" className="text-sm font-semibold text-mossDark">
          {copyStatus}
        </span>
      </div>
    </section>
  );
}
