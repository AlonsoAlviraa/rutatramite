import { ContactEmail } from "@/components/ui/ContactEmail";
import { PageShell } from "@/components/ui/PageShell";
import { pageMetadata } from "@/lib/seo/meta";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Contacto editorial",
  description:
    "Contacto de RutaTrámite para comunicar errores en guías, fuentes oficiales, privacidad y consultas sobre publicidad. No tramitamos citas ni expedientes.",
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <PageShell as="article" className="space-y-4">
      <h1 className="font-display text-4xl">Contacto editorial</h1>
      <p>
        RutaTrámite es un portal informativo ciudadano sobre trámites públicos, ayudas y prestaciones
        en España. Nuestro equipo editorial revisa de forma continua los enlaces a sedes electrónicas,
        normas del BOE y requisitos publicados por ayuntamientos, comunidades autónomas y ministerios.
      </p>
      <p>
        Para comunicar un dato desactualizado, proponer una fuente oficial o enviarnos una consulta
        relacionada con el contenido editorial, la privacidad o la publicidad del sitio, escribe a:{" "}
        <ContactEmail />.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">Motivos habituales de contacto</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Correcciones y actualización de guías:</strong> avísanos si un organismo ha modificado
          un plazo, una tasa o una dirección oficial. Indica la URL de RutaTrámite, qué dato debe
          corregirse y, si la tienes a mano, la fuente oficial (BOE, sede electrónica o boletín).
        </li>
        <li>
          <strong>Privacidad y ejercicio de derechos (RGPD):</strong> para solicitar información sobre el
          tratamiento de datos o el uso de cookies publicitarias, consulta previamente nuestra{" "}
          <a className="underline" href="/privacidad">Política de privacidad</a> o escríbenos indicando
          el motivo de tu solicitud.
        </li>
        <li>
          <strong>Consultas legales o editoriales:</strong> cualquier comunicación sobre propiedad
          intelectual, condiciones de uso, atribución de fuentes o funcionamiento del sitio.
        </li>
      </ul>

      <h2 className="pt-4 text-2xl font-semibold">Plazo de respuesta y alcance</h2>
      <p>
        Revisamos los correos editoriales de lunes a viernes y contrastamos cada aviso contra la sede
        oficial antes de modificar una página. Cuando procede una corrección, actualizamos la fecha
        visible en la guía correspondiente.
      </p>
      <p className="rounded-lg border border-sand bg-mist/60 p-4 text-sm sm:text-base">
        <strong>Importante — no gestionamos trámites personales:</strong> RutaTrámite no es una
        Administración Pública ni gestoría. Este buzón no permite pedir cita previa para el DNI o
        extranjería, presentar solicitudes de becas o ayudas, ni consultar el estado de un expediente.
        Por tu seguridad, nunca adjuntes fotografías de tu DNI, pasaporte, NIE ni certificados médicos
        o bancarios.
      </p>

      <h2 className="pt-4 text-2xl font-semibold">Información complementaria del proyecto</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li><a className="underline" href="/quienes-somos">Quiénes somos y equipo editorial</a></li>
        <li><a className="underline" href="/metodologia">Metodología de verificación y fechas</a></li>
        <li><a className="underline" href="/fuentes">Catálogo de fuentes oficiales de referencia</a></li>
        <li><a className="underline" href="/aviso-legal">Aviso legal</a> y <a className="underline" href="/privacidad">Política de privacidad</a></li>
      </ul>
    </PageShell>
  );
}
