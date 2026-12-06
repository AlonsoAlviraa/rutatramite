"use client";

import { useMemo, useRef, useState } from "react";
import { sendMetric } from "@/lib/metrics/events";
import {
  ACCESS_METHOD_META,
  CATEGORY_LABELS,
  filterVentajasForProfile,
  lookupPostalCode,
} from "@/lib/mayores/ventajas";
import type {
  AccessMethod,
  AgeGroup,
  IncomeTier,
  VentajaCategory,
  VentajaSituation,
} from "@/lib/mayores/types";

const AGE_OPTIONS: { value: AgeGroup; label: string; hint: string }[] = [
  { value: "lt60", label: "Menos de 60 años", hint: "Útil si cobras incapacidad permanente o pensión de viudedad desde 55 años." },
  { value: "60_64", label: "Entre 60 y 64 años", hint: "Activa Tarjeta Dorada Renfe, Alsa Plus +60, baleares/canarias y Termalismo según situación." },
  { value: "65_74", label: "Entre 65 y 74 años", hint: "Activa Abono +65 Madrid, Cine Sénior 2 €, museos gratuitos y exenciones IRPF." },
  { value: "75plus", label: "75 años o más", hint: "Incluye el tramo ampliado de mínimo IRPF (+2.550 €) y tasa 0 € en DGT desde los 70." },
];

const SITUATION_OPTIONS: { value: VentajaSituation; label: string }[] = [
  { value: "jubilado_contributivo", label: "Jubilado con pensión contributiva" },
  { value: "jubilado_pnc", label: "Jubilado con Pensión No Contributiva (PNC)" },
  { value: "incapacidad_permanente", label: "Pensionista por incapacidad permanente" },
  { value: "mayor_sin_pension", label: "Persona mayor sin pensión propia" },
  { value: "prejubilado_60", label: "Prejubilado o en activo de 60 años o más" },
];

const INCOME_OPTIONS: { value: IncomeTier; label: string; hint: string }[] = [
  { value: "todos", label: "Ingresos medios o ver todo el catálogo general", hint: "Muestra descuentos universales por edad, pensión y territorio." },
  { value: "pension_minima", label: "Pensión mínima contributiva", hint: "Añade Bono Social Eléctrico (42,5 %) y Bono Social Térmico si no superas 500 €/año en otros ingresos." },
  { value: "pnc", label: "Pensión No Contributiva (PNC) o ingresos equivalentes", hint: "Añade complemento de alquiler de 525 €, copago farmacéutico 0 € e Imserso a 50 €." },
  { value: "bajos_ingresos", label: "Renta familiar muy baja (< 1,5 IPREM)", hint: "Activa el tramo severo de Bono Social (57,5 %) y Abono Social de telefonía fija (95 %)." },
];

const METHOD_ORDER: AccessMethod[] = [
  "direct_dni",
  "prior_application",
  "check_income",
];

function methodBadgeClass(method: AccessMethod): string {
  if (method === "check_income") return "mayores-badge mayores-badge--income";
  return "mayores-badge";
}

function methodIcon(method: AccessMethod): string {
  if (method === "direct_dni") return "✓";
  if (method === "prior_application") return "✎";
  return "ℹ";
}

export function DescuentosFinder() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [postalCode, setPostalCode] = useState("28001");
  const [cpError, setCpError] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("65_74");
  const [situation, setSituation] = useState<VentajaSituation>("jubilado_contributivo");
  const [incomeTier, setIncomeTier] = useState<IncomeTier>("todos");
  const [categoryFilter, setCategoryFilter] = useState<VentajaCategory | "todas">("todas");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const [copyStatus, setCopyStatus] = useState("");
  const copyToggleRef = useRef(false);

  const step1HeadingRef = useRef<HTMLHeadingElement>(null);
  const step2HeadingRef = useRef<HTMLHeadingElement>(null);
  const step3HeadingRef = useRef<HTMLHeadingElement>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  const evaluation = useMemo(
    () =>
      filterVentajasForProfile({
        postalCode,
        ageGroup,
        situation,
        incomeTier,
        categoryFilter,
      }),
    [postalCode, ageGroup, situation, incomeTier, categoryFilter]
  );

  function focusHeading(targetStep: 1 | 2 | 3) {
    requestAnimationFrame(() => {
      if (targetStep === 1) step1HeadingRef.current?.focus();
      if (targetStep === 2) step2HeadingRef.current?.focus();
      if (targetStep === 3) step3HeadingRef.current?.focus();
    });
  }

  function handleNextFromStep1() {
    const check = filterVentajasForProfile({
      postalCode,
      ageGroup,
      situation,
      incomeTier,
    });
    if (!check.ok) {
      setCpError(check.error);
      return;
    }
    setCpError("");
    setStep(2);
    focusHeading(2);
  }

  function handleNextFromStep2() {
    setStep(3);
    focusHeading(3);
  }

  function handleGoBack(target: 1 | 2) {
    setStep(target);
    focusHeading(target);
  }

  function handleShowResults() {
    const check = filterVentajasForProfile({
      postalCode,
      ageGroup,
      situation,
      incomeTier,
    });
    if (!check.ok) {
      setCpError(check.error);
      setStep(1);
      focusHeading(1);
      return;
    }
    setHasSubmitted(true);
    sendMetric("calculator_use");
    requestAnimationFrame(() => {
      resultsHeadingRef.current?.focus();
    });
  }

  function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1) handleNextFromStep1();
    else if (step === 2) handleNextFromStep2();
    else handleShowResults();
  }

  async function handleCopySummary() {
    if (!evaluation.ok) return;
    const lines = [
      `Resumen de descuentos verificados (${evaluation.totalMatched} ventajas en ${evaluation.postal.municipioName ?? evaluation.postal.ccaaName}):`,
      ...evaluation.allMatched
        .slice(0, 12)
        .map((item) => `- ${item.title}: ${item.amountOrDiscount} (${item.sourceLabel})`),
      "Consulta el buscador completo y las fuentes oficiales en: https://rutatramite.com/mayores/descuentos",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
    } catch {
      // Fallback silencioso en entornos sin permiso de portapapeles
    }
    copyToggleRef.current = !copyToggleRef.current;
    const suffix = copyToggleRef.current ? "\u00A0" : "";
    setCopyStatus(
      `Resumen copiado con ${evaluation.totalMatched} ventajas (sin incluir tu código postal ni tu renta).${suffix}`
    );
  }

  const detectedPostal = useMemo(
    () => (postalCode.length === 5 ? lookupPostalCode(postalCode) : null),
    [postalCode]
  );

  const whatsappText = evaluation.ok
    ? `He consultado ${evaluation.totalMatched} descuentos oficiales para mayores y jubilados en RutaTrámite: https://rutatramite.com/mayores/descuentos`
    : "Buscador oficial de descuentos para jubilados y mayores: https://rutatramite.com/mayores/descuentos";

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section aria-labelledby="buscador-descuentos-heading" className="mayores-finder">
      <div className="mayores-no-print">
        <h2 id="buscador-descuentos-heading" className="font-display text-xl sm:text-2xl text-mossDark">
          Buscador personalizado en 3 pasos
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-ink/85">
          Selecciona tu código postal, franja de edad y tramo aproximado para separar al instante qué puedes usar con el DNI y qué exige solicitud previa.
        </p>

        <search aria-label="Buscador interactivo de descuentos para mayores y pensionistas">
          <div className="mt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-mossDark">Paso {step} de 3</p>
              <ol className="flex flex-wrap gap-1.5 text-xs sm:text-sm" aria-label="Progreso de pasos">
                {[
                  { n: 1 as const, label: "1. Código postal" },
                  { n: 2 as const, label: "2. Edad y pensión" },
                  { n: 3 as const, label: "3. Renta" },
                ].map((s) => {
                  const isCurrent = step === s.n;
                  const canJump = s.n < step || (s.n === 1 && hasSubmitted);
                  return (
                    <li key={s.n}>
                      {canJump ? (
                        <button
                          type="button"
                          onClick={() => (s.n === 1 ? handleGoBack(1) : handleGoBack(2))}
                          className="inline-flex min-h-[44px] items-center rounded-full border border-moss/40 bg-mist px-3 py-1 font-semibold text-mossDark underline underline-offset-2"
                        >
                          ✓ {s.label}
                        </button>
                      ) : (
                        <span
                          aria-current={isCurrent ? "step" : undefined}
                          className={`inline-flex min-h-[36px] items-center rounded-full border px-2.5 py-1 font-semibold ${
                            isCurrent
                              ? "border-mossDark bg-mossDark text-white"
                              : "border-sand bg-white text-ink/75"
                          }`}
                        >
                          {s.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
            <progress
              value={step}
              max={3}
              aria-label={`Paso ${step} de 3 del buscador de descuentos`}
              className="mayores-progress"
            />
          </div>

          <form noValidate onSubmit={handleFormSubmit}>
            {/* Paso 1: Código postal */}
            <div hidden={step !== 1}>
              <h3
                ref={step1HeadingRef}
                tabIndex={-1}
                className="scroll-mt-6 font-display text-lg sm:text-xl text-mossDark focus:outline-none"
              >
                Paso 1: Tu código postal (para detectar ventajas municipales y autonómicas)
              </h3>
              <div className="mt-2.5">
                <label htmlFor="cp-mayores-input" className="block text-sm sm:text-base font-semibold text-ink">
                  Código postal de empadronamiento (5 cifras)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <input
                    id="cp-mayores-input"
                    name="postalCode"
                    type="text"
                    inputMode="numeric"
                    pattern="\d{5}"
                    autoComplete="postal-code"
                    enterKeyHint="next"
                    maxLength={5}
                    value={postalCode}
                    aria-describedby={cpError ? "cp-error cp-ayuda" : "cp-ayuda"}
                    aria-invalid={Boolean(cpError)}
                    onChange={(e) => {
                      setPostalCode(e.target.value.replace(/[^\d]/g, "").slice(0, 5));
                      setCpError("");
                    }}
                    className="mayores-cp-input"
                  />
                  <div aria-live="polite" className="min-h-[1.75rem]">
                    {detectedPostal ? (
                      <p className="inline-flex items-center gap-1.5 rounded-lg border border-moss/40 bg-mist px-3 py-1.5 text-sm font-semibold text-mossDark">
                        <span aria-hidden="true">✓</span>
                        <span>
                          {detectedPostal.municipioName
                            ? `Localidad detectada: ${detectedPostal.municipioName} (${detectedPostal.ccaaName})`
                            : `Provincia detectada: ${detectedPostal.provinceName} (${detectedPostal.ccaaName})`}
                        </span>
                      </p>
                    ) : postalCode.length === 5 ? (
                      <p className="text-sm font-semibold text-red-800">
                        Código postal no reconocido (revisa las 2 primeras cifras de provincia, del 01 al 52).
                      </p>
                    ) : null}
                  </div>
                </div>
                <div id="cp-ayuda" className="mt-3 text-sm text-ink/85">
                  <p>Ciudades frecuentes (pulsa para rellenar al instante):</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                    {[
                      { cp: "28001", label: "28001 Madrid" },
                      { cp: "08001", label: "08001 Barcelona" },
                      { cp: "46001", label: "46001 València" },
                      { cp: "41001", label: "41001 Sevilla" },
                      { cp: "50001", label: "50001 Zaragoza" },
                      { cp: "29001", label: "29001 Málaga" },
                      { cp: "48001", label: "48001 Bilbao" },
                      { cp: "28901", label: "28901 Getafe" },
                    ].map((sample) => (
                      <button
                        key={sample.cp}
                        type="button"
                        onClick={() => {
                          setPostalCode(sample.cp);
                          setCpError("");
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-sand bg-mist px-3 py-1.5 text-sm font-semibold text-mossDark hover:border-moss"
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>
                </div>
                {cpError && (
                  <p id="cp-error" role="alert" className="mt-2 font-semibold text-red-800">
                    {cpError}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleNextFromStep1}
                  className="mayores-btn"
                >
                  Continuar al paso 2 (edad y pensión)
                </button>
                <button
                  type="button"
                  onClick={handleShowResults}
                  className="mayores-btn mayores-btn--secondary"
                >
                  Ver ventajas directamente con este código postal
                </button>
              </div>
            </div>

            {/* Paso 2: Edad y situación */}
            <div hidden={step !== 2}>
              <h3
                ref={step2HeadingRef}
                tabIndex={-1}
                className="scroll-mt-28 font-display text-xl text-mossDark focus:outline-none"
              >
                Paso 2: Tu edad y situación actual
              </h3>

              <fieldset className="mayores-fieldset mt-4">
                <legend className="mayores-legend">Franja de edad cumplida hoy</legend>
                <div className="mayores-radio-group">
                  {AGE_OPTIONS.map((opt) => (
                    <label key={opt.value} className="mayores-radio-label">
                      <input
                        type="radio"
                        name="ageGroup"
                        value={opt.value}
                        checked={ageGroup === opt.value}
                        onChange={() => setAgeGroup(opt.value)}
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

              <fieldset className="mayores-fieldset mt-5">
                <legend className="mayores-legend">Situación principal</legend>
                <div className="mayores-radio-group">
                  {SITUATION_OPTIONS.map((opt) => (
                    <label key={opt.value} className="mayores-radio-label">
                      <input
                        type="radio"
                        name="situation"
                        value={opt.value}
                        checked={situation === opt.value}
                        onChange={() => setSituation(opt.value)}
                        className="mayores-radio-input"
                      />
                      <span className="font-bold text-ink">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleGoBack(1)}
                  className="mayores-btn mayores-btn--secondary"
                >
                  Volver al código postal
                </button>
                <button
                  type="button"
                  onClick={handleNextFromStep2}
                  className="mayores-btn"
                >
                  Continuar al paso 3 (renta aproximada)
                </button>
              </div>
            </div>

            {/* Paso 3: Renta aproximada */}
            <div hidden={step !== 3}>
              <h3
                ref={step3HeadingRef}
                tabIndex={-1}
                className="scroll-mt-28 font-display text-xl text-mossDark focus:outline-none"
              >
                Paso 3: Tramo de pensión o renta familiar
              </h3>

              <fieldset className="mayores-fieldset mt-4">
                <legend className="mayores-legend">
                  Selecciona el tramo que mejor describe tus ingresos
                </legend>
                <div className="mayores-radio-group">
                  {INCOME_OPTIONS.map((opt) => (
                    <label key={opt.value} className="mayores-radio-label">
                      <input
                        type="radio"
                        name="incomeTier"
                        value={opt.value}
                        checked={incomeTier === opt.value}
                        onChange={() => setIncomeTier(opt.value)}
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

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleGoBack(2)}
                  className="mayores-btn mayores-btn--secondary"
                >
                  Volver a edad y situación
                </button>
                <button
                  type="button"
                  onClick={handleShowResults}
                  className="mayores-btn"
                >
                  Ver mis descuentos disponibles
                </button>
              </div>
            </div>
          </form>
        </search>
      </div>

      {/* Resultados interactivos tras completar o bajo demanda */}
      {evaluation.ok && (hasSubmitted || step === 3) && (
        <div className="mt-8 border-t border-sand pt-6" id="resultados-mayores">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h3
                ref={resultsHeadingRef}
                tabIndex={-1}
                className="scroll-mt-28 font-display text-2xl text-mossDark focus:outline-none"
              >
                {evaluation.totalMatched} ventajas verificadas para el CP{" "}
                {evaluation.postal.postalCode} (
                {evaluation.postal.municipioName ?? evaluation.postal.provinceName},{" "}
                {evaluation.postal.ccaaName})
              </h3>
              <p className="mt-1 text-sm sm:text-base text-ink/85">
                Catálogo contrastado con fuentes oficiales a fecha 15 de noviembre de 2026. No enviamos ni guardamos tu código postal ni tus datos de renta.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleGoBack(1)}
              className="mayores-btn mayores-btn--secondary"
            >
              Cambiar código postal o edad
            </button>
          </div>

          {/* Alerta 60 días (medidas que vencen en 2026-12-31) */}
          {evaluation.expiringMatches.length > 0 && (
            <div
              role="note"
              aria-label="Aviso de medidas con fecha límite el 31 de diciembre de 2026"
              className="mt-4 rounded-xl border-2 border-amber-800 bg-amber-50 p-4"
            >
              <p className="font-bold text-amber-950">
                ⚠ Aviso de plazo: {evaluation.expiringMatches.length} ventaja(s) de tu resultado vencen o requieren trámite antes del 31-12-2026
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-950">
                {evaluation.expiringMatches.map((item) => (
                  <li key={item.id}>
                    <strong>{item.title}</strong> ({item.amountOrDiscount}) —{" "}
                    <a className="underline font-semibold" href="/mayores/descuentos/cambios">
                      ver calendario de caducidades
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Filtro por categoría */}
          <div className="mayores-no-print mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar resultados por categoría">
            <button
              type="button"
              aria-pressed={categoryFilter === "todas"}
              onClick={() => setCategoryFilter("todas")}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm sm:text-base font-semibold ${
                categoryFilter === "todas"
                  ? "border-mossDark bg-mossDark text-white"
                  : "border-sand bg-white text-mossDark"
              }`}
            >
              Todas las categorías
            </button>
            {(Object.keys(CATEGORY_LABELS) as VentajaCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={categoryFilter === cat}
                onClick={() => setCategoryFilter(cat)}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm sm:text-base font-semibold ${
                  categoryFilter === cat
                    ? "border-mossDark bg-mossDark text-white"
                    : "border-sand bg-white text-mossDark"
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {/* Botones A4 / Copiar / WhatsApp */}
          <div className="mayores-no-print mt-5 flex flex-wrap items-center gap-3">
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

          {/* Tres bloques por método de acceso */}
          <div className="mt-6 space-y-6">
            {METHOD_ORDER.map((method) => {
              const list = evaluation.grouped[method];
              if (list.length === 0) return null;
              const meta = ACCESS_METHOD_META[method];
              return (
                <section key={method} aria-label={meta.label}>
                  <h4 className="font-display text-xl text-mossDark">
                    {methodIcon(method)} {meta.label} ({list.length})
                  </h4>
                  <p className="mt-1 text-sm text-ink/80">{meta.description}</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {list.map((item) => (
                      <article
                        key={item.id}
                        className="mayores-print-card rounded-xl border border-sand bg-mist/40 p-4"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={methodBadgeClass(item.accessMethod)}>
                            <span aria-hidden="true">{methodIcon(item.accessMethod)}</span>
                            <span>{meta.shortTag}</span>
                          </span>
                          {item.expiringSoon && (
                            <span className="mayores-badge mayores-badge--alert">
                              <span aria-hidden="true">⚠</span>
                              <span>Hasta {item.validUntil}</span>
                            </span>
                          )}
                        </div>
                        <h5 className="mt-2 text-lg font-bold text-mossDark">
                          {item.title}
                        </h5>
                        <p className="mt-1 font-semibold text-ink">
                          {item.amountOrDiscount}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/90">
                          {item.summary}
                        </p>

                        <details className="mt-3 rounded-lg border border-sand bg-white p-3">
                          <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 text-base font-semibold text-mossDark">
                            <span>Ver cómo solicitarlo y fuente oficial</span>
                            <span aria-hidden="true" className="text-lg leading-none">▾</span>
                          </summary>
                          <div className="mt-2 space-y-2 text-sm sm:text-base text-ink">
                            <p>{item.howToClaim}</p>
                            <p>
                              Fuente oficial:{" "}
                              <a
                                href={item.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center font-semibold underline"
                              >
                                {item.sourceLabel}
                              </a>
                            </p>
                            {item.guidePath && (
                              <p>
                                <a href={item.guidePath} className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
                                  Leer guía completa en RutaTrámite →
                                </a>
                              </p>
                            )}
                          </div>
                        </details>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
