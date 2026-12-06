import { ContactEmail } from "@/components/ui/ContactEmail";
import { PageShell } from "@/components/ui/PageShell";
import { pageMetadata } from "@/lib/seo/meta";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidad y cookies",
  description:
    "Política de privacidad y cookies de RutaTrámite: sin registro ni recogida de documentos, sin anuncios activos de terceros y medición agregada sin cookies.",
  path: "/privacidad",
});

export default function PrivacidadPage() {
  return (
    <PageShell as="article" className="space-y-4">
      <h1 className="font-display text-4xl">Política de privacidad y cookies</h1>
      <p>
        Puedes consultar todas las guías y utilizar los buscadores y asistentes de RutaTrámite sin
        crear ninguna cuenta de usuario ni enviar documentación personal. Esta política explica qué
        información técnica se procesa al navegar, la situación actual respecto a cookies y publicidad,
        y cómo ejercer tus derechos conforme al Reglamento General de Protección de Datos (RGPD) y la
        LSSI-CE.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">1. Procesamiento local en herramientas y buscadores</h2>
      <p>
        Tanto el asistente de empadronamiento como el buscador de descuentos para mayores por código
        postal funcionan íntegramente en el navegador del usuario sobre conjuntos de datos públicos.
        No solicitamos tu nombre completo, número de DNI, pasaporte, NIE, fecha de nacimiento,
        dirección exacta ni justificantes bancarios.
      </p>
      <p>
        Si pulsas un enlace hacia una sede electrónica o portal oficial externo (como el Ministerio del
        Interior, Seguridad Social, SEPE, AEAT o ayuntamientos), pasarás a navegar en servicios
        externos con sus propias políticas de privacidad y seguridad.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">2. Medición técnica agregada sin cookies</h2>
      <p>
        Utilizamos un contador agregado propio para saber qué guías resultan útiles, qué descargas
        PDF o CSV se solicitan y cuántos clics salen hacia fuentes oficiales. Este sistema guarda
        únicamente totales numéricos por día, ruta pública y tipo de evento durante un máximo de 180
        días para uso editorial interno.
      </p>
      <p>
        Este medidor propio <strong>no instala cookies</strong>, no genera perfiles de usuario, no
        almacena direcciones IP, búsquedas individuales ni respuestas de los formularios y respeta la
        señal <em>Do Not Track</em> del navegador.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">3. Publicidad y cookies de terceros</h2>
      <p>
        En la versión actual del sitio, <strong>RutaTrámite no muestra anuncios de terceros ni carga scripts publicitarios ni cookies de Google AdSense</strong>{" "}
        (desactivados temporalmente). Si en el futuro se reactivara publicidad gestionada con Google
        AdSense para ayudar a sostener el mantenimiento del portal, Google y sus socios podrían
        utilizar cookies o identificadores equivalentes únicamente conforme a las preferencias
        recogidas mediante la plataforma certificada de gestión del consentimiento (CMP) en el EEE,
        Reino Unido y Suiza.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Mientras la publicidad permanezca desactivada no se cargan cookies publicitarias ni avisos de
          terceros al visitar el sitio.
        </li>
        <li>
          Puedes consultar la documentación general de Google sobre privacidad publicitaria en{" "}
          <a className="underline" href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
            policies.google.com/technologies/ads
          </a>{" "}
          y gestionar tus controles globales en{" "}
          <a className="underline" href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">
            Mi centro de anuncios de Google
          </a>.
        </li>
        <li>
          También puedes bloquear o eliminar cookies en cualquier momento desde la configuración de tu
          navegador habitual.
        </li>
      </ul>

      <h2 className="pt-4 text-2xl font-semibold">4. Correo de contacto y derechos del usuario</h2>
      <p>
        Si nos escribes voluntariamente al correo editorial{" "}
        <ContactEmail /> (desde{" "}
        <a className="underline" href="/contacto">Contacto</a>) para comunicar una corrección o ejercer
        tus derechos de acceso, rectificación, supresión, limitación u oposición en materia de
        privacidad, trataremos el mensaje únicamente para atender la consulta y nunca con fines
        comerciales ni cesión a terceros. No adjuntes nunca documentos de identidad ni expedientes
        personales.
      </p>
    </PageShell>
  );
}
