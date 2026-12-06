import { ContactEmail } from "@/components/ui/ContactEmail";
import { PageShell } from "@/components/ui/PageShell";
import { pageMetadata } from "@/lib/seo/meta";
import { PRODUCT_NAME, SITE_ORIGIN } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Aviso legal y condiciones de uso",
  description:
    "Aviso legal de RutaTrámite: proyecto informativo independiente en España, propiedad intelectual, limitación de responsabilidad y acceso abierto sin registro.",
  path: "/aviso-legal",
});

export default function AvisoLegalPage() {
  return (
    <PageShell as="article" className="space-y-4">
      <h1 className="font-display text-4xl">Aviso legal</h1>
      <p>
        {PRODUCT_NAME} ({SITE_ORIGIN}) es un medio informativo independiente sobre los trámites en
        España: guías administrativas, prestaciones, ayudas públicas, descuentos y convocatorias
        oficiales. El proyecto mantiene comunicación directa con sus lectores en el buzón{" "}
        <ContactEmail /> y en la página de <a className="underline" href="/contacto">Contacto</a>.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">1. Independencia administrativa y alcance informativo</h2>
      <p>
        {PRODUCT_NAME} <strong>no es una Administración Pública</strong>, sede electrónica, colegio
        profesional ni despacho de abogados, y no mantiene afiliación ni convenio oficial con
        ministerios, ayuntamientos, comunidades autónomas, la Seguridad Social, el SEPE ni partidos
        políticos. Tampoco actuamos como intermediarios ni gestores administrativos.
      </p>
      <p>
        La presentación de cualquier solicitud, reserva de cita previa, pago de tasa oficial o recurso
        se realiza directamente ante el organismo competente y, cuando la ley lo establece, sin coste:
        por ejemplo, el alta en el padrón municipal corresponde a cada Ayuntamiento conforme al{" "}
        <a className="underline" href="https://www.boe.es/buscar/act.php?id=BOE-A-1985-5392">artículo 17 de la Ley 7/1985</a>.
        El alta en el padrón es gratuita. Puedes contrastarlo en fuentes municipales oficiales como las{" "}
        <a className="underline" href="https://www.valencia.es/documents/20142/20609056/PREGUNTAS+FRECUENTES+PADRON.pdf/95395fb7-6f62-224a-9471-a1b6dda7ddbe">preguntas frecuentes del padrón del Ayuntamiento de València</a>).
        En las guías se enlazan las fuentes primarias (BOE, boletines autonómicos, sedes
        electrónicas municipales y portales ministeriales) para su verificación directa.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">2. Exactitud de los contenidos y responsabilidad</h2>
      <p>
        El equipo editorial contrasta cada guía, buscador y modelo orientativo con la normativa y las
        páginas oficiales vigentes en la fecha indicada en cada ficha (ver{" "}
        <a className="underline" href="/metodologia">Metodología</a> y{" "}
        <a className="underline" href="/fuentes">Fuentes</a>). No obstante, las administraciones
        pueden actualizar requisitos, formularios, plazos o enlaces sin previo aviso, por lo que la
        norma oficial aplicable prevalece siempre sobre el texto divulgativo.
      </p>
      <p>
        Los modelos de escritos y las herramientas interactivas (como el asistente de empadronamiento o
        el buscador de descuentos para mayores) se ejecutan localmente en el navegador con carácter
        meramente orientativo y deben revisarse antes de su presentación. No nos responsabilizamos de
        decisiones adoptadas sin contrastar previamente los requisitos vigentes del organismo
        destinatario ni de la disponibilidad técnica de sedes electrónicas externas enlazadas.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">3. Propiedad intelectual y uso permitido</h2>
      <p>
        La estructura del sitio, el diseño, los textos originales de las guías, las tablas comparativas y
        el código de las utilidades interactivas pertenecen a {PRODUCT_NAME}. Se autoriza la consulta
        personal, el uso de los modelos orientativos para trámites particulares y la cita con atribución
        expresa y enlace a la URL original. Queda prohibida la reproducción masiva automatizada de las
        guías para crear sitios espejo o suplantar al proyecto.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">4. Financiación, publicidad e independencia editorial</h2>
      <p>
        El acceso a todas las guías y herramientas de {PRODUCT_NAME} es gratuito y sin registro.
        Actualmente el sitio no muestra anuncios de terceros ni contenido patrocinado (la integración
        con Google AdSense está temporalmente desactivada). En cualquier escenario futuro con espacios
        publicitarios, estos nunca condicionan el orden, la objetividad ni la neutralidad de la
        información publicada. Para más detalle sobre cookies y consentimiento, consulta nuestra{" "}
        <a className="underline" href="/privacidad">Política de privacidad</a>.
      </p>
    </PageShell>
  );
}
