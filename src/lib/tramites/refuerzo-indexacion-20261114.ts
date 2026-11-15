import type { Guide, GuideSection } from "@/lib/tramites/types";

/**
 * Refuerzo de contenido 14-11-2026 (páginas clave «Rastreada: actualmente sin indexar» en GSC).
 * Solo cuerpo: NO cambia path, title, description ni h1 de ninguna guía
 * (protegidos: programas-electorales-29n; title de tarjeta-censal-cuando-llega hasta el 16-11).
 * Fuentes comprobadas con curl el 14-11-2026: calendario de la JEC (PDF), nota del INE del 9-10-2026,
 * LOREG (BOE), BOE-A-2023-18907 (resumen de resultados del 23-J, cuadro I), mi.democracia21.es/programa,
 * Infobae 13-11-2026 y Expansión 12-11-2026. Las webs de Vox, PSOE y Podemos no permiten la comprobación automática.
 * Orden de partidos: votos en las generales de 2023. Sin valoraciones ni recomendación de voto.
 */
export const REFUERZO_20261114 = "2026-11-14";

const LOREG = "https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672";
const SRC = {
  jec: { href: "https://www.juntaelectoralcentral.es/cs/jec/documentos/eg2026_calendario.pdf", label: "Junta Electoral Central: calendario electoral de las elecciones generales 2026" },
  ine: { href: "https://www.ine.es/dyngs/Prensa/EG2026.htm", label: "INE, 09-10-2026: nota de la Oficina del Censo Electoral para el 29-N" },
  boe2023: { href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2023-18907", label: "BOE-A-2023-18907: resumen de resultados de las generales del 23 de julio de 2023 (Junta Electoral Central, cuadro I)" },
  l26: { href: `${LOREG}#aveintiseis`, label: "LOREG, artículo 26: sorteo de los miembros de mesa" },
  l72: { href: `${LOREG}#asetentaydos`, label: "LOREG, artículo 72: solicitud del voto por correo" },
  l84: { href: `${LOREG}#aochentaycuatro`, label: "LOREG, artículo 84: horario de votación" },
  l85: { href: `${LOREG}#aochentaycinco`, label: "LOREG, artículo 85: cómo se acredita el derecho a votar" },
  l69: { href: `${LOREG}#asesentaynueve`, label: "LOREG, artículo 69.7: prohibición de publicar sondeos" },
  ppPdf: { href: "https://www.pp.es/wp-content/uploads/2026/11/LA-RECONSTRUCCION-NACIONAL.pdf", label: "pp.es: «La Reconstrucción Nacional», programa del PP para el 29-N (PDF)" },
  psoe: { href: "https://www.expansion.com/elecciones/elecciones-generales/2026/11/12/sanchez-presentara-domingo-programa-psoe-frenar-ultraderecha.html", label: "Expansión, 12-11-2026: el PSOE presentará su programa el domingo 15 en Alcorcón" },
  vox: { href: "https://www.voxespana.es/abascal/es-sentido-comun-estas-son-las-medidas-de-vox-para-el-29n-20261112", label: "voxespana.es, 12-11-2026: «Es sentido común», programa de Vox para el 29-N" },
  voxPrensa: { href: "https://www.infobae.com/espana/2026/11/13/consulta-en-pdf-el-programa-electoral-de-vox-deportacion-de-migrantes-prioridad-nacional-y-derogacion-de-leyes-de-genero/", label: "Infobae, 13-11-2026: Vox presenta su programa para el 29-N" },
  d21: { href: "https://mi.democracia21.es/programa", label: "democracia21.es: «La España que merecemos», programa de Democracia 21 (14-11-2026)" },
};

/** Estado de los programas a 15-11-2026, en el orden de votos de 2023. Mismo formato para todos. */
export const PROGRAMAS_ESTADO_20261114: { partido: string; path: string; estado: string; ficha: string }[] = [
  { partido: "PP", path: "/elecciones/promesas/partido-pp", estado: "presentado el 10 de noviembre («La Reconstrucción Nacional», PDF en pp.es)", ficha: "Programa para el 29-N: presentado el 10 de noviembre de 2026 («La Reconstrucción Nacional», PDF en pp.es). Las medidas de esta ficha son anteriores al programa y aún no incluyen las suyas." },
  { partido: "PSOE", path: "/elecciones/promesas/partido-psoe", estado: "no localizado publicado a 15 de noviembre por la mañana; lo presenta hoy domingo 15 de noviembre en Alcorcón (11:30, polideportivo Los Cantos)", ficha: "Programa para el 29-N: no localizado publicado a 15 de noviembre de 2026 por la mañana; el partido lo presenta hoy domingo 15 de noviembre en Alcorcón (11:30, polideportivo Los Cantos). Las medidas de esta ficha son anteriores al programa." },
  { partido: "Vox", path: "/elecciones/promesas/partido-vox", estado: "presentado el 12 de noviembre («Es sentido común», 13 áreas)", ficha: "Programa para el 29-N: presentado el 12 de noviembre de 2026 («Es sentido común», 13 áreas, en voxespana.es). Las medidas de esta ficha son anteriores al programa y aún no incluyen las suyas." },
  { partido: "Frente Amplio", path: "/elecciones/promesas/partido-frente-amplio", estado: "no localizado a 15 de noviembre (frenteamplio.info no lo enlaza)", ficha: "Programa para el 29-N: no localizado a 15 de noviembre de 2026 (su web, frenteamplio.info, no lo enlaza). Las medidas de esta ficha salen de actos y notas." },
  { partido: "Podemos", path: "/elecciones/promesas/partido-podemos", estado: "no localizado a 15 de noviembre como documento completo", ficha: "Programa para el 29-N: no localizado a 15 de noviembre de 2026 como documento completo (su web no permite la comprobación automática). Las medidas de esta ficha salen de actos y notas." },
  { partido: "Democracia 21", path: "/elecciones/promesas/partido-democracia-21", estado: "presentado el 14 de noviembre («La España que merecemos», cinco bloques y 32 temas)", ficha: "Programa para el 29-N: presentado el 14 de noviembre de 2026 («La España que merecemos», cinco bloques y 32 temas, en democracia21.es). Las medidas de esta ficha son anteriores al programa y aún no incluyen las suyas." },
];

const FECHAS_QUE_QUEDAN: string[] = [
  "Del 13 al 27 de noviembre: campaña electoral.",
  "Hasta el 19 de noviembre: solicitud del voto por correo en cualquier oficina de Correos (LOREG, artículo 72).",
  "Del 9 al 22 de noviembre: la Oficina del Censo Electoral envía por correo certificado la documentación a quien pidió el voto por correo.",
  "Del 19 al 28 de noviembre: los ayuntamientos exponen, y se publican en internet, las relaciones definitivas de secciones y mesas.",
  "Hasta el 25 de noviembre: envío del voto por correo desde Correos.",
  "Del 24 al 28 de noviembre: prohibido publicar sondeos electorales (LOREG, artículo 69.7).",
  "28 de noviembre: jornada de reflexión.",
  "29 de noviembre: votación, de 9:00 a 20:00 (LOREG, artículo 84).",
  "Del 4 al 7 de diciembre: escrutinio general en las Juntas Electorales Provinciales.",
];

type Refuerzo = {
  lead?: string;
  replace?: [string, string][];
  sections?: GuideSection[];
  /** id de la sección tras la que se insertan las nuevas; si no existe, van al final. */
  after?: string;
  /** id de la sección antes de la que se insertan (tiene prioridad sobre after). */
  before?: string;
  /** Nuevos títulos de secciones existentes (por id). */
  retitle?: Record<string, string>;
  faqs?: Guide["faqs"];
  sources?: Guide["sources"];
  related?: Guide["related"];
};

const NO_VOTO: Refuerzo = {
  replace: [
    ["el plazo para pedirlo como temporalmente ausente acaba el 31 de octubre", "el plazo para pedirlo como temporalmente ausente acabó el 31 de octubre"],
  ],
  after: "resumen",
  sections: [
    {
      id: "cuantos-no-votaron-2023",
      title: "Cuánta gente no votó en las últimas generales",
      paragraphs: [
        "En las generales del 23 de julio de 2023 no votaron 12.517.011 personas: un 33,41 % del censo. Abstenerse no tiene multa ni sanción en España, y esas abstenciones no se repartieron entre los partidos.",
        "Los datos salen del resumen oficial de resultados que la Junta Electoral Central publicó en el BOE (BOE-A-2023-18907, cuadro I). El censo incluye a los residentes en el extranjero. Los porcentajes los hemos calculado nosotros con esas cifras.",
      ],
      table: {
        caption: "Congreso, 23 de julio de 2023: censo, votantes y tipos de voto (total de España)",
        head: ["Concepto", "Personas o votos", "Fuente"],
        rows: [
          { cells: ["Electores (censo total)", "37.469.458"], source: SRC.boe2023 },
          { cells: ["Votantes", "24.952.447 (66,59 % del censo)"], source: SRC.boe2023 },
          { cells: ["No votaron (abstención)", "12.517.011 (33,41 % del censo)"], source: SRC.boe2023 },
          { cells: ["Votos válidos (a candidaturas y en blanco)", "24.688.087"], source: SRC.boe2023 },
          { cells: ["Votos en blanco", "200.673"], source: SRC.boe2023 },
          { cells: ["Votos nulos", "264.360"], source: SRC.boe2023 },
        ],
      },
    },
    {
      id: "ejemplo-madrid-2023",
      title: "Ejemplo real: qué contó en Madrid en 2023",
      paragraphs: [
        "En la circunscripción de Madrid, en 2023, había 5.224.561 electores y votaron 3.639.500. Es decir, 1.585.061 personas no votaron. Esas personas no cuentan en ningún cálculo.",
        "Para entrar en el reparto de escaños, una lista necesita al menos el 3 % de los votos válidos de su provincia (LOREG, artículo 163). En Madrid hubo 3.608.673 votos válidos, así que la barrera quedó en unos 108.260 votos.",
        "Los 28.960 votos en blanco de Madrid formaban parte de esos votos válidos: subieron la barrera en unos 869 votos. Los 30.827 votos nulos y la abstención no la movieron.",
        "Cálculo propio con el cuadro I del BOE-A-2023-18907. Sirve para entender la regla; no es una previsión del 29-N.",
      ],
    },
    {
      id: "lo-que-no-cambia",
      title: "Si no votas, esto no cambia",
      paragraphs: [
        "Ninguna norma electoral liga el voto a otros trámites. Estas son las dudas más habituales:",
      ],
      lists: [[
        "Sigues en el censo. El censo electoral se forma con el padrón, no con haber votado antes.",
        "Te pueden seguir sorteando para la mesa. El sorteo se hace entre todas las personas de la lista de electores de cada mesa, voten o no (LOREG, artículo 26.2).",
        "No hay que justificar nada. La LOREG no pide ninguna explicación a quien no vota.",
        "No hay participación mínima. Los escaños se reparten con los votos válidos, voten muchos o pocos (LOREG, artículo 163).",
      ]],
    },
    {
      id: "fechas-que-quedan",
      title: "Si quieres votar: fechas que quedan",
      paragraphs: ["Fechas del calendario oficial de la Junta Electoral Central para el 29-N:"],
      lists: [FECHAS_QUE_QUEDAN],
    },
  ],
  faqs: [
    { q: "¿Cuánta gente no votó en las generales de 2023?", a: "12.517.011 personas, un 33,41 % del censo, según el resumen oficial de resultados publicado en el BOE (BOE-A-2023-18907). La abstención no tiene sanción." },
    { q: "Si vota muy poca gente, ¿se repiten las elecciones?", a: "No. La LOREG no fija una participación mínima para las generales: los escaños se reparten con los votos válidos de cada provincia (artículo 163)." },
    { q: "¿Tengo que justificar por qué no he votado?", a: "No. La LOREG no pide ninguna justificación a quien no vota. Solo tienen que justificar su ausencia los miembros de mesa." },
    { q: "Si no voto, ¿me pueden tocar mesa?", a: "Sí. El sorteo se hace entre todas las personas de la lista de electores de la mesa, hayan votado antes o no (LOREG, artículo 26.2)." },
  ],
  sources: [SRC.boe2023, SRC.l26, SRC.l84, SRC.l69, SRC.jec],
};

const TARJETA: Refuerzo = {
  after: "en-resumen",
  lead: "Respuesta corta: la Oficina del Censo Electoral envía la tarjeta censal desde el 2 de noviembre de 2026. Indica tu sección, tu mesa y el local donde votas. No es obligatorio llevarla: para votar basta el DNI, el pasaporte o el carné de conducir con foto.",
  replace: [
    ["La Oficina del Censo Electoral empieza a enviarla el 2 de noviembre de 2026 (nota del INE) y el reparto dura varios días. Hasta mediados de noviembre es normal no tenerla.", "La Oficina del Censo Electoral la envía desde el 2 de noviembre de 2026 (nota del INE). El INE no da una fecha de llegada: depende del reparto postal."],
    ["La Oficina del Censo Electoral (INE) envía la tarjeta censal a partir del 2 de noviembre de 2026", "La Oficina del Censo Electoral (INE) envía la tarjeta censal desde el 2 de noviembre de 2026"],
  ],
  sections: [
    {
      id: "si-aun-no-llega",
      title: "Si a 14 de noviembre aún no te ha llegado",
      paragraphs: [
        "No la necesitas para votar. Lo único importante es saber en qué mesa votas. Hazlo en este orden:",
      ],
      lists: [[
        "Consulta tu mesa en la sede del INE. Con Cl@ve ves tu inscripción; sin identificarte, la consulta de mesas y locales te dice qué mesa corresponde a una dirección.",
        "Del 19 al 28 de noviembre, mira las listas definitivas de secciones y mesas: las exponen los ayuntamientos y se publican en internet (calendario de la Junta Electoral Central).",
        "Si no apareces o la dirección es antigua, llama a la Delegación Provincial de la Oficina del Censo Electoral: 900 343 232.",
        "El 29 de noviembre, ve a tu mesa con el DNI, el pasaporte o el carné de conducir originales con foto.",
      ]],
    },
    {
      id: "que-dice-la-ley",
      title: "Por qué no hace falta la tarjeta: lo que dice la ley",
      paragraphs: [
        "El artículo 39.7 de la LOREG obliga a la Oficina del Censo a enviarte la tarjeta. Pero no la convierte en un requisito para votar.",
        "El artículo 85.1 dice cómo se acredita el derecho a votar: estar en la lista del censo de tu mesa e identificarte con el DNI, el pasaporte o el permiso de conducir con foto. La tarjeta censal no aparece en esa lista.",
        "Por eso, si la pierdes o no llega, no hay duplicado: no hace falta.",
      ],
    },
    {
      id: "si-no-vas-a-estar",
      title: "Si el 29 no vas a estar: la tarjeta no sirve para el voto por correo",
      paragraphs: [
        "El voto por correo se pide hasta el 19 de noviembre: en cualquier oficina de Correos, en persona y con tu DNI (LOREG, artículo 72), o en la web de Correos con certificado digital o DNI electrónico. No hace falta la tarjeta censal.",
        "Si ya lo pediste, la documentación llega por correo certificado entre el 9 y el 22 de noviembre. En la sede del INE puedes consultar, sin certificado electrónico, el estado de tu voto por correo y el número de envío certificado (nota del INE). El voto se envía desde Correos hasta el 25 de noviembre.",
      ],
    },
  ],
  faqs: [
    { q: "¿Puedo votar en otra mesa si no me llega la tarjeta?", a: "No. Votas en la mesa en cuya lista del censo estás (LOREG, artículo 85.1), te llegue la tarjeta o no. Consulta cuál es en la sede del INE." },
    { q: "¿Necesito la tarjeta censal para pedir el voto por correo?", a: "No. Se pide hasta el 19 de noviembre de 2026 en una oficina de Correos con tu DNI (LOREG, artículo 72) o en la web de Correos con certificado digital o DNI electrónico." },
    { q: "¿Dónde veo el estado de mi voto por correo?", a: "En la sede electrónica del INE, sin certificado electrónico: muestra el estado y el número de envío certificado si ya se ha enviado a Correos." },
  ],
  sources: [SRC.l85, SRC.l72, SRC.ine],
};

const PROGRAMAS: Refuerzo = {
  lead: "Respuesta corta: a 15 de noviembre de 2026, de los seis partidos que comparamos, el PP (10 de noviembre), Vox (12 de noviembre) y Democracia 21 (14 de noviembre) han presentado su programa para el 29-N. El PSOE lo presenta hoy domingo 15 de noviembre en Alcorcón; a esta hora no lo hemos localizado publicado. De Frente Amplio y Podemos no hemos localizado el programa completo. Fuera de esos seis, el BNG lo tiene en PDF en bng.gal y ERC presentó el suyo el 5 de noviembre. El «Contrato con España» del PP no es su programa. Debajo, lo que cada partido ha propuesto en mítines y actos, con fuente y fecha.",
  before: "estado",
  retitle: { estado: "Antes del 15 de noviembre: qué se había publicado a 10 de noviembre" },
  sections: [
    {
      id: "estado-20261114",
      title: "Estado a 15 de noviembre: los seis partidos que comparamos",
      paragraphs: [
        "Lo hemos comprobado el 15 de noviembre por la mañana en las webs oficiales de los partidos y, cuando no permiten la comprobación automática (Vox, PSOE y Podemos), en sus notas y en la prensa. El orden es el de votos en las generales de 2023, como en el resto de la web.",
      ],
      table: {
        caption: "Programas para el 29-N a 15 de noviembre de 2026 (orden por votos en 2023)",
        head: ["Partido", "Programa", "Fuente"],
        rows: [
          { cells: ["PP", PROGRAMAS_ESTADO_20261114[0].estado], source: SRC.ppPdf },
          { cells: ["PSOE", PROGRAMAS_ESTADO_20261114[1].estado], source: SRC.psoe },
          { cells: ["Vox", PROGRAMAS_ESTADO_20261114[2].estado], source: SRC.vox },
          { cells: ["Frente Amplio", PROGRAMAS_ESTADO_20261114[3].estado], source: { href: "https://frenteamplio.info/", label: "frenteamplio.info (consultado el 15-11-2026)" } },
          { cells: ["Podemos", PROGRAMAS_ESTADO_20261114[4].estado], source: { href: "https://podemos.info/", label: "podemos.info (no permite la comprobación automática)" } },
          { cells: ["Democracia 21", PROGRAMAS_ESTADO_20261114[5].estado], source: SRC.d21 },
        ],
      },
    },
    {
      id: "como-saber-si-es-oficial",
      title: "Cómo saber si un programa es el oficial",
      paragraphs: [
        "Circulan resúmenes, capturas y documentos que no son el programa. Antes de fiarte, comprueba estas cuatro cosas:",
      ],
      lists: [[
        "Que esté en la web oficial del partido o lo enlace su cuenta oficial, no solo una noticia o una captura.",
        "Que diga que es para las generales del 29 de noviembre de 2026, no para otras elecciones ni de otro año.",
        "Que el partido lo llame programa. Un decálogo, un contrato o un plan de cinco puntos no lo es.",
        "Que tenga fecha. Si un partido lo cambia, manda la versión más reciente de su web.",
      ]],
    },
    {
      id: "que-dice-la-ley-programas",
      title: "¿Están obligados a publicar un programa?",
      paragraphs: [
        "No. La LOREG regula las candidaturas, la campaña y la votación, pero no obliga a presentar un programa ni le pone fecha. Cada partido decide cuándo lo publica, o si lo publica.",
        "Lo que sí tiene fecha es la campaña: del 13 al 27 de noviembre. Del 24 al 28 de noviembre no se pueden publicar sondeos (artículo 69.7). Las encuestas no son resultados.",
      ],
    },
  ],
  faqs: [
    { q: "¿Qué partidos han publicado ya su programa para el 29-N?", a: "A 15 de noviembre de 2026, de los seis que comparamos: PP (10 de noviembre), Vox (12 de noviembre) y Democracia 21 (14 de noviembre). El PSOE lo presenta hoy 15 de noviembre en Alcorcón; a esta hora no lo hemos localizado publicado. De Frente Amplio y Podemos no hemos localizado el programa completo." },
    { q: "¿Cuándo presenta el PSOE su programa?", a: "Hoy domingo 15 de noviembre, a las 11:30, en el polideportivo Los Cantos de Alcorcón (EFE, 15-11; Alcorcón Hoy, 10-11). A esta hora no lo hemos localizado publicado." },
    { q: "¿Es obligatorio que los partidos publiquen un programa?", a: "No. Ninguna ley obliga a presentarlo ni fija una fecha." },
  ],
  sources: [SRC.ppPdf, SRC.psoe, SRC.vox, SRC.voxPrensa, SRC.d21, SRC.jec, SRC.l69],
};

const CALENDARIO: Refuerzo = {
  before: "calendario-jec-tabla",
  sections: [
    {
      id: "donde-estamos-20261114",
      title: "Dónde estamos a 14 de noviembre",
      paragraphs: [
        "Ya han pasado la consulta del censo (del 12 al 19 de octubre), la presentación y proclamación de candidaturas (BOE del 3 de noviembre) y el sorteo de mesas (del 31 de octubre al 4 de noviembre). La campaña empezó el 13 de noviembre.",
        "Lo que queda, según el calendario de la Junta Electoral Central:",
      ],
      lists: [FECHAS_QUE_QUEDAN],
    },
  ],
  faqs: [
    { q: "¿Hasta cuándo puedo pedir el voto por correo?", a: "Hasta el 19 de noviembre de 2026, en cualquier oficina de Correos (calendario de la Junta Electoral Central; LOREG, artículo 72)." },
  ],
  sources: [SRC.l72, SRC.l84],
};

const CENSO: Refuerzo = {
  sections: [
    {
      id: "que-puedes-hacer-ahora",
      title: "Qué puedes hacer ahora (a 14 de noviembre)",
      paragraphs: [
        "El plazo para reclamar ya cerró, pero todavía puedes comprobar dónde votas:",
      ],
      lists: [[
        "Sede del INE con Cl@ve: tu inscripción y, si vives en España, tu mesa y la dirección del local.",
        "Sede del INE sin identificarte: la consulta general de mesas y locales electorales.",
        "Del 19 al 28 de noviembre: las relaciones definitivas de secciones y mesas, expuestas en los ayuntamientos y en internet (calendario de la Junta Electoral Central).",
        "Por teléfono: las delegaciones provinciales de la Oficina del Censo Electoral atienden en el 900 343 232 (nota del INE).",
        "Si votas por correo, la sede del INE muestra el estado de tu voto y el número de envío certificado.",
      ]],
    },
    {
      id: "censo-29n-cifras",
      title: "El censo del 29-N en cifras (INE)",
      paragraphs: [
        "Según la Oficina del Censo Electoral, el 29 de noviembre pueden votar 38.728.356 electores. De ellos, 35.958.711 residen en España y 2.769.645 en el extranjero.",
        "Entre los residentes en España, 1.615.127 personas pueden votar por primera vez en unas generales.",
        "Los residentes en el extranjero (CERA) votan sin solicitud previa. Pueden depositar el voto en urna en su consulado del 21 al 26 de noviembre.",
      ],
    },
  ],
  faqs: [
    { q: "¿Cuántas personas pueden votar el 29-N?", a: "38.728.356 electores, según el INE: 35.958.711 residentes en España y 2.769.645 en el extranjero." },
    { q: "¿Puedo saber mi mesa sin Cl@ve?", a: "Sí. La sede del INE tiene una consulta general de mesas y locales electorales que no pide identificación. Para confirmar tu inscripción, usa la consulta con Cl@ve." },
  ],
  sources: [SRC.jec, SRC.l85],
};

const REFUERZOS: Record<string, Refuerzo> = {
  "/elecciones/que-pasa-si-no-voto": NO_VOTO,
  "/elecciones/tarjeta-censal-cuando-llega": TARJETA,
  "/elecciones/programas-electorales-29n": PROGRAMAS,
  "/elecciones/calendario-29-noviembre": CALENDARIO,
  "/elecciones/consultar-censo-electoral": CENSO,
};

/** Rutas cuyo cuerpo se amplía aquí (además de las seis fichas de partido). */
export const REFORZADAS_20261114 = new Set(Object.keys(REFUERZOS));

function rep(s: string, pairs: [string, string][] = []): string {
  return pairs.reduce((acc, [a, b]) => acc.split(a).join(b), s);
}

function uniqBy<T>(items: T[], key: (x: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((x) => (seen.has(key(x)) ? false : (seen.add(key(x)), true)));
}

/** Ficha de partido: estado del programa a 15-11 (los seis a la vez, mismo formato). */
function reforzarFicha(g: Guide): Guide {
  const e = PROGRAMAS_ESTADO_20261114.find((x) => x.path === g.path);
  if (!e) return g;
  const sections = g.sections.map((s) => ({
    ...s,
    paragraphs: s.paragraphs.map((p) => (/^Programa para el 29-N: pendiente de programa/.test(p) ? e.ficha : p)),
  }));
  const lead = g.lead.replace(/; su programa completo para el 29-N está pendiente\./, `. Programa del 29-N, a 15 de noviembre de 2026: ${e.estado}.`);
  return { ...g, reviewedAt: "2026-11-15", lead, sections };
}

export function reforzarIndexacion20261114(g: Guide): Guide {
  if (g.path.startsWith("/elecciones/promesas/partido-")) return reforzarFicha(g);
  const r = REFUERZOS[g.path];
  if (!r) return g;
  const base = g.sections.map((s) => ({
    ...s,
    title: r.retitle?.[s.id] ?? s.title,
    paragraphs: s.paragraphs.map((p) => rep(p, r.replace)),
    lists: s.lists?.map((l) => l.map((x) => rep(x, r.replace))),
  }));
  const extra = (r.sections ?? []).filter((s) => !base.some((b) => b.id === s.id));
  const bi = r.before ? base.findIndex((s) => s.id === r.before) : -1;
  const ai = r.after ? base.findIndex((s) => s.id === r.after) : -1;
  const at = bi >= 0 ? bi : ai >= 0 ? ai + 1 : base.length;
  const sections = [...base.slice(0, at), ...extra, ...base.slice(at)];
  return {
    ...g,
    reviewedAt: g.path === "/elecciones/programas-electorales-29n" ? "2026-11-15" : REFUERZO_20261114,
    lead: r.lead ?? rep(g.lead, r.replace),
    sections,
    faqs: uniqBy([...(g.faqs ?? []), ...(r.faqs ?? [])], (f) => f.q),
    sources: uniqBy([...(g.sources ?? []), ...(r.sources ?? [])], (s) => s.href),
    related: r.related ? uniqBy([...g.related, ...r.related], (x) => x.href) : g.related,
  };
}
