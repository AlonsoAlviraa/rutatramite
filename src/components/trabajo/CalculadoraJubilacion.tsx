"use client";

import { useId, useRef, useState } from "react";
import { sendMetric } from "@/lib/metrics/events";
import {
  calculateJubilacion,
  formatEur,
  type FamilySituation,
  type JubilacionResult,
  type RetirementYear,
} from "@/lib/trabajo/jubilacion-calc";

const YEAR_OPTIONS: { value: RetirementYear; label: string; hint: string }[] = [
  { value: 2025, label: "2025", hint: "65 años con 38 años y 3 meses; 66 años y 8 meses con menos." },
  { value: 2026, label: "2026", hint: "65 años con 38 años y 3 meses; 66 años y 10 meses con menos." },
  { value: 2027, label: "2027 o posterior", hint: "65 años con 38 años y 6 meses; 67 años con menos." },
];

const FAMILY_OPTIONS: { value: FamilySituation; label: string }[] = [
  { value: "sin_conyuge", label: "Sin cónyuge (unipersonal)" },
  { value: "conyuge_a_cargo", label: "Con cónyuge a cargo" },
  { value: "conyuge_no_a_cargo", label: "Con cónyuge no a cargo" },
];

const CHILDREN_OPTIONS: { value: 0 | 1 | 2 | 3 | 4; label: string }[] = [
  { value: 0, label: "0 hijos" },
  { value: 1, label: "1 hijo (36,90 €/mes)" },
  { value: 2, label: "2 hijos (73,80 €/mes)" },
  { value: 3, label: "3 hijos (110,70 €/mes)" },
  { value: 4, label: "4 o más (147,60 €/mes)" },
];

type NumericField = "yearsContributed" | "monthsContributed" | "delayYears" | "delayMonths";

function validateNumericField(field: NumericField, raw: string): string {
  const trimmed = raw.trim();
  if (field === "yearsContributed" && trimmed === "") {
    return "Introduce los años cotizados (entre 0 y 65).";
  }
  if (trimmed === "") return "";
  if (!/^\d+$/.test(trimmed)) {
    return "Usa solo cifras enteras sin puntos ni letras.";
  }
  const num = Number(trimmed);
  if (field === "yearsContributed" && (num < 0 || num > 65)) {
    return "Los años cotizados deben estar entre 0 y 65.";
  }
  if (field === "monthsContributed" && (num < 0 || num > 11)) {
    return "Los meses adicionales deben estar entre 0 y 11.";
  }
  if (field === "delayYears" && (num < 0 || num > 15)) {
    return "Los años completos de demora deben estar entre 0 y 15.";
  }
  if (field === "delayMonths" && (num < 0 || num > 11)) {
    return "Los meses adicionales de demora deben estar entre 0 y 11.";
  }
  return "";
}

export function CalculadoraJubilacion() {
  const headingId = useId();
  const yearsId = useId();
  const yearsHintId = useId();
  const yearsErrorId = useId();
  const monthsId = useId();
  const monthsHintId = useId();
  const monthsErrorId = useId();
  const delayYearsId = useId();
  const delayYearsHintId = useId();
  const delayYearsErrorId = useId();
  const delayMonthsId = useId();
  const delayMonthsHintId = useId();
  const delayMonthsErrorId = useId();

  const [retirementYear, setRetirementYear] = useState<RetirementYear>(2026);
  const [yearsContributed, setYearsContributed] = useState("38");
  const [monthsContributed, setMonthsContributed] = useState("3");
  const [familySituation, setFamilySituation] = useState<FamilySituation>("sin_conyuge");
  const [children, setChildren] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [delayYears, setDelayYears] = useState("0");
  const [delayMonths, setDelayMonths] = useState("0");

  const [errors, setErrors] = useState<Record<NumericField, string>>({
    yearsContributed: "",
    monthsContributed: "",
    delayYears: "",
    delayMonths: "",
  });

  const [result, setResult] = useState<JubilacionResult>(() =>
    calculateJubilacion({
      retirementYear: 2026,
      yearsContributed: 38,
      monthsContributed: 3,
      delayYears: 0,
      delayMonths: 0,
      children: 0,
      familySituation: "sin_conyuge",
    })
  );
  const [copyStatus, setCopyStatus] = useState("");
  const copyToggleRef = useRef(false);

  const yearsRef = useRef<HTMLInputElement>(null);
  const monthsRef = useRef<HTMLInputElement>(null);
  const delayYearsRef = useRef<HTMLInputElement>(null);
  const delayMonthsRef = useRef<HTMLInputElement>(null);

  function syncFieldBlur(
    field: NumericField,
    value: string,
    el: HTMLInputElement | null
  ) {
    const msg = validateNumericField(field, value);
    if (el) el.setCustomValidity(msg);
    setErrors((prev) => ({ ...prev, [field]: msg }));
  }

  function handleNumericChange(
    field: NumericField,
    raw: string,
    setter: (val: string) => void,
    el: HTMLInputElement | null
  ) {
    const cleaned = raw.replace(/[^\d]/g, "").slice(0, 2);
    setter(cleaned);
    if (el) el.setCustomValidity("");
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: Record<NumericField, string> = {
      yearsContributed: validateNumericField("yearsContributed", yearsContributed),
      monthsContributed: validateNumericField("monthsContributed", monthsContributed),
      delayYears: validateNumericField("delayYears", delayYears),
      delayMonths: validateNumericField("delayMonths", delayMonths),
    };

    const refMap: Record<NumericField, React.RefObject<HTMLInputElement | null>> = {
      yearsContributed: yearsRef,
      monthsContributed: monthsRef,
      delayYears: delayYearsRef,
      delayMonths: delayMonthsRef,
    };

    (Object.keys(nextErrors) as NumericField[]).forEach((k) => {
      refMap[k].current?.setCustomValidity(nextErrors[k]);
    });

    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as NumericField[]).find(
      (k) => nextErrors[k] !== ""
    );
    if (firstInvalid) {
      refMap[firstInvalid].current?.focus();
      return;
    }

    const computed = calculateJubilacion({
      retirementYear,
      yearsContributed: Number(yearsContributed || "0"),
      monthsContributed: Number(monthsContributed || "0"),
      delayYears: Number(delayYears || "0"),
      delayMonths: Number(delayMonths || "0"),
      children,
      familySituation,
    });
    setResult(computed);
    sendMetric("calculator_use");
  }

  async function handleCopySummary() {
    const lines = [
      `Orientación oficial de jubilación (${result.retirementYear}) — RutaTrámite:`,
      `- Edad ordinaria aplicable (DT 7.ª LGSS): ${result.ordinaryAge.label}`,
      result.meetsMinimumContributory
        ? `- Cumple el mínimo contributivo (15 años; requiere 2 en los últimos 15 años).`
        : `- Menos de 15 años cotizados: consultar Pensión No Contributiva 2026 (${formatEur(result.pnc2026.annualEur)}/año).`,
      `- Jubilación anticipada voluntaria (35 años cotizados): desde ${result.earlyVoluntary.minAge.label} (${result.earlyVoluntary.eligibleByContribution ? "cumple cotización" : "no alcanza 35 años"})`,
      `- Jubilación anticipada involuntaria (33 años cotizados): desde ${result.earlyInvoluntary.minAge.label} (${result.earlyInvoluntary.eligibleByContribution ? "cumple cotización" : "no alcanza 33 años"})`,
      `- Complemento de demora (art. 210.2 LGSS): +${result.delayedBonusPercent} %`,
      `- Complemento brecha de género (art. 60 LGSS): ${formatEur(result.genderGapMonthlyEur)}/mes`,
      `- Pensión máxima 2026: ${formatEur(result.pensionCeiling2026.monthlyEur)}/mes (${formatEur(result.pensionCeiling2026.annualEur)}/año)`,
      "Simulador oficial del INSS y guía completa: https://rutatramite.com/trabajo/como-pedir-la-jubilacion",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
    } catch {
      // Silencioso en entornos sin permiso de portapapeles
    }
    copyToggleRef.current = !copyToggleRef.current;
    setCopyStatus(
      `Resumen copiado al portapapeles (sin datos personales).${copyToggleRef.current ? "\u00A0" : ""}`
    );
  }

  const whatsappText = `He comprobado mi edad ordinaria de jubilación (${result.ordinaryAge.label}) y las cuantías BOE 2026 en RutaTrámite: https://rutatramite.com/trabajo/como-pedir-la-jubilacion`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section aria-labelledby={headingId} className="rt-calc-card">
      <div className="mayores-no-print">
        <h2 id={headingId} className="font-display text-xl sm:text-2xl text-mossDark">
          Calculadora de edad, demora y topes de jubilación (LGSS / BOE 2026)
        </h2>
        <p className="mt-1.5 text-base leading-relaxed text-ink/85">
          Comprueba tu edad ordinaria según la disposición transitoria 7.ª de la LGSS, el acceso a jubilación anticipada, el complemento por demora (art. 210.2), la brecha de género (art. 60) y las cuantías mínimas y máxima de 2026. Todo ocurre en tu navegador.
        </p>

        <form noValidate onSubmit={handleSubmit} aria-labelledby={headingId} className="mt-5 space-y-6">
          <fieldset className="mayores-fieldset">
            <legend className="mayores-legend">1. Año previsto de jubilación</legend>
            <div className="mayores-radio-group">
              {YEAR_OPTIONS.map((opt) => (
                <label key={opt.value} className="mayores-radio-label">
                  <input
                    type="radio"
                    name="retirementYear"
                    value={opt.value}
                    checked={retirementYear === opt.value}
                    onChange={() => setRetirementYear(opt.value)}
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
            <legend className="mayores-legend">2. Cotización total acumulada</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={yearsId} className="block font-semibold text-ink">
                  Años cotizados <span aria-hidden="true">*</span>
                </label>
                <span id={yearsHintId} className="block text-sm text-ink/80">
                  Cifra entera de 0 a 65 años (sin pagas extra).
                </span>
                <input
                  ref={yearsRef}
                  id={yearsId}
                  name="yearsContributed"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="next"
                  required
                  value={yearsContributed}
                  aria-invalid={errors.yearsContributed ? "true" : "false"}
                  aria-describedby={
                    errors.yearsContributed ? `${yearsHintId} ${yearsErrorId}` : yearsHintId
                  }
                  onChange={(e) =>
                    handleNumericChange(
                      "yearsContributed",
                      e.target.value,
                      setYearsContributed,
                      yearsRef.current
                    )
                  }
                  onBlur={() =>
                    syncFieldBlur("yearsContributed", yearsContributed, yearsRef.current)
                  }
                  className="rt-calc-input mt-1.5"
                />
                <span id={yearsErrorId} className="rt-calc-error">
                  {errors.yearsContributed}
                </span>
              </div>

              <div>
                <label htmlFor={monthsId} className="block font-semibold text-ink">
                  Meses adicionales (0 a 11)
                </label>
                <span id={monthsHintId} className="block text-sm text-ink/80">
                  Importante si estás cerca de 38 años y 3 o 6 meses.
                </span>
                <input
                  ref={monthsRef}
                  id={monthsId}
                  name="monthsContributed"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="next"
                  value={monthsContributed}
                  aria-invalid={errors.monthsContributed ? "true" : "false"}
                  aria-describedby={
                    errors.monthsContributed ? `${monthsHintId} ${monthsErrorId}` : monthsHintId
                  }
                  onChange={(e) =>
                    handleNumericChange(
                      "monthsContributed",
                      e.target.value,
                      setMonthsContributed,
                      monthsRef.current
                    )
                  }
                  onBlur={() =>
                    syncFieldBlur("monthsContributed", monthsContributed, monthsRef.current)
                  }
                  className="rt-calc-input mt-1.5"
                />
                <span id={monthsErrorId} className="rt-calc-error">
                  {errors.monthsContributed}
                </span>
              </div>
            </div>
          </fieldset>

          <fieldset className="mayores-fieldset">
            <legend className="mayores-legend">
              3. Situación familiar (para cuantías mínimas 2026)
            </legend>
            <div className="mayores-radio-group">
              {FAMILY_OPTIONS.map((opt) => (
                <label key={opt.value} className="mayores-radio-label">
                  <input
                    type="radio"
                    name="familySituation"
                    value={opt.value}
                    checked={familySituation === opt.value}
                    onChange={() => setFamilySituation(opt.value)}
                    className="mayores-radio-input"
                  />
                  <span className="font-bold text-ink">{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mayores-fieldset">
            <legend className="mayores-legend">
              4. Hijos para el complemento de brecha de género (art. 60 LGSS)
            </legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {CHILDREN_OPTIONS.map((opt) => (
                <label key={opt.value} className="mayores-radio-label">
                  <input
                    type="radio"
                    name="children"
                    value={opt.value}
                    checked={children === opt.value}
                    onChange={() => setChildren(opt.value)}
                    className="mayores-radio-input"
                  />
                  <span className="font-semibold text-ink">{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mayores-fieldset">
            <legend className="mayores-legend">
              5. Jubilación demorada tras tu edad ordinaria (opcional, art. 210.2 LGSS)
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={delayYearsId} className="block font-semibold text-ink">
                  Años completos retrasados (0 a 15)
                </label>
                <span id={delayYearsHintId} className="block text-sm text-ink/80">
                  Suma +4 % por cada año completo cotizado tras tu edad ordinaria.
                </span>
                <input
                  ref={delayYearsRef}
                  id={delayYearsId}
                  name="delayYears"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="next"
                  value={delayYears}
                  aria-invalid={errors.delayYears ? "true" : "false"}
                  aria-describedby={
                    errors.delayYears ? `${delayYearsHintId} ${delayYearsErrorId}` : delayYearsHintId
                  }
                  onChange={(e) =>
                    handleNumericChange(
                      "delayYears",
                      e.target.value,
                      setDelayYears,
                      delayYearsRef.current
                    )
                  }
                  onBlur={() => syncFieldBlur("delayYears", delayYears, delayYearsRef.current)}
                  className="rt-calc-input mt-1.5"
                />
                <span id={delayYearsErrorId} className="rt-calc-error">
                  {errors.delayYears}
                </span>
              </div>

              <div>
                <label htmlFor={delayMonthsId} className="block font-semibold text-ink">
                  Meses extra de demora (0 a 11)
                </label>
                <span id={delayMonthsHintId} className="block text-sm text-ink/80">
                  A partir del 2.º año completo, más de 6 meses suman un +2 %.
                </span>
                <input
                  ref={delayMonthsRef}
                  id={delayMonthsId}
                  name="delayMonths"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  enterKeyHint="done"
                  value={delayMonths}
                  aria-invalid={errors.delayMonths ? "true" : "false"}
                  aria-describedby={
                    errors.delayMonths
                      ? `${delayMonthsHintId} ${delayMonthsErrorId}`
                      : delayMonthsHintId
                  }
                  onChange={(e) =>
                    handleNumericChange(
                      "delayMonths",
                      e.target.value,
                      setDelayMonths,
                      delayMonthsRef.current
                    )
                  }
                  onBlur={() => syncFieldBlur("delayMonths", delayMonths, delayMonthsRef.current)}
                  className="rt-calc-input mt-1.5"
                />
                <span id={delayMonthsErrorId} className="rt-calc-error">
                  {errors.delayMonths}
                </span>
              </div>
            </div>
          </fieldset>

          <div>
            <button type="submit" className="mayores-btn">
              Calcular orientación oficial
            </button>
          </div>
        </form>
      </div>

      {/* Región de resultados con role="status" / aria-live="polite" */}
      <div
        role="status"
        aria-live="polite"
        className="mayores-print-card mt-6 rounded-xl border border-sand bg-mist/60 p-5"
      >
        <h3 className="font-display text-xl text-mossDark">
          Resultado orientativo para {result.retirementYear} ({result.contributedLabel} cotizados)
        </h3>

        {!result.meetsMinimumContributory ? (
          <div className="mt-3 rounded-lg border-2 border-amber-800 bg-amber-50 p-4 text-ink">
            <p className="font-bold text-amber-950">
              Por debajo de 15 años cotizados no se alcanza la pensión contributiva de jubilación.
            </p>
            <p className="mt-1.5 text-sm sm:text-base">
              Si tienes 65 años o más, residencia legal en España (10 años desde los 16 y 2 seguidos antes de pedirla) y rentas por debajo del límite legal, puedes comprobar la{" "}
              <strong>Pensión No Contributiva (PNC) 2026</strong>:{" "}
              <strong>{formatEur(result.pnc2026.annualEur)} al año</strong> (
              {formatEur(result.pnc2026.monthlyEur)} al mes en 14 pagas), más{" "}
              <strong>{formatEur(result.pnc2026.rentalComplementAnnualEur)} al año</strong> de complemento de alquiler si no tienes vivienda en propiedad y vives de alquiler.
            </p>
          </div>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-sand bg-white p-4">
              <p className="text-sm font-semibold text-mossDark">Edad ordinaria aplicable (DT 7.ª LGSS)</p>
              <p className="mt-1 text-xl font-bold text-ink">{result.ordinaryAge.label}</p>
              <p className="mt-1 text-sm text-ink/80">
                Para jubilarse a los 65 años en {result.retirementYear} se exigen {result.thresholdFor65.label} cotizados. Además, al menos 2 años deben estar dentro de los 15 años previos.
              </p>
            </div>

            <div className="rounded-lg border border-sand bg-white p-4">
              <p className="text-sm font-semibold text-mossDark">Jubilación anticipada (arts. 207 y 208 LGSS)</p>
              <p className="mt-1 text-sm text-ink">
                <strong>Voluntaria (35 años):</strong>{" "}
                {result.earlyVoluntary.eligibleByContribution
                  ? `Cumples cotización; desde ${result.earlyVoluntary.minAge.label} (pensión resultante > mínima a los 65).`
                  : "Requiere 35 años cotizados sin pagas extra."}
              </p>
              <p className="mt-1 text-sm text-ink">
                <strong>Involuntaria (33 años):</strong>{" "}
                {result.earlyInvoluntary.eligibleByContribution
                  ? `Cumples cotización; desde ${result.earlyInvoluntary.minAge.label} (6 meses en paro y causa legal).`
                  : "Requiere 33 años cotizados y causa involuntaria."}
              </p>
            </div>

            <div className="rounded-lg border border-sand bg-white p-4">
              <p className="text-sm font-semibold text-mossDark">Demora y brecha de género</p>
              <p className="mt-1 text-sm text-ink">
                <strong>Complemento de demora:</strong> +{result.delayedBonusPercent} % ({result.delayedBreakdown})
              </p>
              <p className="mt-1 text-sm text-ink">
                <strong>Brecha de género (art. 60):</strong>{" "}
                {formatEur(result.genderGapMonthlyEur)}/mes en 14 pagas (
                {formatEur(result.genderGapAnnualEur)}/año). Lo cobra el progenitor con la pensión más baja.
              </p>
            </div>

            <div className="rounded-lg border border-sand bg-white p-4">
              <p className="text-sm font-semibold text-mossDark">Cuantías BOE 2026 (+{result.revaluation2026Percent} %)</p>
              <p className="mt-1 text-sm text-ink">
                <strong>Mínima ({result.minimumPension2026.situationLabel}):</strong>{" "}
                {formatEur(result.minimumPension2026.over65AnnualEur)}/año con 65+ años (
                {formatEur(result.minimumPension2026.under65AnnualEur)}/año menor de 65). Límite de ingresos para complemento a mínimos:{" "}
                {formatEur(result.minimumPension2026.incomeLimitAnnualEur)}/año.
              </p>
              <p className="mt-1 text-sm text-ink">
                <strong>Máxima legal 2026:</strong> {formatEur(result.pensionCeiling2026.monthlyEur)}/mes (
                {formatEur(result.pensionCeiling2026.annualEur)}/año).
              </p>
            </div>
          </div>
        )}

        <p className="mt-3 text-sm text-ink/90">
          <strong>Plazo de solicitud:</strong> {result.applicationWindow}
        </p>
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
