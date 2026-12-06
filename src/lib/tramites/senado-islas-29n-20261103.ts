import type { Guide } from "@/lib/tramites/types";

const BOE = { href: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23103", label: "BOE-A-2026-23103: candidaturas proclamadas (3 de noviembre de 2026)" };
const LOREG166 = { href: "https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672#acientosesentayseis", label: "BOE: LOREG, artículo 166: cuántos candidatos puedes marcar en el Senado" };
const R = "2026-11-03";
const BY = "Por Equipo RutaTrámite. Última revisión: 3 de noviembre de 2026.";
export const P_SENADO_ISLAS = "/elecciones/candidatos-senado-islas-29n";

function islandTable(caption: string, rows: [string, string][]) {
  return {
    caption,
    head: ["Partido o coalición", "Titulares"],
    rows: rows.map(([partido, titulares]) => ({ cells: [partido, titulares], source: BOE })),
  };
}

export const SENADO_ISLAS_29N_GUIDES: Guide[] = [
  {
    id: "29n-candidatos-senado-islas",
    pack: "elecciones",
    reviewedAt: R,
    path: P_SENADO_ISLAS,
    h1: "Candidatos al Senado isla por isla (29-N): listas proclamadas en el BOE",
    title: "Candidatos al Senado isla por isla el 29-N: BOE del 3-nov",
    description: "Listas proclamadas al Senado el 3 de noviembre de 2026 (BOE-A-2026-23103) para Mallorca, Menorca, Eivissa, Formentera, Canarias, Ceuta y Melilla. Orden oficial, sin adjetivos.",
    lead: "Respuesta corta: el BOE del 3 de noviembre de 2026 (BOE-A-2026-23103) publicó las candidaturas proclamadas al Congreso y al Senado. Aquí están solo las del Senado en las circunscripciones de isla y en Ceuta y Melilla, en el orden del BOE. No transcribimos las listas nacionales ni las del Congreso. Por Equipo RutaTrámite.",
    cta: BOE,
    secondaryCta: { href: "/elecciones/cuantas-cruces-senado-provincia-isla", label: "Cuántas cruces en el Senado, por provincia e isla" },
    sources: [BOE, LOREG166, { href: "https://www.juntaelectoralcentral.es/cs/jec/documentos/eg2026_calendario.pdf", label: "Junta Electoral Central: calendario electoral de las generales del 29-N" }],
    related: [
      { href: "/elecciones/formentera-senador-propio-29n", label: "Formentera elige por primera vez su propio senador" },
      { href: "/elecciones/ceuta-melilla-29n", label: "Ceuta y Melilla: 1 diputado y 2 senadores" },
      { href: "/elecciones/hora-canarias-29n", label: "La hora de Canarias el 29-N" },
      { href: "/elecciones/cuantas-cruces-senado-provincia-isla", label: "Cuántas cruces en el Senado" },
      { href: "/elecciones/candidaturas-29n-boe", label: "Listas del 29-N: cuándo salen en el BOE" },
      { href: "/elecciones/como-votar-al-senado", label: "Cómo se vota al Senado" },
      { href: "/elecciones", label: "Todas las guías de las elecciones" },
    ],
    faqs: [
      { q: "¿De dónde salen estos nombres?", a: "Del BOE-A-2026-23103, publicado el 3 de noviembre de 2026, que recoge las candidaturas proclamadas. Enlazamos el texto oficial al principio de la página." },
      { q: "¿Están todas las provincias de España?", a: "No. Esta página solo recoge las circunscripciones de isla (Baleares y Canarias) y Ceuta y Melilla. Las listas del resto de provincias están en el mismo BOE." },
      { q: "¿Por qué en Melilla aparece «No proclamada»?", a: "Porque en el BOE la candidatura de Escaños en blanco para Melilla figura como no proclamada. El resto de candidaturas de Melilla sí lo fueron." },
      { q: "¿Cuántas cruces puedo marcar?", a: "Hasta 2 en Mallorca, Gran Canaria, Tenerife, Ceuta y Melilla; 1 en el resto de islas. Lo detalla la página de cruces del Senado." },
    ],
    sections: [
      { id: "en-resumen", title: "Lo importante en 30 segundos", paragraphs: [BY], lists: [["BOE del 3 de noviembre de 2026: candidaturas proclamadas (BOE-A-2026-23103).", "Aquí: solo Senado en islas + Ceuta y Melilla, en el orden del BOE.", "No son listas al Congreso ni el censo completo de provincias.", "Fuente oficial: enlace al BOE al inicio de la página."]] },
      {
        id: "mallorca",
        title: "Senado · Mallorca",
        paragraphs: ["Mallorca elige 3 senadores. Puedes marcar hasta 2 nombres. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Mallorca (BOE-A-2026-23103)", [
          ["PARTIDO COMUNISTA DE LOS TRABAJADORES DE ESPAÑA (PCTE)", "Agustín Gálvez Martínez"],
          ["PARTIDO POPULAR (PP)", "Sebastià Sagreras Ballester; María Belén Bordils Girona (Independiente)"],
          ["ACORD DE PROGRÉS PER MALLORCA (PSIB-PSOE-MÉS PER MALLORCA-SUMAR-EUIB)", "Catalina Cladera Crespí; Francisco José González Paredes"],
        ]),
      },
      {
        id: "menorca",
        title: "Senado · Menorca",
        paragraphs: ["Menorca elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Menorca (BOE-A-2026-23103)", [
          ["MENORCA AL SENAT (PSOE-MÉS PER MENORCA-EM-EU-PODEMOS)", "Joana María Barceló Martí"],
          ["PARTIDO POPULAR (PP)", "Ramón Sintes Villalonga"],
        ]),
      },
      {
        id: "eivissa",
        title: "Senado · Eivissa",
        paragraphs: ["Eivissa elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Eivissa (BOE-A-2026-23103)", [
          ["EIVISSA AL SENAT (PSOE-SUMAR-EUIB-ARA EIVISSA-PODEM)", "Juanjo Ferrer Martínez"],
          ["PARTIDO POPULAR (PP)", "María del Carmen Ferrer Torres"],
        ]),
      },
      {
        id: "formentera",
        title: "Senado · Formentera",
        paragraphs: ["Formentera elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Formentera (BOE-A-2026-23103)", [
          ["FORMENTERA AL SENAT (PSOE-GxF-M.SUMAR)", "Neus Massanet Florit"],
          ["Formentera Viva (FV)", "Lorenzo Córdoba Marí"],
          ["SA UNIÓ DE FORMENTERA (PP-COMPROMÍS) (SA UNIÓ)", "Vicente Tur Costa"],
        ]),
      },
      {
        id: "gran-canaria",
        title: "Senado · Gran Canaria",
        paragraphs: ["Gran Canaria elige 3 senadores. Puedes marcar hasta 2 nombres. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Gran Canaria (BOE-A-2026-23103)", [
          ["PARTIDO SOCIALISTA OBRERO ESPAÑOL (PSOE)", "Juan Jesús Facundo Suárez; Marta Jorgina Saavedra Domenech"],
          ["PARTIDO POPULAR (PP)", "Carlos Alberto Sánchez Ojeda; Alba Moreno Santa (Independiente)"],
          ["MUNICIPALISTAS PRIMERO CANARIAS-COALICIÓN CANARIA (1.ºCAN-CCa)", "Elisabet Santana Rosales; Samuel Henríquez Quintana"],
          ["POR UN MUNDO MÁS JUSTO (MUNDO+JUSTO)", "Javier Vázquez De La Torre Salinas; Dora Alejandrina Benítez Rodríguez"],
          ["UNIDAD DEL PUEBLO CANARIO UPC (NC-BC, PODEMOS, IU, SUMAR)", "Ana Gloria Sánchez Ruano; Iván Santana López"],
          ["PARTIDO ANIMALISTA CON EL MEDIO AMBIENTE (PACMA)", "María Carmen Santana Benítez"],
          ["PARTIDO COMUNISTA DEL PUEBLO CANARIO (PCPC)", "Javier Delgado Pérez"],
          ["ESCAÑOS EN BLANCO PARA DEJAR ESCAÑOS VACÍOS (ESCAÑOS EN BLANCO)", "Rubén Jiménez Ruiz"],
        ]),
      },
      {
        id: "lanzarote",
        title: "Senado · Lanzarote",
        paragraphs: ["Lanzarote elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Lanzarote (BOE-A-2026-23103)", [
          ["PARTIDO SOCIALISTA OBRERO ESPAÑOL (PSOE)", "Francisco Manuel Fajardo Palarea"],
          ["PARTIDO POPULAR (PP)", "José Francisco Hernández García"],
          ["COALICIÓN CANARIA-MUNICIPALISTAS PRIMERO CANARIAS (CCa-1.ºCAN)", "Daisy Villalba Perdomo"],
          ["UNIDAD DEL PUEBLO CANARIO UPC (NC-BC, PODEMOS, IU, SUMAR)", "Fernando María Jiménez García"],
        ]),
      },
      {
        id: "fuerteventura",
        title: "Senado · Fuerteventura",
        paragraphs: ["Fuerteventura elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Fuerteventura (BOE-A-2026-23103)", [
          ["PARTIDO SOCIALISTA OBRERO ESPAÑOL (PSOE)", "Paloma Hernández Cerezo"],
          ["PARTIDO POPULAR (PP)", "María Esther Hernández Marrero"],
          ["COALICIÓN CANARIA-MUNICIPALISTAS PRIMERO CANARIAS (CCa-1.ºCAN)", "Nuria Cabrera Méndez"],
          ["UNIDAD DEL PUEBLO CANARIO UPC (NC-BC, PODEMOS, IU, SUMAR)", "Rubén Reyes Gutiérrez"],
        ]),
      },
      {
        id: "tenerife",
        title: "Senado · Tenerife",
        paragraphs: ["Tenerife elige 3 senadores. Puedes marcar hasta 2 nombres. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Tenerife (BOE-A-2026-23103)", [
          ["PARTIDO SOCIALISTA OBRERO ESPAÑOL (PSOE)", "Pedro Martín Domínguez; Alicia Álvarez González"],
          ["Coalición Canaria-Municipalistas Primero Canarias (CCa-1.ºCAN)", "Juan Alfonso Cabello Mesa; Patricia León Pérez"],
          ["PARTIDO POPULAR (PP)", "María Inés Vera Goya; Francisco José García Paramio (Independiente)"],
          ["UNIDAD DEL PUEBLO CANARIO UPC (NC-BC, PODEMOS, IU, SUMAR)", "Andrea Mónica Martín Tacoronte; Ángel Manuel Rivera Ruz"],
        ]),
      },
      {
        id: "la-palma",
        title: "Senado · La Palma",
        paragraphs: ["La Palma elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por La Palma (BOE-A-2026-23103)", [
          ["PARTIDO SOCIALISTA OBRERO ESPAÑOL (PSOE)", "Kilian Sánchez San Juan"],
          ["Coalición Canaria-Municipalistas Primero Canarias (CCa-1.ºCAN)", "Miriam Perestelo Rodríguez"],
          ["PARTIDO POPULAR (PP)", "Jacob Qadri Hijazo"],
          ["PARTIDO ANIMALISTA CON EL MEDIO AMBIENTE (PACMA)", "Fernando Jesús Martín Acosta"],
          ["UNIDAD DEL PUEBLO CANARIO UPC (NC-BC, PODEMOS, IU, SUMAR)", "Miguel Ángel Pulido Rodríguez"],
        ]),
      },
      {
        id: "la-gomera",
        title: "Senado · La Gomera",
        paragraphs: ["La Gomera elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por La Gomera (BOE-A-2026-23103)", [
          ["INICIATIVA POR LA GOMERA (IxLG)", "Alejandro García Vera"],
          ["AGRUPACION SOCIALISTA GOMERA (ASG)", "Yaiza Castilla Herrera"],
          ["PARTIDO SOCIALISTA OBRERO ESPAÑOL (PSOE)", "Juan Luis Navarro Mesa"],
          ["Coalición Canaria-Municipalistas Primero Canarias (CCa-1.ºCAN)", "Víctor Tomás Chinea Mendoza"],
          ["PARTIDO POPULAR (PP)", "Héctor Armando Bencomo Bayoll"],
        ]),
      },
      {
        id: "el-hierro",
        title: "Senado · El Hierro",
        paragraphs: ["El Hierro elige 1 senador. Puedes marcar 1 nombre. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por El Hierro (BOE-A-2026-23103)", [
          ["AGRUPACION HERREÑA INDEPENDIENTE (A.H.I.)", "Aniceto Javier Armas González"],
          ["PARTIDO SOCIALISTA OBRERO ESPAÑOL (PSOE)", "Alpidio Armas González"],
          ["PARTIDO POPULAR (PP)", "Inés Del Hierro Lías"],
          ["ASAMBLEA HERREÑA (ASAMBLEA HERREÑA)", "Emilio Víctor Hernández Montero"],
          ["UNIDAD DEL PUEBLO CANARIO UPC (NC-BC, PODEMOS, IU, SUMAR)", "Tinaxara Padrón Reyes"],
        ]),
      },
      {
        id: "ceuta",
        title: "Senado · Ceuta",
        paragraphs: ["Ceuta elige 2 senadores. Puedes marcar hasta 2 nombres. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Ceuta (BOE-A-2026-23103)", [
          ["PARTIDO POPULAR (PP)", "Abdelhakim Abdeselam Al-lal; Cristina Díaz Moreno"],
          ["SENADO DE PROGRESO", "Abdel lah Abdel lah Mustafa (Independiente); Nesrin Haddad Ahmed"],
          ["VOX (VOX)", "Francisco José Ruiz Enríquez; Ana García León"],
          ["PODEMOS (PAZ,CASA Y TRABAJO)", "Mariam Ahmed El asri; Jaume Piñol Salvatierra"],
        ]),
      },
      {
        id: "melilla",
        title: "Senado · Melilla",
        paragraphs: ["Melilla elige 2 senadores. Puedes marcar hasta 2 nombres. Orden de la papeleta según el BOE."],
        table: islandTable("Candidaturas proclamadas al Senado por Melilla (BOE-A-2026-23103)", [
          ["ESCAÑOS EN BLANCO PARA DEJAR ESCAÑOS VACÍOS (ESCAÑOS EN BLANCO)", "No proclamada"],
          ["SENADO DE PROGRESO (SDP (PSOE-IU-MS))", "Lucía Rubio Cruz; Manuel García Alonso"],
          ["VOX (VOX)", "Sendy Nanwani Ramchand Ghanshandas; Emilio Buendía Pérez"],
          ["PARTIDO POPULAR (PP)", "Fernando Adolfo Gutiérrez Díaz de Otazu; Isabel María Moreno Mohamed"],
        ]),
      },
      { id: "como-leer", title: "Cómo leer estas tablas", paragraphs: ["Los partidos aparecen en el orden del BOE, que es el de la papeleta. Los nombres entre paréntesis (por ejemplo, «Independiente») forman parte del nombre del titular según el BOE; no son un partido aparte.", "Si marcas más nombres de los permitidos en tu isla, el voto al Senado puede ser nulo. Tu voto al Congreso va en otro sobre."] },
    ],
  },
];
