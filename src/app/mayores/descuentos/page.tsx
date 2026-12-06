import { Breadcrumbs } from "@/components/empadronamiento/Breadcrumbs";
import { Disclaimer } from "@/components/empadronamiento/Disclaimer";
import { AlertCaptureBox } from "@/components/conversion/AlertCaptureBox";
import { DescuentosFinder } from "@/components/mayores/DescuentosFinder";
import { DatasetReuse } from "@/components/tramites/DatasetReuse";
import { PageShell } from "@/components/ui/PageShell";
import { descuentosMayoresDatasetJsonLd } from "@/lib/mayores/dataset";
import { MAYORES_DESCUENTOS_GUIDES } from "@/lib/mayores/guias";
import {
  DEFAULT_REFERENCE_DATE,
  getAllVerifiedVentajas,
  getExpiringVentajas,
  getUnverifiedVentajas,
} from "@/lib/mayores/ventajas";
import { pageMetadata } from "@/lib/seo/meta";

export const dynamic = "force-static";

export const metadata = pageMetadata({
  title: "Descuentos jubilados y mayores 2026: buscador",
  description:
    "Consulta 43 ventajas oficiales para mayores de 60 y 65 años y pensionistas por código postal: Renfe Tarjeta Dorada, Bono Social Eléctrico, Abono +65, Imserso y Cine Sénior.",
  path: "/mayores/descuentos",
});

const FAQ_HUB = [
  {
    q: "¿Necesito estar jubilado para acceder a los descuentos de mayores de 60 o 65 años?",
    a: "Depende de cada programa. La Tarjeta Dorada de Renfe (60+), Alsa Plus (+60), el Abono +65 del CRTM en Madrid y Cine Sénior a 2 € (65+) dependen de la edad cumplida o empadronamiento, aunque sigas en activo. Otras ventajas como el Bono Social Eléctrico por pensión mínima o la Tarjeta Dorada entre 18 y 59 años exigen acreditar pensión o discapacidad.",
  },
  {
    q: "¿Qué ventajas caducan o cambian el 31 de diciembre de 2026?",
    a: "La normativa estatal fija el 31 de diciembre de 2026 como horizonte vigente para los porcentajes reforzados del Bono Social Eléctrico (42,5 % y 57,5 %) y el plazo anual del complemento de alquiler PNC (525 €), igual que el Abono +65 gratuito del CRTM en Madrid.",
  },
  {
    q: "¿Guardáis mi código postal o mis ingresos cuando uso el buscador?",
    a: "No. El filtrado funciona íntegramente en tu navegador sobre el catálogo estático verificado. Ni el resumen copiado ni el enlace de WhatsApp incluyen tu código postal ni tu tramo de renta.",
  },
  {
    q: "¿Por qué hay empresas privadas o IBI locales fuera del resultado principal?",
    a: "Solo mostramos como ventajas verificadas las tarifas, porcentajes o gratuidades publicados de forma estable en fuentes oficiales y documentados con fecha de revisión. Los descuentos variables por ordenanza local o sin tabla fija se listan aparte en la página de cambios y pendientes de verificación.",
  },
];

const FEATURED_ROWS = [
  {
    program: "Abono Transporte +65 (CRTM)",
    who: "65+ empadronados en Comunidad de Madrid",
    saving: "0 € recarga anual A–C2 (4 € emisión TTP)",
    method: "Solicitud previa (TTP)",
    href: "/mayores/descuentos/abono-mas-65-madrid",
  },
  {
    program: "Bono Social Eléctrico (MITECO)",
    who: "Pensión mínima (otros ≤ 500 €) o bajos ingresos IPREM en PVPC",
    saving: "42,5 % (vulnerable) / 57,5 % (severo) hasta 31-12-2026",
    method: "Comprobar renta",
    href: "/mayores/descuentos/bono-social-electrico-pensionistas",
  },
  {
    program: "Bono Social Térmico",
    who: "Beneficiarios de Bono Social Eléctrico a 31 de diciembre",
    saving: "Pago único anual automático (mínimo 50 €)",
    method: "Automático tras eléctrico",
    href: "/mayores/descuentos/bono-social-electrico-pensionistas",
  },
  {
    program: "Tarjeta Dorada Renfe",
    who: "60+ años, incapacidad permanente (18+) o discapacidad ≥ 33 %",
    saving: "25 % a 40 % en AVE / Media Distancia (cuota 6 €/año)",
    method: "Solicitud previa",
    href: "/mayores/descuentos/tarjeta-dorada-renfe",
  },
  {
    program: "Turismo Social y Termalismo Imserso",
    who: "Pensionistas jubilación/incapacidad, viudedad 55+ o asegurados 65+",
    saving: "879.213 plazas; 7.447 plazas a 50 € (rentas PNC)",
    method: "Solicitud previa",
    href: "/mayores/descuentos/viajes-imserso-precios-requisitos",
  },
  {
    program: "Cine Sénior y Museos Estatales",
    who: "65+ años (museos estatales incluyen pensionistas)",
    saving: "2 € martes en +400 cines; 0 € en Museos Estatales y Reina Sofía",
    method: "Directo con DNI",
    href: "/mayores/descuentos/cine-senior-cultura-mayores",
  },
  {
    program: "Copago farmacéutico y DGT +70",
    who: "Pensionistas SNS / conductores desde 70 años",
    saving: "Tope 8,23 €/mes (< 18.000 €) o 0 € PNC; 0 € tasa DGT (+70)",
    method: "Directo con tarjeta sanitaria / DNI",
    href: "/mayores/descuentos/cambios",
  },
];

export default function MayoresDescuentosHubPage() {
  const verifiedVentajas = getAllVerifiedVentajas();
  const verifiedCount = verifiedVentajas.length;
  const uniqueSources = Array.from(
    new Map(
      verifiedVentajas.map((item) => [
        item.sourceUrl,
        { url: item.sourceUrl, label: item.sourceLabel },
      ])
    ).values()
  );
  const expiring = getExpiringVentajas(60, DEFAULT_REFERENCE_DATE);
  const unverifiedCount = getUnverifiedVentajas().length;

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Descuentos y ventajas para jubilados y mayores en España 2026",
        url: "https://rutatramite.com/mayores/descuentos",
        description: metadata.description,
        inLanguage: "es",
      },
      descuentosMayoresDatasetJsonLd(),
      {
        "@type": "FAQPage",
        mainEntity: FAQ_HUB.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <PageShell as="article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <Breadcrumbs
        items={[
          { name: "Inicio", path: "/" },
          { name: "Descuentos para jubilados y mayores", path: "/mayores/descuentos" },
        ]}
      />

      <h1 className="mt-2 font-display text-4xl text-mossDark">
        Descuentos y ventajas para jubilados y mayores en España (2026)
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink">
        Hemos recopilado <strong>{verifiedCount} ventajas verificadas</strong> en fuentes oficiales del Estado, comunidades autónomas, ayuntamientos y empresas colaboradoras para personas de 60, 65 y 75 años o más y pensionistas. Usa el buscador en tres pasos para filtrar por tu código postal, edad y tramo aproximado de ingresos.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-sand bg-mist p-4">
        <span className="mayores-badge mayores-badge--alert">
          <span aria-hidden="true">⚠</span>
          <span>{expiring.length} medidas con plazo hasta el 31-12-2026</span>
        </span>
        <span className="text-sm text-ink">
          Separamos además{" "}
          <a href="/mayores/descuentos/cambios" className="font-semibold underline text-mossDark">
            {unverifiedCount} medidas pendientes o municipales variables
          </a>{" "}
          en nuestro registro público de verificación.
        </span>
      </div>

      {/* Buscador interactivo accesible en 3 pasos */}
      <DescuentosFinder />

      <AlertCaptureBox
        shareUrl="https://rutatramite.com/mayores/descuentos"
        shareLabel="Buscador de descuentos oficiales para mayores y jubilados"
      />

      <section aria-labelledby="datos-abiertos-mayores" className="mt-8 rounded-xl border border-sand bg-white p-5">
        <h2 id="datos-abiertos-mayores" className="font-display text-2xl text-mossDark">
          Datos abiertos citables ({verifiedCount} descuentos verificados)
        </h2>
        <p className="mt-2 text-ink/85">
          Descarga gratis y sin registro la selección completa de ventajas oficiales para mayores y pensionistas con fuentes primarias y fecha de comprobación:
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="mayores-btn mayores-btn--secondary" href="/datos/descuentos-mayores.json">
            Consultar JSON
          </a>
          <a className="mayores-btn mayores-btn--secondary" href="/datos/descuentos-mayores.csv">
            Descargar CSV
          </a>
        </div>
        <div className="mt-4">
          <h3 className="font-display text-base font-bold text-mossDark">
            Fuentes oficiales citadas en este conjunto de datos ({uniqueSources.length})
          </h3>
          <ul className="mt-2 grid gap-x-4 gap-y-2 pl-5 list-disc text-sm sm:grid-cols-2 lg:grid-cols-3">
            {uniqueSources.map((src) => {
              const host = new URL(src.url).hostname.replace(/^www\./, "");
              return (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-0.5 underline text-mossDark hover:text-moss"
                  >
                    {src.label} ({host})
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-4">
          <DatasetReuse />
        </div>
      </section>

      {/* Tabla comparativa responsiva accesible */}
      <section aria-labelledby="tabla-comparativa-heading" className="mt-10">
        <h2 id="tabla-comparativa-heading" className="font-display text-2xl text-mossDark">
          Tabla comparativa rápida de los principales programas verificados
        </h2>
        <p className="mt-2 text-ink/85">
          Resumen directo de las medidas de mayor impacto en el gasto mensual del hogar. Cada fila enlaza a su guía paso a paso con la fuente oficial y requisitos concretos.
        </p>

        <div
          role="region"
          aria-labelledby="tabla-comparativa-heading"
          tabIndex={0}
          className="mayores-table-region"
        >
          <table className="mayores-table">
            <thead>
              <tr>
                <th scope="col">Programa</th>
                <th scope="col">Quién puede acceder</th>
                <th scope="col">Ahorro o importe</th>
                <th scope="col">Forma de acceso</th>
                <th scope="col">Guía</th>
              </tr>
            </thead>
            <tbody>
              {FEATURED_ROWS.map((row) => (
                <tr key={row.program}>
                  <td data-label="Programa" className="font-bold text-mossDark">
                    {row.program}
                  </td>
                  <td data-label="Quién puede acceder">{row.who}</td>
                  <td data-label="Ahorro o importe" className="font-semibold">
                    {row.saving}
                  </td>
                  <td data-label="Forma de acceso">{row.method}</td>
                  <td data-label="Guía">
                    <a href={row.href} className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
                      Ver guía
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Guías pilar del clúster */}
      <section aria-labelledby="guias-pilar-heading" className="mt-10">
        <h2 id="guias-pilar-heading" className="font-display text-2xl text-mossDark">
          Guías completas paso a paso por ámbito de ahorro
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MAYORES_DESCUENTOS_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="flex flex-col justify-between rounded-xl border border-sand bg-white p-4"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-mossDark">
                  <a href={guide.path} className="underline hover:text-moss">
                    {guide.h1}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  {guide.description}
                </p>
              </div>
              <p className="mt-3 text-sm font-semibold text-mossDark">
                Fuente oficial verificada · 15-11-2026
              </p>
            </article>
          ))}
          <article className="flex flex-col justify-between rounded-xl border border-sand bg-mist/60 p-4">
            <div>
              <h3 className="font-display text-lg font-bold text-mossDark">
                <a href="/mayores/descuentos/cambios" className="underline hover:text-moss">
                  Cambios recientes, prórrogas y lista de verificación
                </a>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                Qué ayudas caducan en menos de 60 días, registro de comprobación oficial y beneficios excluidos por falta de tabla estatal fija.
              </p>
            </div>
            <p className="mt-3 text-sm font-semibold text-mossDark">
              Calendario 31-12-2026 y pendientes
            </p>
          </article>
        </div>
      </section>

      {/* Enlaces al clúster de jubilación y pensiones */}
      <section aria-labelledby="enlaces-jubilacion-heading" className="mt-10 rounded-xl border border-sand bg-mist/50 p-5">
        <h2 id="enlaces-jubilacion-heading" className="font-display text-2xl text-mossDark">
          Trámites relacionados con jubilación y pensiones
        </h2>
        <p className="mt-2 text-ink/85">
          Antes o después de cumplir los 60 o 65 años, puedes revisar las guías de Seguridad Social sobre cuantías y solicitud de pensión:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <a href="/trabajo/como-pedir-la-jubilacion" className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
              Cómo pedir la jubilación en la Seguridad Social (requisitos y solicitud)
            </a>
          </li>
          <li>
            <a href="/trabajo/revalorizacion-pensiones-2026" className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
              Revalorización de pensiones 2026 (+2,7 %), topes mínimos y brecha de género
            </a>
          </li>
          <li>
            <a href="/trabajo/pension-no-contributiva-2026" className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
              Pensión No Contributiva (PNC) 2026 y complemento anual de alquiler (525 €)
            </a>
          </li>
          <li>
            <a href="/trabajo/jubilacion-anticipada-2026" className="inline-flex min-h-[44px] items-center font-semibold underline text-mossDark">
              Jubilación anticipada 2026: coeficientes reductores y edad mínima
            </a>
          </li>
        </ul>
      </section>

      {/* FAQs nativas accesibles (sin encabezados dentro de summary) */}
      <section aria-labelledby="faq-mayores-heading" className="mt-10">
        <h2 id="faq-mayores-heading" className="font-display text-2xl text-mossDark">
          Preguntas frecuentes sobre descuentos para jubilados y mayores
        </h2>
        <div className="mt-4 space-y-3">
          {FAQ_HUB.map((item) => (
            <details key={item.q} className="rounded-xl border border-sand bg-white p-4">
              <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 text-base sm:text-lg font-semibold text-mossDark">
                <span>{item.q}</span>
              </summary>
              <p className="mt-2.5 leading-relaxed text-ink/90">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-8">
        <Disclaimer />
      </div>
    </PageShell>
  );
}
