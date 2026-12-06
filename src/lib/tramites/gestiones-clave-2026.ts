import type { Guide } from "@/lib/tramites/types";

/** 5 guías de alta demanda (2026-10-13): Cl@ve, certificado FNMT, vida laboral, cita SEPE e IMV. Fuentes oficiales. */
const reviewedAt = "2026-10-13";
const DISCLAIMER = "Información orientativa. No somos la Seguridad Social, el SEPE, la FNMT ni la Administración. Los trámites son gratuitos en las webs oficiales enlazadas; si una fuente oficial cambia, manda la fuente oficial.";

const S = {
  clave: { href: "https://clave.gob.es/registro/como-puedo-registrarme", label: "Cl@ve: cómo registrarse" },
  claveVideo: { href: "https://clave.gob.es/registro/como-puedo-registrarme/registro-basico-internet-videoidentificacion-automatica", label: "Cl@ve: registro por videoidentificación en la app" },
  claveCarta: { href: "https://clave.gob.es/registro/como-puedo-registrarme/registro-basico-internet-carta-de-invitacion", label: "Cl@ve: registro con carta de invitación" },
  fnmt: { href: "https://www.sede.fnmt.gob.es/certificados/persona-fisica/obtener-certificado-software", label: "FNMT: obtener el certificado de persona física" },
  fnmtFaq: { href: "https://www.sede.fnmt.gob.es/preguntas-frecuentes/certificado-de-persona-fisica/-/asset_publisher/eIal9z2VE0Kb/content/1133-que-pasos-he-de-seguir-para-obtener-un-certificado-fnmt-de-persona-fisica-", label: "FNMT: pasos para el certificado con acreditación presencial" },
  vida: { href: "https://portal.seg-social.gob.es/wps/portal/importass/importass/Categorias/Vida+laboral+e+informes/Informes+sobre+tu+situacion+laboral/Informe+de+tu+vida+laboral", label: "Import@ss: informe de tu vida laboral" },
  sepeCita: { href: "https://sede.sepe.gob.es/portalSede/es/procedimientos-y-servicios/personas/proteccion-por-desempleo/cita-previa", label: "Sede del SEPE: cita previa de prestaciones" },
  sepeSol: { href: "https://sede.sepe.gob.es/portalSede/procedimientos-y-servicios/personas/proteccion-por-desempleo/solicitud-de-prestaciones.html", label: "Sede del SEPE: solicitud de prestaciones por internet" },
  imvReq: { href: "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7/requisitos?changeLanguage=es", label: "Seguridad Social: requisitos del ingreso mínimo vital" },
  imvSim: { href: "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/65850d68-8d06-4645-bde7-05374ee42ac7/simuladordelingresominimovital", label: "Seguridad Social: simulador del ingreso mínimo vital" },
  imvLey: { href: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-21007", label: "BOE: Ley 19/2021, del ingreso mínimo vital" },
};

const g = (x: Omit<Guide, "reviewedAt" | "disclaimer"> & { reviewedAt?: string }): Guide => ({ reviewedAt, disclaimer: DISCLAIMER, ...x });

export const GESTIONES_CLAVE_GUIDES: Guide[] = [
  g({
    id: "clave-registro",
    pack: "viaje",
    path: "/dni/clave-registrarse",
    h1: "Cómo registrarse en Cl@ve: app, carta de invitación u oficina",
    title: "Registrarse en Cl@ve en 2026: app, carta o videollamada",
    description: "Cómo darte de alta en Cl@ve gratis: con la app y tu DNI en vigor en minutos, con carta de invitación a casa, por videollamada o en una oficina de registro.",
    lead: "Cl@ve es la llave para hacer trámites por internet con Hacienda, la Seguridad Social, el SEPE o para pedir el voto por correo. Registrarse es gratis. Lo más rápido, si tienes DNI español en vigor, es la app Cl@ve con videoidentificación automática.",
    cta: { href: S.clave.href, label: "Registrarse en clave.gob.es" },
    secondaryCta: { href: "/dni/certificado-digital-fnmt", label: "Alternativa: certificado digital" },
    sources: [S.clave, S.claveVideo, S.claveCarta],
    related: [{ href: "/trabajo/vida-laboral", label: "Descargar la vida laboral" }, { href: "/elecciones/pedir-voto-por-correo-por-internet", label: "Pedir el voto por correo por internet" }, { href: "/dni", label: "DNI: precio y renovación" }],
    faqs: [
      { q: "¿Cuál es la forma más rápida de registrarse en Cl@ve?", a: "La app Cl@ve con videoidentificación automática, si eres español con DNI en vigor: te haces una foto del DNI y un vídeo selfie y quedas registrado en minutos con nivel básico." },
      { q: "¿Y si no puedo usar la app?", a: "Puedes pedir una carta de invitación a tu domicilio fiscal y completar el registro por internet con el código (CSV) que trae, hacerlo por videollamada en horario de oficina o ir a una oficina de registro (por ejemplo, Agencia Tributaria o Seguridad Social, normalmente con cita)." },
      { q: "¿Cuesta dinero?", a: "No. El registro en Cl@ve es gratuito. Desconfía de webs que cobren por darte de alta." },
    ],
    sections: [
      { id: "vias", title: "Las 4 formas de registrarte", paragraphs: ["Elige la que mejor encaje con tu documentación y tus dispositivos actuales. Las cuatro opciones conducen al mismo sistema oficial gratuito de identificación electrónica:"], lists: [["App Cl@ve con videoidentificación automática: la opción más rápida si tienes DNI español en vigor y teléfono móvil con cámara; recibes el alta de nivel básico en pocos minutos.", "Carta de invitación: la solicitas online introduciendo tu DNI/NIE y fecha de validez; llega por correo postal a tu domicilio fiscal y completas el registro introduciendo el código CSV de la carta.", "Videollamada con empleado público: disponible en horario laboral de lunes a viernes con cita o cola virtual, mostrando tu documento original ante la cámara del ordenador o móvil.", "Oficina de registro presencial: recomendable si necesitas nivel avanzado o ayudas con extranjeros sin videoidentificación; suele requerir cita previa en Agencia Tributaria, Seguridad Social o red de oficinas habilitadas."]] },
      { id: "niveles", title: "Diferencias entre nivel básico, avanzado y tipos de uso", paragraphs: ["Una vez dado de alta, no todos los trámites exigen el mismo nivel de seguridad dentro de Cl@ve:"], lists: [["Nivel básico (app o carta): permite consultar notificaciones, pedir vida laboral, presentar declaraciones sencillas y acceder a la mayoría de sedes electrónicas con Cl@ve Móvil (escaneo de QR o confirmación en la app) o Cl@ve PIN.", "Nivel avanzado (oficina o videollamada / DNIe): requerido para trámites que exigen mayor seguridad o utilizar Cl@ve Permanente con contraseña reforzada y código SMS.", "Alternativa con firma electrónica completa: si necesitas firmar contratos o solicitudes que no aceptan Cl@ve, combina tu acceso con el certificado software gratuito de la FNMT o el DNI electrónico activo."]] },
      { id: "despues", title: "Después de registrarte y errores frecuentes", paragraphs: ["Con Cl@ve podrás identificarte desde el móvil o el ordenador sin recordar decenas de contraseñas distintas. Si cambias de número de teléfono, actualiza tu móvil dentro del portal de gestión de Cl@ve antes de perder el acceso al antiguo para no bloquear los códigos de verificación por SMS o las confirmaciones de la aplicación."] },
    ],
  }),
  g({
    id: "certificado-fnmt",
    pack: "viaje",
    path: "/dni/certificado-digital-fnmt",
    h1: "Certificado digital FNMT: cómo obtenerlo gratis paso a paso",
    title: "Certificado digital FNMT persona física: pasos en 2026",
    description: "Pide el certificado digital de la FNMT gratis: solicitud online, acreditar tu identidad (oficina o videollamada) y descarga en el mismo ordenador y navegador.",
    lead: "El certificado digital de persona física de la FNMT es gratuito y sirve para firmar y hacer casi cualquier trámite online. Son tres pasos: lo solicitas en la web de la FNMT, acreditas tu identidad y lo descargas en el mismo ordenador y navegador.",
    cta: { href: S.fnmt.href, label: "Solicitar en la sede de la FNMT" },
    secondaryCta: { href: "/dni/clave-registrarse", label: "Alternativa: Cl@ve" },
    sources: [S.fnmt, S.fnmtFaq],
    related: [{ href: "/dni/clave-registrarse", label: "Registrarse en Cl@ve" }, { href: "/extranjeria/certificado-digital-nie", label: "Certificado digital con NIE" }, { href: "/trabajo/vida-laboral", label: "Descargar la vida laboral" }],
    faqs: [
      { q: "¿Cuánto cuesta el certificado digital de la FNMT?", a: "Nada. El certificado de persona física de la FNMT es gratuito." },
      { q: "¿Qué llevo a la oficina para acreditar mi identidad?", a: "El código de solicitud que te llega por correo y tu DNI, pasaporte o carné de conducir. Si eres extranjero, tu NIE o tarjeta de extranjero y el pasaporte." },
      { q: "¿Por qué no puedo descargarlo?", a: "Tiene que descargarse en el mismo ordenador, con el mismo usuario y el mismo navegador con los que lo solicitaste, y con el configurador de la FNMT instalado." },
    ],
    sections: [
      { id: "pasos", title: "Los 3 pasos para obtenerlo en tu ordenador", paragraphs: ["Así se solicita y descarga el certificado en archivo software gratuito desde la sede de la FNMT:"], lists: [["1. Instalación y solicitud previa: descarga e instala el Configurador FNMT-RCM oficial (imprescindible para generar las claves en tu equipo) y rellena tu DNI o NIE y correo en la web de la FNMT. Recibirás un código de solicitud de 9 dígitos.", "2. Acreditación de identidad: acude presencialmente con el código de solicitud y tu documento original en vigor a una oficina autorizada (AEAT, Seguridad Social o ayuntamientos con convenio, normalmente con cita previa), o utiliza la acreditación por video-identificación en la app habilitada (modalidad que puede aplicar una tarifa específica de verificación por vídeo frente a la oficina gratuita).", "3. Descarga e instalación final: entra desde el mismo ordenador, mismo usuario del sistema operativo y mismo navegador usado al principio, introduce tus datos y el código de solicitud y descarga el certificado."]] },
      { id: "copia-errores", title: "Copia de seguridad y fallos más habituales", paragraphs: ["Justo después de instalarlo en tu equipo, exporta una copia de seguridad en formato .p12 o .pfx protegida con contraseña en un lugar seguro: te permitirá trasladar el certificado a otro ordenador o recuperarlo si formateas el equipo."], lists: [["No actualices ni cambies de navegador entre el paso 1 y el paso 3, ni limpies las claves locales antes de descargar el archivo.", "En macOS o Windows, verifica en los almacenes de certificados que no hayas caducado el certificado raíz de la FNMT o superado los días límite tras acreditar la identidad.", "La renovación online gratuita antes de que caduque evita volver a desplazarte presencialmente."]] },
    ],
  }),
  g({
    id: "vida-laboral",
    reviewedAt: "2026-10-20",
    pack: "trabajo",
    path: "/trabajo/vida-laboral",
    h1: "Informe de vida laboral: cómo descargarlo por SMS, Cl@ve o certificado",
    title: "Vida laboral por SMS: descárgala gratis paso a paso (2026)",
    description: "Descarga la vida laboral por SMS en Import@ss con tu DNI o NIE, fecha de nacimiento y móvil registrado. Qué hacer si tu móvil no está dado de alta.",
    lead: "El informe de vida laboral se descarga gratis y al momento en Import@ss, el portal de la Seguridad Social. Si tienes tu móvil registrado allí, basta con un SMS. Si no, usa Cl@ve o un certificado digital.",
    cta: { href: S.vida.href, label: "Ir a Import@ss" },
    secondaryCta: { href: "/dni/clave-registrarse", label: "Registrarse en Cl@ve" },
    sources: [S.vida],
    related: [{ href: "/trabajo/cita-previa-sepe", label: "Cita previa del SEPE" }, { href: "/certificado-empresa-sepe", label: "Certificado de empresa para el SEPE" }, { href: "/trabajo/ingreso-minimo-vital", label: "Ingreso mínimo vital 2026" }, { href: "/trabajo/como-pedir-la-jubilacion", label: "Cómo pedir la jubilación en 2026" }, { href: "/trabajo/revalorizacion-pensiones-2026", label: "Subida de las pensiones en 2026" }],
    faqs: [
      { q: "¿Cómo saco la vida laboral sin certificado digital?", a: "Por SMS: en Import@ss elige la opción de vía SMS, escribe tu DNI o NIE, tu fecha de nacimiento y el móvil que tienes registrado en la Seguridad Social, y recibirás un código para descargar el PDF." },
      { q: "¿Y si mi móvil no está registrado en la Seguridad Social?", a: "Import@ss permite comunicarlo sin identificación electrónica, con una foto de tu documento y un selfie. Cuando lo validen, ya podrás usar la vía SMS." },
      { q: "¿Tiene coste?", a: "No. El informe es gratuito en la web oficial." },
      { q: "¿Aparecen los años trabajados en el extranjero o la mili?", a: "No. El informe de vida laboral no recoge periodos en el extranjero, el servicio militar ni la prestación social sustitutoria. Si nunca has estado de alta en la Seguridad Social, no hay informe que descargar." },
      { q: "¿Me la pueden mandar a casa?", a: "Sí. En Import@ss puedes pedir que te envíen el informe por correo al domicilio que tengas comunicado a la Tesorería General de la Seguridad Social, y consultar después el estado de la solicitud." },
      { q: "Falta una empresa en mi vida laboral, ¿qué hago?", a: "Desde la misma página de Import@ss puedes solicitar la incorporación o modificación de datos si detectas errores. Guarda nóminas o contratos de ese periodo por si te los piden." },
    ],
    sections: [
      { id: "sms-pasos", title: "Vida laboral por SMS, paso a paso", paragraphs: ["Es la vía más rápida si no tienes Cl@ve ni certificado. Solo funciona si tu móvil está registrado en la Seguridad Social."], lists: [["Entra en Import@ss y busca «Informe de tu vida laboral» dentro de «Vida laboral e informes».", "Elige identificarte con la opción Vía SMS.", "Escribe tu DNI o NIE, tu fecha de nacimiento y el móvil que tienes registrado.", "Introduce el código que te llega por SMS.", "Descarga el PDF: puedes pedir la vida laboral completa o acotada a unas fechas."]] },
      { id: "que-incluye", title: "Qué incluye el informe", paragraphs: ["Todas tus situaciones de alta y baja en los distintos regímenes de la Seguridad Social y el número de días que has estado de alta. Puedes pedirlo en cualquier momento."], lists: [["No incluye periodos trabajados en el extranjero.", "No incluye el servicio militar ni la prestación social sustitutoria.", "Si nunca has estado de alta, no se puede obtener."]] },
      { id: "vias", title: "Tres formas de obtenerla", paragraphs: ["Todas en Import@ss, en Vida laboral e informes:"], lists: [["Vía SMS: DNI/NIE, fecha de nacimiento y móvil registrado.", "Con Cl@ve: identificación con Cl@ve Móvil o Cl@ve PIN.", "Con certificado digital o DNI electrónico."]] },
      { id: "para-que", title: "Para qué te la piden", paragraphs: ["Es habitual para pedir el paro, una hipoteca o alquiler, becas y ayudas, o para comprobar tus cotizaciones y días trabajados. Revisa que aparezcan todas tus empresas; si falta algo, consúltalo con la Seguridad Social."] },
    ],
  }),
  g({
    id: "cita-sepe",
    pack: "trabajo",
    path: "/trabajo/cita-previa-sepe",
    h1: "Cita previa del SEPE para el paro: cómo pedirla y alternativas",
    title: "Cita previa SEPE 2026: cómo pedirla para el paro",
    description: "Pide cita en el SEPE para el paro en su sede electrónica, o solicita la prestación sin cita por internet con Cl@ve, certificado o el formulario de presolicitud.",
    lead: "Para pedir el paro no siempre necesitas cita: puedes solicitarlo por internet en la sede del SEPE con Cl@ve o certificado digital, o enviar el formulario de presolicitud. Si prefieres ir a la oficina, la cita se pide en la sede electrónica del SEPE. Antes, inscríbete como demandante de empleo en tu comunidad.",
    cta: { href: S.sepeCita.href, label: "Pedir cita en la sede del SEPE" },
    secondaryCta: { href: S.sepeSol.href, label: "Pedir el paro por internet" },
    sources: [S.sepeCita, S.sepeSol],
    related: [{ href: "/certificado-empresa-sepe", label: "Certificado de empresa para el SEPE" }, { href: "/trabajo/vida-laboral", label: "Descargar la vida laboral" }, { href: "/modelo-finiquito", label: "Modelo de finiquito" }],
    faqs: [
      { q: "¿Puedo pedir el paro sin cita?", a: "Sí. Por internet en la sede del SEPE con Cl@ve, certificado digital o DNI electrónico, o con el formulario de presolicitud si no tienes identificación electrónica." },
      { q: "¿Qué tengo que hacer antes?", a: "Inscribirte como demandante de empleo en el servicio de empleo de tu comunidad autónoma." },
      { q: "¿Qué llevo a la cita?", a: "Tu DNI o NIE (y si eres extranjero, la TIE y el pasaporte). Ten a mano los datos de tu última empresa y de tu cuenta bancaria." },
    ],
    sections: [
      { id: "pasos", title: "Orden correcto tras finalizar tu contrato", paragraphs: ["Seguir los pasos previos evita que tu solicitud quede bloqueada o devuelta por falta de inscripción autonómica:"], lists: [["1. Alta como demandante de empleo: inscríbete primero en el servicio de empleo de tu comunidad autónoma (DARDE). Sin ese alta previa, el SEPE no tramita la prestación ni el subsidio.", "2. Certificado de empresa: comprueba que tu última empresa ha remitido por vía electrónica el certificado de empresa al SEPE (normalmente lo envía en los días siguientes al cese).", "3. Solicitud dentro de los 15 días hábiles: elige entre tramitar directamente la solicitud en la sede electrónica del SEPE (con Cl@ve, certificado o DNIe), usar el formulario oficial de presolicitud o reservar cita previa presencial.", "4. Conserva los justificantes: guarda el resguardo de presentación o confirmación de cita junto con el número de expediente para cualquier consulta posterior."]] },
      { id: "prestacion-vs-subsidio", title: "Documentación útil y qué tener preparado", paragraphs: ["Antes de entrar en la sede o acudir a la oficina, ten preparada la información básica para que el reconocimiento no sufra subsanaciones:"], lists: [["DNI, NIE o TIE en vigor y datos de los hijos a cargo (libro de familia o certificado de nacimiento) cuando puedan influir en los topes de cuantía.", "Número de cuenta bancaria (IBAN) en la que figures como titular para el ingreso mensual.", "Si pediste finiquito o indemnización o disfrutaste vacaciones no liquidadas tras la baja, ten presente que los días de vacaciones pagadas y no disfrutadas desplazan la fecha de inicio del plazo de solicitud."]] },
    ],
  }),
  g({
    id: "imv-2026",
    pack: "trabajo",
    path: "/trabajo/ingreso-minimo-vital",
    h1: "Ingreso mínimo vital 2026: cuánto se cobra, requisitos y cómo pedirlo",
    title: "Ingreso mínimo vital 2026: cuantía, requisitos y solicitud",
    description: "IMV 2026: renta garantizada de 733,60 € al mes para un adulto solo, según la Seguridad Social. Requisitos, cómo calcular lo que cobrarías y cómo solicitarlo.",
    lead: "El ingreso mínimo vital (IMV) completa los ingresos de tu hogar hasta una renta garantizada. Para un adulto que vive solo, la Seguridad Social indica 733,60 € al mes en 2026; cobras la diferencia entre esa cantidad y tus ingresos. Se pide en la sede de la Seguridad Social.",
    cta: { href: S.imvSim.href, label: "Simulador oficial del IMV" },
    secondaryCta: { href: S.imvReq.href, label: "Requisitos oficiales" },
    sources: [S.imvSim, S.imvReq, S.imvLey],
    related: [{ href: "/trabajo/cita-previa-sepe", label: "Cita previa del SEPE" }, { href: "/ayudas-por-gobierno/familias", label: "Ayudas a familias según cada gobierno" }, { href: "/dni", label: "DNI gratis para menores en hogares con IMV" }],
    faqs: [
      { q: "¿Cuánto se cobra del ingreso mínimo vital en 2026?", a: "Para un adulto solo, la renta garantizada es de 733,60 € al mes según la Seguridad Social. Lo que cobras es la diferencia entre esa cifra y los ingresos de tu hogar, si sale al menos 10 € al mes. Con más miembros, la cantidad sube." },
      { q: "¿Cómo sé si me corresponde?", a: "Usa el simulador oficial de la Seguridad Social: te pide los miembros del hogar, ingresos y patrimonio y te da una estimación." },
      { q: "¿Dónde se solicita?", a: "En la sede electrónica de la Seguridad Social (con o sin certificado digital) o en sus oficinas. Es gratuito." },
    ],
    sections: [
      { id: "requisitos", title: "Requisitos básicos para la unidad de convivencia", paragraphs: ["La Seguridad Social comprueba simultáneamente la residencia, el nivel de rentas del ejercicio anterior y el patrimonio neto de toda la unidad de convivencia:"], lists: [["Residencia legal y efectiva en España de forma continuada durante al menos el año inmediatamente anterior a la solicitud (con excepciones reguladas como menores incorporados por nacimiento o víctimas de violencia).", "Vulnerabilidad económica: los ingresos computables anuales del hogar deben quedar por debajo de la renta garantizada aplicable según el número de adultos y menores.", "No superar los límites máximos de patrimonio neto ni las pruebas de activos societarios reguladas en la Ley 19/2021 (la vivienda habitual queda excluida de ese cómputo).", "Haber solicitado previamente las pensiones y prestaciones vigentes a las que se pudiera tener derecho (salvo salarios sociales o rentas autonómicas)."]] },
      { id: "calculo", title: "Cómo se calcula la cuantía mensual en 2026", paragraphs: ["La cuantía es la diferencia mensual entre la renta garantizada para tu composición familiar y el conjunto de ingresos computables del hogar (siempre que la diferencia alcance al menos 10 € al mes). Para un adulto solo la renta garantizada de referencia en 2026 publicada por la Seguridad Social es de 733,60 €/mes, incrementándose con cada miembro adicional y con complementos específicos."], lists: [["Complemento de ayuda para la infancia (CAPI): tramo adicional mensual por cada menor de edad según franja de edad, compatible incluso cuando se superan ligeramente los ingresos del IMV base.", "Complemento de monoparentalidad o discapacidad reconocida igual o superior al 65 % según baremos de la Seguridad Social.", "Comprueba tu caso exacto paso a paso en el simulador oficial de la Seguridad Social antes de presentar la solicitud con DNI/NIE, certificado de empadronamiento colectivo y libro de familia."]] },
    ],
  }),
];
