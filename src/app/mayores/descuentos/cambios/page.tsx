import { Breadcrumbs } from "@/components/empadronamiento/Breadcrumbs";
import { Disclaimer } from "@/components/empadronamiento/Disclaimer";
import { PageShell } from "@/components/ui/PageShell";
import {
  CHANGELOG_MAYORES,
  DEFAULT_REFERENCE_DATE,
  getAllVerifiedVentajas,
  getExpiringVentajas,
  getUnverifiedVentajas,
} from "@/lib/mayores/ventajas";
import { pageMetadata } from "@/lib/seo/meta";

export const dynamic = "force-static";

export const metadata = pageMetadata({
  title: "Cambios y caducidades en descuentos de mayores 2026",
  description:
    "Calendario de prórrogas vigentes hasta el 31 de diciembre de 2026 (Bono Social Eléctrico, Abono +65 Madrid, alquiler PNC) y cola transparente de verificación.",
  path: "/mayores/descuentos/cambios",
});

export default function CambiosDescuentosPage() {
  const verifiedTotal = getAllVerifiedVentajas().length;
  const expiring = getExpiringVentajas(60, DEFAULT_REFERENCE_DATE);
  const unverified = getUnverifiedVentajas();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Cambios y caducidades de ventajas para jubilados y mayores",
    url: "https://rutatramite.com/mayores/descuentos/cambios",
    dateModified: DEFAULT_REFERENCE_DATE,
    inLanguage: "es",
  };

  return (
    <PageShell as="article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { name: "Inicio", path: "/" },
          { name: "Descuentos para mayores", path: "/mayores/descuentos" },
          { name: "Cambios y caducidades", path: "/mayores/descuentos/cambios" },
        ]}
      />

      <h1 className="mt-2 font-display text-4xl text-mossDark">
        Registro de cambios, caducidades y verificación (2026)
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink">
        En esta página publicamos con total transparencia la fecha de comprobación de las{" "}
        <strong>{verifiedTotal} ventajas verificadas</strong> del catálogo, las medidas cuya prórroga vence en menos de 60 días (31 de diciembre de 2026) y los programas que mantenemos apartados como pendientes de verificación por variar según empresa u ordenanza municipal.
      </p>

      {/* Radar 60 días */}
      <section aria-labelledby="radar-caducidad-heading" className="mt-8">
        <h2 id="radar-caducidad-heading" className="font-display text-2xl text-mossDark">
          ⚠ Medidas que vencen o cierran plazo el 31 de diciembre de 2026
        </h2>
        <p className="mt-2 text-ink/85">
          Revisión calculada a fecha de referencia <strong>{DEFAULT_REFERENCE_DATE}</strong>. Si cumples requisitos en cualquiera de ellas, revisa la solicitud antes de que cierre el ejercicio.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {expiring.map((item) => (
            <article key={item.id} className="rounded-xl border-2 border-amber-800 bg-amber-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mayores-badge mayores-badge--alert">
                  <span aria-hidden="true">⚠</span>
                  <span>Vence: {item.validUntil}</span>
                </span>
                {item.daysUntilExpiry !== null && (
                  <span className="text-sm font-bold text-amber-950">
                    Quedan {item.daysUntilExpiry} días
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-display text-xl text-mossDark">{item.title}</h3>
              <p className="mt-1 font-semibold text-ink">{item.amountOrDiscount}</p>
              <p className="mt-2 text-sm text-ink/90">{item.howToClaim}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:text-base">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark"
                >
                  Fuente oficial: {item.sourceLabel}
                </a>
                {item.guidePath && (
                  <a href={item.guidePath} className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
                    Guía completa
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Historial de comprobación */}
      <section aria-labelledby="changelog-heading" className="mt-10">
        <h2 id="changelog-heading" className="font-display text-2xl text-mossDark">
          Últimas comprobaciones documentales publicadas
        </h2>
        <div
          role="region"
          aria-labelledby="changelog-heading"
          tabIndex={0}
          className="mayores-table-region"
        >
          <table className="mayores-table">
            <thead>
              <tr>
                <th scope="col">Fecha revisión</th>
                <th scope="col">Programa</th>
                <th scope="col">Detalle comprobado</th>
                <th scope="col">Fuente primaria</th>
              </tr>
            </thead>
            <tbody>
              {CHANGELOG_MAYORES.map((entry) => (
                <tr key={entry.program}>
                  <td data-label="Fecha revisión" className="font-semibold">
                    {entry.date}
                  </td>
                  <td data-label="Programa" className="font-bold text-mossDark">
                    {entry.program}
                  </td>
                  <td data-label="Detalle comprobado">{entry.change}</td>
                  <td data-label="Fuente primaria">
                    <a
                      href={entry.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark"
                    >
                      {entry.sourceLabel}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lista transparente por verificar */}
      <section aria-labelledby="por-verificar-heading" className="mt-10">
        <h2 id="por-verificar-heading" className="font-display text-2xl text-mossDark">
          Programas en revisión («por verificar») excluidos del buscador
        </h2>
        <p className="mt-2 text-ink/85">
          Preferimos no prometer rebajas fijas cuando cada ayuntamiento o empresa privada fija precios dinámicos o campañas temporales sin tabla nacional estable. Estos {unverified.length} asuntos permanecen fuera de los resultados del buscador principal hasta su acreditación:
        </p>
        <ul className="mt-4 space-y-3">
          {unverified.map((item) => (
            <li key={item.id} className="rounded-xl border border-sand bg-white p-4">
              <h3 className="font-display text-lg font-bold text-mossDark">{item.title}</h3>
              <p className="mt-1 text-sm text-ink/90">{item.reason}</p>
              <p className="mt-2 text-sm sm:text-base">
                Enlace de consulta directa:{" "}
                <a
                  href={item.officialCheckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center break-all font-semibold underline text-mossDark"
                >
                  {item.officialCheckUrl}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Navegación relacionada" className="mt-8 flex flex-wrap gap-4 border-t border-sand pt-6">
        <a href="/mayores/descuentos" className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
          ← Volver al buscador de descuentos por código postal
        </a>
        <a href="/metodologia" className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
          Metodología editorial de RutaTrámite
        </a>
        <a href="/contacto" className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
          Avisar de un cambio normativo
        </a>
      </nav>

      <div className="mt-6">
        <Disclaimer />
      </div>
    </PageShell>
  );
}
