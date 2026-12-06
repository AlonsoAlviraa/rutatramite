import type { Guide } from "@/lib/tramites/types";

const UPD = "15 de noviembre de 2026, 08:45 (hora peninsular)";
const PP_PROGRAMA_EE = { href: "https://www.elespanol.com/espana/politica/20261109/programa-reconstruccion-pp-medidas-devolver-confianza-poder-adquisitivo-espana/1003744451589_0.html", label: "El Español, 9-11-2026: el PP presenta su programa el martes 10 a las 12:00 en el Espacio Torrelara de Madrid" };
const SANCHEZ_SEVILLA_EP = { href: "https://www.europapress.es/andalucia/sevilla-00357/noticia-pedro-sanchez-abrira-campana-29n-acto-jueves-12-tarde-palacio-congresos-sevilla-20261109120939.html", label: "Europa Press, 9-11-2026: Sánchez abre campaña el jueves 12 a las 19:00 en Fibes (Sevilla)" };
const ABASCAL_REVUELTA_RTVE = { href: "https://www.rtve.es/play/videos/la-revuelta/programa-09-11-26-santiago-abascal/17306884/", label: "RTVE Play: La Revuelta con Santiago Abascal (9-11-2026), programa completo" };
const EFE_SEMANA = { href: "https://www.infobae.com/espana/agencias/2026/11/08/comienza-la-campana-electoral-en-una-semana-marcada-por-la-huelga/", label: "EFE (vía Infobae), 8-11-2026: agenda de la semana; Feijóo en El Hormiguero el miércoles 11 y actos del jueves 12 (Sánchez en Sevilla, Feijóo en Badalona, Abascal en Logroño y Palencia, Colau en Madrid)" };
const FA_CAMPANA_EP = { href: "https://www.infobae.com/espana/agencias/2026/11/09/frente-amplio-centra-su-lema-de-campana-en-la-vivienda-y-colau-tiene-confirmados-actos-en-una-decena-de-ccaa/", label: "Europa Press (vía Infobae), 9-11-2026: actos confirmados de Ada Colau en campaña, según Pablo Bustinduy" };
const FEIJOO_SANTANDER_EP = { href: "https://www.europapress.es/cantabria/noticia-feijoo-ofrecera-primeros-mitines-campana-domingo-santander-20261110180428.html", label: "Europa Press, 10-11-2026: mitin de Feijóo el domingo 15 a las 12:00 en el Palacio de Exposiciones y Congresos de Santander" };
const FEIJOO_GIRA_EP = { href: "https://www.europapress.es/nacional/noticia-feijoo-abre-campana-manana-madrid-inicia-gira-le-llevara-santiago-santander-lleida-pamplona-20261112141758.html", label: "Europa Press, 12-11-2026: gira de Feijóo (Lleida y Pamplona el 16; Bilbao y La Rioja el 17)" };
const FEIJOO_PAMPLONA_DN = { href: "https://www.diariodenavarra.es/noticias/navarra/2026/11/13/conoce-hora-lugar-nunez-feijoo-dara-mitin-pamplona-842379-15.html", label: "Diario de Navarra, 13-11-2026: mitin de Feijóo el lunes 16 a las 19:00 en el Hotel NH Iruña Park de Pamplona (UPN-PP)" };
const EFE_15N = { href: "https://www.infobae.com/espana/agencias/2026/11/15/tercer-dia-de-campana-sanchez-en-alcorcon-feijoo-en-santander-y-abascal-en-cornella/", label: "EFE (vía Infobae), 15-11-2026: Sánchez presenta el programa en Alcorcón, Feijóo en Santander, Abascal en Cornellà y Colau en Zaragoza" };
const SANCHEZ_ALCORCON_AH = { href: "https://alcorconhoy.com/pedro-sanchez-visitara-alcorcon-el-proximo-domingo-en-un-acto-electoral-en-los-cantos", label: "Alcorcón Hoy, 10-11-2026: Sánchez el domingo 15 a las 11:30 en el polideportivo Los Cantos de Alcorcón" };
const SANCHEZ_CIERRE_EP = { href: "https://www.diariosigloxxi.com/texto-ep/mostrar/20261112120630/sanchez-hara-campana-pamplona-albacete-barcelona-cerrara-madrid-lema-vota-fuerza", label: "Europa Press (vía Diario Siglo XXI), 12-11-2026: Sánchez cierra campaña el viernes 27 en Madrid" };
const VOX_ACTOS_15 = { href: "https://www.voxespana.es/proximos-actos", label: "Vox: próximos actos (web oficial, consultada el 15-11-2026)" };
const WILD_COLAU_YT = { href: "https://www.youtube.com/watch?v=-ESmAhdixfo", label: "The Wild Project #391: entrevista a Ada Colau (YouTube, 13-11-2026)" };
const WILD_FEIJOO_YT = { href: "https://www.youtube.com/watch?v=1YlGArMx_N4", label: "The Wild Project #392: entrevista a Alberto Núñez Feijóo (YouTube, 13-11-2026)" };
const WILD_SANCHEZ_YT = { href: "https://www.youtube.com/watch?v=mStOFBvToUI", label: "The Wild Project #393: entrevista a Pedro Sánchez (YouTube, 13-11-2026)" };
const WILD_LV = { href: "https://www.lavanguardia.com/politica/20261113/11683342/vea-entrevistas-jordi-wild-colau-feijoo-sanchez.html", label: "La Vanguardia, 13-11-2026: publicadas las entrevistas a Colau, Feijóo y Sánchez; la prevista con Abascal no se publicó" };
const COLAU_REVUELTA_RTVE = { href: "https://www.rtve.es/play/videos/la-revuelta/programa-10-11-26-ada-colau/17308865/", label: "RTVE Play: La Revuelta con Ada Colau (10-11-2026), programa completo" };
const FEIJOO_HORM_A3 = { href: "https://www.antena3.com/programas/el-hormiguero/alberto-nunez-feijoo-convencido-que-vox-actuara-responsabilidad-espanoles-votan-cambio-gobierno_202611116af4dfd6ea8d897997823b46.html", label: "Antena 3, 11-11-2026: Feijóo en El Hormiguero" };
const DEBATE_RTVE_19 = { href: "https://www.rtve.es/noticias/20261113/cara-cara-sanchez-feijoo-organizado-academia-tv/17313147.shtml", label: "RTVE, 13-11-2026: el cara a cara será el 19 de noviembre, organizado por la Academia de Televisión" };
const DEBATE_RTVE_EMI = { href: "https://www.rtve.es/rtve/20261114/rtve-emite-directo-pedro-sanchez-alberto-nunez-television-elecciones-29-noviembre-2026/17313913.shtml", label: "RTVE, 14-11-2026: emite el cara a cara el 19 a las 22:00; debate de portavoces el 23 a las 22:00" };
const DEBATE_EFE_26 = { href: "https://efe.com/espana/2026-11-14/debate-principales-candidatos/", label: "EFE, 14-11-2026: el debate de los principales candidatos será el 26, organizado por la Academia de Televisión" };


const RTVE_CRONICA = { href: "https://www.rtve.es/play/noticias/20261022/pedro-sanchez-truco-recomendaron-moncloa-proteger-movil/17279368.shtml", label: "RTVE, 22-10-2026: crónica de la entrevista de Pedro Sánchez en La Revuelta" };
const RTVE_DIRECTO = { href: "https://www.rtve.es/play/noticias/20261022/pedro-sanchez-revuelta-broncano-directo-video-cronica/17278843.shtml", label: "RTVE Play: La Revuelta con Pedro Sánchez (vídeo)" };
const RTVE_ANUNCIO = { href: "https://www.rtve.es/rtve/20261021/pedro-sanchez-invitado-revuelta-este-jueves/17277673.shtml", label: "RTVE, 21-10-2026: Pedro Sánchez, invitado de La Revuelta" };
const EC = { href: "https://www.elconfidencial.com/espana/2026-10-21/elecciones-generales-29-n-encuestas-directo_4449404/", label: "El Confidencial, directo del 22-10-2026 (citas de la entrevista)" };
const ELDIARIO_X = { href: "https://x.com/eldiarioes/status/2113365550797553759", label: "elDiario.es en X, 22-10-2026" };
const VOX_ACTOS = { href: "https://www.voxespana.es/proximos-actos", label: "Vox: próximos actos (web oficial, consultada el 15-11-2026)" };
const DEBATES_EE = { href: "https://www.europapress.es/nacional/noticia-sanchez-acepta-cara-cara-feijoo-quiere-debate-cuatro-26-noviembre-sea-tve-20261022175207.html", label: "Europa Press, 22-10-2026: el PSOE acepta el cara a cara del 16-N y pide el debate a cuatro en TVE; el PP lo rechaza" };
const FEIJOO_VALENCIA_VP = { href: "https://valenciaplaza.com/valenciaplaza/comunitat-valenciana1/mompo-anuncia-que-el-pp-celebrara-un-mitin-en-la-plaza-de-toros-de-valencia-no-la-vamos-a-llenar-la-vamos-a-reventar", label: "Valencia Plaza, 23-10-2026: Mompó anuncia el mitin en la Plaza de Toros" };
const WILD_FORMATO_EC = { href: "https://www.elconfidencial.com/espana/2026-10-26/jordi-wild-pedro-sanchez-colau-feijoo-1qrt_4452950/", label: "El Confidencial, 26-10-2026: condiciones de las entrevistas de Jordi Wild" };
const WILD_FORMATO_ABC = { href: "https://www.abc.es/espana/entrevistas-jordi-wild-sanchez-feijoo-abascal-colau-20261026104234-nt.html", label: "ABC, 26-10-2026: así serán las entrevistas de The Wild Project" };
const WILD_MARCA = { href: "https://www.marca.com/tiramillas/sociedad/2026/10/22/jordi-wild-sigo-noticias-pedro-sanchez-manana-ultimo-dia2.html", label: "Marca, 22-10-2026: Jordi Wild, sin respuesta de Sánchez y publicación el 13 de noviembre" };
const SANCHEZ_WILD_HORM = { href: "https://www.elplural.com/extratele/pedro-sanchez-visitara-jordi-wild-el-hormiguero-anecdota-pablo-motos-gracia_802166102", label: "El Plural, 22-10-2026: qué dijo Sánchez en La Revuelta sobre Jordi Wild y El Hormiguero" };
const COLAU_TVE = { href: "https://www.elperiodico.com/es/politica/20261023/colau-lanza-turne-televisiva-recuperar-135643168", label: "El Periódico, 23-10-2026: Colau, entrevistada en el programa de Manu Sánchez en TVE" };
const WILD = { href: "https://www.europapress.es/nacional/noticia-jordi-wild-recibe-si-feijoo-abascal-colau-queda-espera-sanchez-20261020175837.html", label: "Europa Press, 20-10-2026: The Wild Project y los candidatos" };
const REVUELTA_INV = { href: "https://www.eldiario.es/vertele/noticias/pedro-sanchez-acepta-invitacion-revuelta-sera-entrevistado-jueves-broncano-rtve_1_13604934.html", label: "elDiario.es (verTele), 22-10-2026: invitaciones de La Revuelta" };
const COLAU_REVUELTA = { href: "https://www.marca.com/tiramillas/television/2026/10/22/ada-colau-confirma-ira-revuelta-acuerda-feijoo-te-traigo-pizza.html", label: "Marca, 22-10-2026: Ada Colau acepta ir a La Revuelta" };

const FEIJOO_VALENCIA_EP = { href: "https://www.europapress.es/comunitat-valenciana/noticia-feijoo-protagonizara-mitin-sabado-21-noviembre-plaza-toros-valencia-20261026154912.html", label: "Europa Press, 26-10-2026: mitin de Feijóo el sábado 21 de noviembre en la plaza de toros de València" };
const FEIJOO_VALLADOLID = { href: "https://www.elmundo.es/espana/2026/11/02/6ae7638f21efa0c56f8b4597.html", label: "El Mundo, 2-11-2026: el PP reanuda los mítines en Valladolid el sábado 7 y entrevistas de Feijóo en televisión" };
const FEIJOO_VALLADOLID_EE = { href: "https://www.elespanol.com/castilla-y-leon/region/20261102/feijoo-elige-valladolid-protagonizar-gran-acto-campana-pp-proximo-noviembre/1003744443284_0.html", label: "El Español, 2-11-2026: mitin de Feijóo el 7-N en la Feria de Valladolid (calle Mieses), sobre las 12:00" };
const FEIJOO_MALAGA = { href: "https://www.laopiniondemalaga.es/malaga/2026/11/01/feijoo-juanma-moreno-eligen-malaga-135974273.html", label: "La Opinión de Málaga, 1-11-2026: mitin de Feijóo y Juanma Moreno en Carranque el domingo 8" };
const FEIJOO_MALAGA_SUR = { href: "https://www.diariosur.es/malaga/malaga-feijoo-protagonizara-malaga-primer-gran-mitin-pp-20261101133945-nt.html", label: "Diario Sur, 1-11-2026: primer gran mitin del PP en Andalucía, en Málaga" };
const PSOE_REINICIO = { href: "https://www.elperiodico.com/es/politica/20261101/psoe-reiniciara-campana-accidente-bajando-tono-135938961", label: "El Periódico, 1-11-2026: el PSOE reiniciará la campaña tras el accidente; sin lugar cerrado para el primer acto" };
const SANCHEZ_VALENCIA_LV = { href: "https://www.lavanguardia.com/local/valencia/20261102/11674386/pedro-sanchez-retoma-precampana-mitin-valencia-proximo-viernes.html", label: "La Vanguardia, 2-11-2026: mitin de Sánchez el viernes en el polideportivo del Cabanyal-Canyamelar (València)" };
const SANCHEZ_VALENCIA_ED = { href: "https://www.eldebate.com/espana/comunidad-valenciana/20261102/pedro-sanchez-dara-mitin-este-viernes-valencia-encuestas-electorales-caida-libre_476373.html", label: "El Debate, 2-11-2026: mitin de Sánchez el viernes a las 18:30 en el Polideportivo Cabanyal-Canyamelar (València)" };
const VOX_GIRA = { href: "https://www.diariosigloxxi.com/texto-s/mostrar/681431/abascal-lanza-otra-gira-cuatro-dias-provincias-pequenas-disputar-ultimos-escanos", label: "Servimedia (vía Diario Siglo XXI), 1-11-2026: gira de Abascal del 4 al 7 de noviembre, con horas y lugares" };
const VOX_CUENCA = { href: "https://www.europapress.es/castilla-lamancha/noticia-santiago-abascal-protagonizara-acto-publico-miercoles-cuenca-20261031111805.html", label: "Europa Press, 31-10-2026: acto de Abascal en la Plaza Mayor de Cuenca el miércoles 4, a las 19:00" };
const LASEXTA_APLAZA = { href: "https://www.lasexta.com/elecciones/generales/lasexta-traslada-debate-electoral-2-9-noviembre-accidente-ferroviario-urda_202610296ae3597602501232156c9ed7.html", label: "laSexta, 29-10-2026: el debate del 2 de noviembre se aplaza al martes 10 por el accidente de Urda" };
const URDA_SUSPENSION = { href: "https://www.rtve.es/noticias/20261028/todos-partidos-salvo-vox-suspenden-actos-campana-accidente-tren-toledo/17286743.shtml", label: "RTVE, 28-10-2026: todos los partidos salvo Vox suspenden sus actos tras el accidente de Urda" };
const FA_REANUDA = { href: "https://www.lavanguardia.com/politica/20261102/11673487/tragedia-urda-cambia-paso-precampana-duelo-psoe-pp-frente-vox.html", label: "La Vanguardia, 2-11-2026: los partidos reanudan la precampaña tras el duelo (sin actos de Frente Amplio con fecha)" };
const WILD_URDA = { href: "https://www.elconfidencialdigital.com/articulo/medios/pedro-sanchez-ni-ninguno-candidatos-ha-cancelado-entrevista-jordi-wild-pesar-accidente/202610301830001498382.html", label: "El Confidencial Digital, 30-10-2026: ningún candidato cancela la entrevista con Jordi Wild tras el accidente" };

const PP_CAMPANA_EM = { href: "https://www.elmundo.es/elecciones/elecciones-generales/2026/11/06/6aedcb46e9cf4a8a1e8b4596.html", label: "El Mundo, 6-11-2026: el PP arranca la campaña en Badalona, mitin en Santiago el 14 y plaza de toros de València el 21" };
const FEIJOO_SANTIAGO_CD = { href: "https://www.composteladirecto.com/texto-diario/mostrar/6079618/feijoo-celebrara-gran-mitin-santiago-14-noviembre-pp-prepara-multiusos-fontes-do-sar-campana-electoral", label: "Compostela Directo: mitin de Feijóo el sábado 14 de noviembre a las 12:00 en el Multiusos Fontes do Sar (anuncio del PPdeG)" };
const FEIJOO_SANTIAGO_ABC = { href: "https://www.abc.es/espana/galicia/campana-galicia-encuentros-ciudadanos-grandes-mitines-red-20261107120009-nt.html", label: "ABC, 7-11-2026: el PP abre sus grandes mítines en Galicia el sábado 14 en el Multiusos do Sar (Santiago)" };
const SANCHEZ_BILBAO_LP = { href: "https://www.lasprovincias.es/politica/hora-mitin-pedro-sanchez-bilbao-ubicacion-llegar-20261107145948-nt.html", label: "Las Provincias, 7-11-2026: mitin de Sánchez el domingo 8 a las 11:30 en el Palacio Euskalduna (Bilbao)" };
const SANCHEZ_SEVILLA_ED = { href: "https://www.eldiario.es/andalucia/psoe-sevilla-empuna-galones-invicto-generales-lanzar-campana-definitiva-pedro-sanchez_1_13643599.html", label: "elDiario.es, 6-11-2026: Sánchez arranca la campaña en Sevilla el jueves 12; el lugar aún no está cerrado" };
const VOX_CAMPANA_ED = { href: "https://www.eldebate.com/espana/20261106/campana-vox-comenzara-13-noviembre-madrid-finalizara-27-valencia_478092.html", label: "El Debate (EFE), 6-11-2026: Vox abre la campaña el 13 en Madrid y la cierra el 27 en Valencia" };
const COLAU_PALMA_UH = { href: "https://www.ultimahora.es/noticias/elecciones-29n/2026/11/07/2744327/mitin-ada-colau-por-elecciones-generales-del-29n-mallorca-fecha-hora-lugar.html", label: "Última Hora, 7-11-2026: mitin de Ada Colau el domingo 8 a las 12:00 en la plaza de Sant Jeroni (Palma)" };
const LASEXTA_13N = { href: "https://www.lasexta.com/elecciones/generales/cuerpo-psoe-bravo-bustinduy-frente-amplio-figaredo-vox-protagonistas-debate-lasexta-13-noviembre_202611066aedb3da03bbf30bb0421dce.html", label: "laSexta, 6-11-2026: debate de Bravo (PP), Cuerpo (PSOE), Figaredo (Vox) y Bustinduy (Frente Amplio) el viernes 13 de noviembre" };
const FEIJOO_A3 = { href: "https://www.antena3.com/programas/espejo-publico/noticias/lider-alberto-nunez-feijoo-visita-espejo-publico-horas-despues-dimision-oscar-puente_202611046aeae4dc4196933d7ed01037.html", label: "Antena 3 (Espejo Público), 4-11-2026: entrevista a Alberto Núñez Feijóo" };
const ABASCAL_REVUELTA = { href: "https://www.eldiario.es/vertele/noticias/santiago-abascal-acepta-invitacion-la-revuelta-dia-entrevista-broncano-rtve_1_13635144.html", label: "elDiario.es (verTele), 5-11-2026: Abascal será entrevistado en La Revuelta el lunes 9 de noviembre" };
const COLAU_REVUELTA_EP = { href: "https://elpais.com/television/2026-11-05/santiago-abascal-acudira-este-lunes-a-la-revuelta-mientras-que-ada-colau-lo-hara-el-martes.html", label: "El País, 5-11-2026: Abascal irá a La Revuelta el lunes y Ada Colau el martes" };
const WILD_GRABACION_EM = { href: "https://www.elmundo.es/cronica/2026/11/07/6aecea87e9cf4a380d8b4599.html", label: "El Mundo (Crónica), 8-11-2026: entrevista a Jordi Wild; las charlas «se graban en estos días» y se publican el viernes 13" };

import { WILD_FAQS, WILD_JORDI_44, WILD_JORDI_PLAN, WILD_TEXTO, WILD_TWEET, WILD_WIKI } from "@/lib/tramites/wild-29n";
const AGENDA = { href: "/elecciones/agenda-mitines-29n", label: "Agenda de mítines del 29-N" };
const ENTREV = { href: "/elecciones/podcasts-entrevistas-candidatos-29n", label: "Entrevistas y pódcast de los candidatos" };
const ARTIC = { href: "/elecciones/sanchez-la-revuelta-29n", label: "Lo que dijo Sánchez en La Revuelta" };
const DEBATE = { href: "/elecciones/debate-electoral-29n", label: "Debates electorales del 29-N" };
const CAMPANA = { href: "/elecciones/campana-y-precampana", label: "Campaña y precampaña: fechas" };
const ELEC = { href: "/elecciones", label: "Elecciones generales del 29-N" };

export const AGENDA_29N_GUIDES: Guide[] = [
  {
    id: "29n-sanchez-la-revuelta",
    pack: "elecciones",
    reviewedAt: "2026-10-22",
    disclaimer: "",
    path: "/elecciones/sanchez-la-revuelta-29n",
    h1: "Qué dijo Pedro Sánchez en La Revuelta: las frases, por temas",
    title: "Pedro Sánchez en La Revuelta: qué dijo, frase a frase",
    description: "Lo que dijo Pedro Sánchez en La Revuelta (TVE) el 22 de octubre: vivienda, Ceuta, inmigración, IA, Felipe González y Aznar. Citas con fuente y comprobación.",
    lead: "Respuesta corta: Pedro Sánchez, candidato del PSOE al 29-N, fue entrevistado por David Broncano en La Revuelta (La 1 y RTVE Play) el jueves 22 de octubre de 2026. Habló de vivienda, Ceuta e inmigración, redes sociales e inteligencia artificial, Felipe González y Aznar, y de los procesos judiciales que afectan a su familia. Abajo están sus frases literales tal y como las recogieron RTVE y El Confidencial, con el enlace a cada fuente, qué tiene que ver cada tema con tus trámites y lo que se puede comprobar con datos oficiales.",
    cta: RTVE_DIRECTO,
    secondaryCta: RTVE_CRONICA,
    sources: [RTVE_DIRECTO, RTVE_CRONICA, EC, RTVE_ANUNCIO, ELDIARIO_X],
    related: [ENTREV, AGENDA, DEBATE, { href: "/elecciones/promesas", label: "Promesas electorales del 29-N por partido" }, { href: "/elecciones/mayoria-absoluta-176-escanos", label: "Mayoría absoluta: por qué son 176 escaños" }, ELEC],
    faqs: [
      { q: "¿Cuándo fue Pedro Sánchez a La Revuelta?", a: "El jueves 22 de octubre de 2026, en La 1 y RTVE Play, a partir de las 21:45. Fue el primer candidato al 29-N que acudió al programa." },
      { q: "¿Dónde se puede ver la entrevista completa?", a: "En RTVE Play, la plataforma gratuita de RTVE. El enlace está al principio de esta página." },
      { q: "¿Van a ir otros candidatos?", a: "Según RTVE y elDiario.es, el programa invitó a los candidatos de PP, PSOE, Vox y Frente Amplio. Ada Colau ha aceptado; Feijóo y Abascal no habían respondido el 22 de octubre. Lo actualizamos en la página de entrevistas." },
      { q: "¿Qué dijo sobre la vivienda?", a: "Que «la clave no es solo construir viviendas, sino que sean asequibles» y que el problema está «en los aticazos y en los fondos buitre», según El Confidencial." },
    ],
    sections: [
      {
        id: "vivienda",
        title: "Vivienda",
        paragraphs: [
          "«La clave no es solo construir viviendas, sino que sean asequibles». Añadió que «se han construido un millón en los últimos años» y que hacen falta viviendas «asequibles para jóvenes y no tan jóvenes». (Fuente: El Confidencial)",
          "«El problema no está en los pequeños propietarios ni en los inquilinos, sino en los aticazos y en los fondos buitre». Y: «Si a mí me dieran durante un año, 176 escaños...». (Fuente: El Confidencial)",
          "Qué significa para ti: los dos decretos de vivienda que aprobó el Gobierno los derogó el Congreso el 2 de octubre. Lo que hay hoy en vigor y las ayudas que puedes pedir están en nuestras guías de alquiler, enlazadas abajo.",
        ],
        lists: [[
          "Decretos de vivienda derogados el 2 de octubre: /alquiler/decretos-vivienda-derogados-octubre-2026",
          "Ayudas al alquiler por comunidad: /alquiler/ayudas-por-comunidad",
          "Bono Alquiler Joven: /alquiler/bono-alquiler-joven",
          "Caso Maricarmen: /alquiler/caso-maricarmen-desahucio",
        ]],
      },
      {
        id: "pensiones-smi",
        title: "Pensiones, salario mínimo y críticas de Milei",
        paragraphs: [
          "Sobre el presidente argentino, Javier Milei: «Es increíble, viene a dar lecciones un tipo que ha bajado el salario mínimo interprofesional un 40%». Y: «Si me insultan, allá ellos. Yo también me acuerdo de sus madres cuando subo las pensiones o el SMI». (Fuente: RTVE)",
          "«Lo extraordinario no es que avance la ultraderecha, sino tener un gobierno progresista». (Fuente: El Confidencial)",
          "Qué significa para ti: lo que ha dicho cada partido sobre las pensiones, con fuente, está en nuestra página sobre las pensiones en el 29-N.",
        ],
        lists: [["¿Quiere algún partido quitar las pensiones?: /elecciones/quiere-algun-partido-quitar-las-pensiones", "Salario mínimo de 1.800 €: la propuesta: /elecciones/salario-minimo-1800-euros", "¿Paga IRPF el salario mínimo en 2026?: /trabajo/salario-minimo-irpf-2026", "Qué dijo Feijóo en la SER: /elecciones/feijoo-cadena-ser-29n"]],
      },
      {
        id: "ceuta-inmigracion",
        title: "Ceuta e inmigración",
        paragraphs: [
          "«La frontera de Ceuta es una de las más complejas del mundo». Y: «Necesitas la colaboración de Marruecos, y cuando llega el día, tienes una decisión que tomar». (Fuente: El Confidencial)",
          "«Necesitamos migración y necesitamos políticas de integración». Sobre la criminalidad: «Tenemos una de las tasas más bajas del mundo». (Fuente: El Confidencial)",
        ],
      },
      {
        id: "tecnologia",
        title: "Redes sociales, IA y seguridad del móvil",
        paragraphs: [
          "Atribuyó parte del avance de la derecha «a los algoritmos, que hacen el engagement y dirigen la conversación». También: «Hemos pecado de ingenuos pensando que la tecnología es neutra» y «no se puede jugar con imágenes de menores con contenido sexual, como permite la inteligencia artificial». (Fuente: RTVE)",
          "Un consejo práctico que contó: «Si apagas el móvil cinco minutos al día, hace que se proteja frente a los virus». Dijo que se lo recomendó el departamento de Sistemas de la Moncloa tras el caso Pegasus. (Fuente: RTVE)",
          "«La IA es una tecnología que explota los recursos naturales y explota nuestros datos privados». (Fuente: El Confidencial)",
        ],
      },
      {
        id: "politica",
        title: "Felipe González, Aznar, Ábalos y su familia",
        paragraphs: [
          "Sobre Felipe González: «Si yo me afilié al PSOE fue por ti», pero «ahora mismo, no me siento muy identificado con sus opiniones». (Fuente: RTVE)",
          "Sobre José María Aznar, según Sánchez el primer expresidente que le llamó: «Me pongo a tu servicio». Y añadió: «Luego, nada, todo mentira». (Fuente: RTVE)",
          "Preguntado por su mayor error, citó «los casos de corrupción que he sufrido en mi partido con Ábalos». (Fuente: El Confidencial)",
          "«Se han traspasado líneas rojas que afectan a personas que yo quiero como mi mujer, Begoña Gómez y mi hermano, David Sánchez, y yo voy a defender siempre su inocencia». (Fuente: El Confidencial)",
          "Sobre las elecciones: «La gente todavía no ha votado, no ha decidido». Y al empezar: «Yo aspiro a gobernar cuatro años más, y si se quiere, cuatro años más de La Revuelta». (Fuentes: El Confidencial; elDiario.es la recoge con otras palabras: «Yo aspiro a renovar cuatro años y si 'La Revuelta' quiere, otros cuatro años más en TVE».)",
        ],
      },
      {
        id: "comprobacion",
        title: "Comprobación con datos oficiales",
        paragraphs: ["Solo comprobamos afirmaciones que se pueden contrastar con una fuente oficial española. Las demás las marcamos como no comprobables aquí."],
        table: {
          caption: "Afirmaciones de Pedro Sánchez en La Revuelta y su comprobación",
          head: ["Afirmación", "Qué dicen los datos", "Fuente"],
          rows: [
            { cells: ["«Si a mí me dieran durante un año, 176 escaños...»", "176 es la mayoría absoluta del Congreso, que tiene 350 diputados (artículo 162 de la LOREG). Es la mayoría que se necesita en la primera votación de investidura (artículo 99 de la Constitución)."], source: { href: "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a99", label: "BOE: Constitución, artículo 99" } },
            { cells: ["«Se han construido un millón [de viviendas] en los últimos años»", "No hemos podido comprobarlo: no dijo qué periodo ni qué dato (viviendas iniciadas, terminadas o visados). Lo revisaremos con la estadística oficial del Ministerio de Vivienda si su equipo concreta la cifra."], source: { href: "https://www.mivau.gob.es/vivienda/estadisticas", label: "Ministerio de Vivienda: estadísticas de vivienda" } },
            { cells: ["Milei «ha bajado el salario mínimo interprofesional un 40%»", "Es un dato de Argentina: no se puede contrastar con el BOE ni con el INE. No lo comprobamos."], source: RTVE_CRONICA },
            { cells: ["«Subo las pensiones o el SMI»", "Las pensiones y el SMI se fijan cada año por real decreto publicado en el BOE. Las cuantías de 2026 y lo que propone cada partido están en nuestra página de pensiones."], source: { href: "/elecciones/quiere-algun-partido-quitar-las-pensiones", label: "RutaTrámite: pensiones en el 29-N" } },
          ],
        },
      },
      {
        id: "metodo",
        title: "Cómo hemos hecho este artículo",
        paragraphs: [
          "Todas las frases entre comillas están tal y como las publicaron RTVE (crónica oficial del programa) y El Confidencial (directo de la entrevista). Hemos usado X solo para localizar las frases, nunca como única fuente. Si una frase no aparecía en un medio, no la hemos incluido.",
          `Última actualización: ${UPD}. Si la transcripción de RTVE cambia alguna frase, corregimos y lo indicamos aquí.`,
        ],
      },
    ],
  },
  {
    id: "29n-agenda-mitines",
    pack: "elecciones",
    reviewedAt: "2026-11-15",
    disclaimer: "",
    path: "/elecciones/agenda-mitines-29n",
    h1: "Agenda de mítines del 29-N: próximos actos de cada candidato",
    title: "Agenda de mítines del 29-N: fechas y ciudades por candidato",
    description: "Próximos mítines y actos de Feijóo, Sánchez, Abascal y Colau antes del 29-N: fecha, ciudad, lugar y fuente. Solo actos anunciados. Se actualiza a diario.",
    lead: `Respuesta corta: estos son los próximos actos públicos anunciados por los candidatos a las elecciones del 29 de noviembre, con fecha, ciudad, lugar y la fuente donde se anunciaron. Solo incluimos actos futuros publicados por el propio partido o por un medio fiable. Los partidos van en el orden de votos de las generales de 2023. Última actualización: ${UPD}.`,
    cta: VOX_ACTOS,
    secondaryCta: { href: "/elecciones/campana-y-precampana", label: "Campaña y precampaña: qué fechas marca la ley" },
    sources: [FEIJOO_SANTANDER_EP, FEIJOO_GIRA_EP, FEIJOO_PAMPLONA_DN, EFE_15N, SANCHEZ_ALCORCON_AH, SANCHEZ_CIERRE_EP, VOX_ACTOS_15, FA_CAMPANA_EP, FEIJOO_VALENCIA_EP, FEIJOO_VALENCIA_VP, VOX_CAMPANA_ED, DEBATE_RTVE_19, DEBATE_RTVE_EMI, DEBATE_EFE_26, LASEXTA_13N, URDA_SUSPENSION, PP_CAMPANA_EM, FEIJOO_SANTIAGO_CD, FEIJOO_SANTIAGO_ABC, SANCHEZ_SEVILLA_EP, EFE_SEMANA],
    related: [{ href: "/elecciones", label: "Sánchez y Jordi Wild: cuándo sale la entrevista en The Wild Project" }, { href: "/elecciones/voto-util-29n", label: "Voto útil: derecha, izquierda y peso de tu provincia" }, ENTREV, ARTIC, DEBATE, CAMPANA, { href: "/elecciones/calendario-29-noviembre", label: "Calendario del 29-N" }, ELEC],
    faqs: [
      { q: "¿Cuándo empieza la campaña electoral del 29-N?", a: "A las 0:00 del viernes 13 de noviembre de 2026 y termina a las 24:00 del viernes 27 (Real Decreto 806/2026). Los actos de antes son de precampaña." },
      { q: "¿Por qué hay candidatos sin actos en la tabla?", a: "Porque ni su partido ni un medio fiable han publicado todavía la fecha y el lugar. Marcamos «sin agenda publicada» y lo revisamos cada día." },
      { q: "¿En qué orden aparecen los partidos?", a: "Por votos en las elecciones generales de 2023: PP, PSOE, Vox y Sumar (hoy en Frente Amplio)." },
      { q: "¿Se puede ir a un mitin sin ser afiliado?", a: "Los actos públicos anunciados suelen ser abiertos, pero cada partido fija el acceso. Consulta la fuente de cada acto." },
    ],
    sections: [
      {
        id: "agenda",
        title: "Próximos actos anunciados",
        paragraphs: ["Quitamos cada acto cuando ya se ha celebrado.", "Tras el accidente ferroviario de Urda (Toledo) del 28 de octubre, todos los partidos salvo Vox suspendieron sus actos de precampaña; desde el 6 de noviembre todos han vuelto a los mítines. La campaña oficial empezó a las 0:00 del viernes 13 de noviembre y termina el viernes 27. El PP ha avisado de que irá anunciando la agenda de Feijóo con unos cinco días de antelación (El Mundo, 6 de noviembre)."],
        table: {
          caption: `Agenda de actos del 29-N (actualizada el ${UPD})`,
          head: ["Partido y candidato", "Fecha", "Ciudad", "Lugar", "Fuente"],
          rows: [
            { cells: ["PP · Alberto Núñez Feijóo", "Domingo 15 de noviembre, 12:00", "Santander", "Palacio de Exposiciones y Congresos, con María José Sáenz de Buruaga"], source: FEIJOO_SANTANDER_EP },
            { cells: ["PP · Alberto Núñez Feijóo", "Lunes 16 de noviembre (por la mañana; hora no publicada)", "Lleida", "No publicado"], source: FEIJOO_GIRA_EP },
            { cells: ["PP · Alberto Núñez Feijóo", "Lunes 16 de noviembre, 19:00", "Pamplona", "Hotel NH Iruña Park, con Cristina Ibarrola (UPN-PP)"], source: FEIJOO_PAMPLONA_DN },
            { cells: ["PP · Alberto Núñez Feijóo", "Martes 17 de noviembre (por la mañana; hora no publicada)", "Bilbao", "No publicado"], source: FEIJOO_GIRA_EP },
            { cells: ["PP · Alberto Núñez Feijóo", "Martes 17 de noviembre (por la tarde; hora no publicada)", "La Rioja (ciudad no publicada)", "No publicado"], source: FEIJOO_GIRA_EP },
            { cells: ["PP · Alberto Núñez Feijóo", "Sábado 21 de noviembre (hora no publicada)", "València", "Plaza de toros"], source: FEIJOO_VALENCIA_EP },
            { cells: ["PSOE · Pedro Sánchez", "Domingo 15 de noviembre, 11:30 (presentación del programa)", "Alcorcón", "Polideportivo Los Cantos"], source: SANCHEZ_ALCORCON_AH },
            { cells: ["PSOE · Pedro Sánchez", "Viernes 27 de noviembre (cierre de campaña; hora no publicada)", "Madrid", "No publicado"], source: SANCHEZ_CIERRE_EP },
            { cells: ["Vox · Santiago Abascal", "Domingo 15 de noviembre (hora no publicada)", "Cornellà de Llobregat", "Acto público (lugar no publicado)"], source: VOX_ACTOS_15 },
            { cells: ["Vox · Santiago Abascal", "Lunes 16 de noviembre (hora no publicada)", "Tenerife", "Acto público (lugar no publicado)"], source: VOX_ACTOS_15 },
            { cells: ["Vox · Santiago Abascal", "Martes 17 de noviembre (hora no publicada)", "Lanzarote", "Declaración a medios (lugar no publicado)"], source: VOX_ACTOS_15 },
            { cells: ["Vox · Santiago Abascal", "Martes 17 de noviembre (hora no publicada)", "Las Palmas de Gran Canaria", "Acto público (lugar no publicado)"], source: VOX_ACTOS_15 },
            { cells: ["Vox · Santiago Abascal", "Jueves 19 de noviembre (hora no publicada)", "Gijón", "Declaración a medios (lugar no publicado)"], source: VOX_ACTOS_15 },
            { cells: ["Vox · Santiago Abascal", "Viernes 20 de noviembre (hora no publicada)", "Salamanca", "Declaración a medios (lugar no publicado)"], source: VOX_ACTOS_15 },
            { cells: ["Vox · Santiago Abascal", "Viernes 27 de noviembre (cierre de campaña; hora no publicada)", "València", "No publicado"], source: VOX_CAMPANA_ED },
            { cells: ["Frente Amplio · Ada Colau", "Domingo 15 de noviembre (hora no publicada)", "Zaragoza", "Mitin con Chunta Aragonesista (lugar no publicado)"], source: EFE_15N },
            { cells: ["Frente Amplio · Ada Colau", "Jueves 19 de noviembre (hora no publicada)", "València", "Con Compromís-Frente Valenciano (lugar no publicado)"], source: FA_CAMPANA_EP },
            { cells: ["Frente Amplio · Ada Colau", "Sábado 21 de noviembre (acto central; hora no publicada)", "Barcelona", "No publicado"], source: FA_CAMPANA_EP },
            { cells: ["Frente Amplio · Ada Colau", "Domingo 22 de noviembre (hora no publicada)", "Canarias (ciudad no publicada)", "Con Unidad del Pueblo Canario"], source: FA_CAMPANA_EP },
            { cells: ["Frente Amplio · Ada Colau", "Lunes 23 de noviembre (hora no publicada)", "A Coruña", "No publicado"], source: FA_CAMPANA_EP },
            { cells: ["Frente Amplio · Ada Colau", "Viernes 27 de noviembre (cierre de campaña; hora no publicada)", "Madrid", "No publicado"], source: FA_CAMPANA_EP },
          ],
        },
      },
      {
        id: "debates",
        title: "Debates con fecha",
        paragraphs: [
          "Pódcast: el 13 de noviembre The Wild Project publicó en YouTube las entrevistas de Jordi Wild a Ada Colau, Alberto Núñez Feijóo y Pedro Sánchez. La entrevista prevista con Santiago Abascal no se publicó ese día (La Vanguardia, 13-11-2026). Detalle y enlaces al vídeo oficial, en la página de entrevistas y pódcast.",
          "El cara a cara entre Pedro Sánchez y Alberto Núñez Feijóo es el jueves 19 de noviembre a las 22:00. Lo organiza la Academia de Televisión, lo modera María Casado y RTVE lo emite en directo (La 1, el Canal 24 horas, TVE Internacional, RNE, RTVE.es y RTVE Play). El debate a cuatro del jueves 26 lo organiza también la Academia de Televisión; previsiblemente participan Sánchez, Feijóo, Santiago Abascal y Ada Colau; EFE informa de que la Junta Electoral Central debe decidir si participa Podemos. RTVE organiza el lunes 23 a las 22:00 un debate de portavoces de ocho formaciones, moderado por Xabier Fortes.",
          "laSexta celebró el viernes 13 de noviembre su debate de representantes sobre vivienda y economía, moderado por Ana Pastor: Juan Bravo (PP), Carlos Cuerpo (PSOE), José María Figaredo (Vox) y Pablo Bustinduy (Frente Amplio).",
          "Todos los detalles, en la página de debates.",
        ],
      },
      {
        id: "criterios",
        title: "Criterios",
        paragraphs: [
          "Incluimos solo actos futuros con fecha anunciada por el partido (web o cuenta oficial) o por un medio fiable. No incluimos rumores ni actos sin fecha. Cubrimos a los cuatro candidatos invitados a los debates; añadiremos otras candidaturas cuando publiquen agenda.",
          "Si ves un acto oficial que falta, escríbenos desde la página de contacto con el enlace a la fuente.",
        ],
      },
    ],
  },
  {
    id: "29n-entrevistas-candidatos",
    pack: "elecciones",
    reviewedAt: "2026-11-15",
    disclaimer: "",
    path: "/elecciones/podcasts-entrevistas-candidatos-29n",
    h1: "Entrevistas y pódcast de los candidatos del 29-N: quién va y cuándo",
    title: "Candidatos del 29-N en pódcast y TV: La Revuelta, Jordi Wild",
    description: "Qué entrevistas y pódcast han aceptado Feijóo, Sánchez, Abascal y Colau antes del 29-N: La Revuelta, The Wild Project y más. Con fecha y fuente.",
    lead: `El 13 de noviembre The Wild Project publicó en YouTube las entrevistas de Jordi Wild a Ada Colau, Alberto Núñez Feijóo y Pedro Sánchez. La entrevista prevista con Santiago Abascal no se publicó ese día (La Vanguardia, 13-11-2026). Ada Colau fue a La Revuelta el martes 10 de noviembre y Feijóo, a El Hormiguero el miércoles 11. Actualizado el ${UPD}.`,
    cta: WILD,
    secondaryCta: REVUELTA_INV,
    sources: [WILD_COLAU_YT, WILD_FEIJOO_YT, WILD_SANCHEZ_YT, WILD_LV, COLAU_REVUELTA_RTVE, FEIJOO_HORM_A3, ABASCAL_REVUELTA_RTVE, EFE_SEMANA, WILD_TWEET, WILD_JORDI_44, WILD_JORDI_PLAN, WILD_FORMATO_EC, WILD_FORMATO_ABC, WILD_WIKI, WILD, WILD_MARCA, SANCHEZ_WILD_HORM, REVUELTA_INV, COLAU_REVUELTA, COLAU_TVE, RTVE_ANUNCIO, FEIJOO_A3, PP_CAMPANA_EM],
    related: [{ href: "/elecciones", label: "Pedro Sánchez en The Wild Project: qué es y cuándo sale" }, ARTIC, AGENDA, DEBATE, CAMPANA, ELEC],
    faqs: [
      { q: "¿Va a ir Feijóo a La Revuelta?", a: "Está invitado. Según fuentes del PP citadas por El Mundo el 6 de noviembre, Feijóo «sopesa» ir, pero «no está decidido». No hay fecha." },
      { q: "¿Cuándo fue Abascal a La Revuelta?", a: "El lunes 9 de noviembre, en La 1. El programa completo está en RTVE Play. Ada Colau fue el martes 10; el programa completo también está en RTVE Play." },
      ...WILD_FAQS,
      { q: "¿Cuánto durarán las entrevistas de Jordi Wild a los candidatos?", a: "Entre 60 y 90 minutos cada una, según escribió Jordi Wild en X («Las charlas serán mucho más cortas que mi formato habitual: 60-90 minutos»), recogido por El Confidencial y ABC el 26 de octubre. Serán individuales: ha descartado un debate a cuatro." },
      { q: "¿Va a ir Sánchez a El Hormiguero?", a: "Pablo Motos dijo que Sánchez está invitado para la campaña del 29-N. En La Revuelta, según El Plural, Sánchez dijo que irá «a El Hormiguero y donde haga falta». No hay fecha publicada." },
    ],
    sections: [
      {
        id: "sanchez-the-wild-project",
        title: "Las entrevistas de The Wild Project",
        paragraphs: [
          `El 13 de noviembre de 2026 The Wild Project publicó en su canal de YouTube las entrevistas a Ada Colau (#391), Alberto Núñez Feijóo (#392) y Pedro Sánchez (#393). Pedro Sánchez lo había confirmado en X el viernes 23 de octubre a las 20:23 (hora peninsular): «${WILD_TEXTO}». Jordi Wild citó el mensaje a las 20:39: «Pues ya estaría: 4/4».`,
          "La entrevista prevista con Santiago Abascal no se publicó el 13 de noviembre, según La Vanguardia. El 22 de octubre Jordi Wild había anunciado que publicaría todas las charlas ese día, primer día oficial de campaña.",
          "Quién es Jordi Wild: Jorge Carrillo de Albornoz Torres, youtuber y podcaster español, autor del canal El Rincón de Giorgio (Wikipedia). Qué es The Wild Project: su pódcast de entrevistas, que empezó en 2020, con formato de charla con un invitado y una tertulia. El realizador y editor es Nacho Amela (Wikipedia).",
          "Formato anunciado por Jordi Wild en X (recogido por El Confidencial y ABC el 26 de octubre): cuatro entrevistas individuales de 60 a 90 minutos, sin debate a cuatro («Descarto el gran debate a cuatro»), y dos periodistas verificadores en el plató («No están a mi favor, sino a favor de lo veraz»). Según ABC, los equipos de campaña no conocerán antes las preguntas y las entrevistas se publicarán íntegras, sin recortes.",
          "En la tabla de abajo están las entrevistas y pódcast de todos los candidatos, con su fuente.",
        ],
      },
      {
        id: "tabla",
        title: "Entrevistas anunciadas por candidato",
        paragraphs: ["«Aceptada, sin fecha» significa que el candidato o el programa han confirmado la participación pero no el día."],
        table: {
          caption: `Entrevistas y pódcast de los candidatos del 29-N (actualizado el ${UPD})`,
          head: ["Partido y candidato", "Programa", "Estado", "Fecha", "Fuente"],
          rows: [
            { cells: ["PP · Alberto Núñez Feijóo", "The Wild Project", "Emitida", "Viernes 13 de noviembre"], source: WILD_FEIJOO_YT },
            { cells: ["PP · Alberto Núñez Feijóo", "La Revuelta (La 1)", "Invitado; el PP dice que «no está decidido»", "—"], source: PP_CAMPANA_EM },
            { cells: ["PP · Alberto Núñez Feijóo", "El Hormiguero (Antena 3)", "Emitida", "Miércoles 11 de noviembre"], source: FEIJOO_HORM_A3 },
            { cells: ["PP · Alberto Núñez Feijóo", "Entrevista en Telecinco", "Celebrada (anunciada por el PP)", "Lunes 2 de noviembre"], source: FEIJOO_VALLADOLID },
            { cells: ["PP · Alberto Núñez Feijóo", "Entrevista en laSexta", "Celebrada (anunciada por el PP)", "Martes 3 de noviembre"], source: FEIJOO_VALLADOLID },
            { cells: ["PP · Alberto Núñez Feijóo", "Espejo Público (Antena 3)", "Celebrada", "Miércoles 4 de noviembre"], source: FEIJOO_A3 },
            { cells: ["PSOE · Pedro Sánchez", "The Wild Project (pódcast de Jordi Wild)", "Emitida", "Viernes 13 de noviembre"], source: WILD_SANCHEZ_YT },
            { cells: ["PSOE · Pedro Sánchez", "La Revuelta (La 1)", "Emitida", "22 de octubre"], source: RTVE_DIRECTO },
            { cells: ["PSOE · Pedro Sánchez", "El Hormiguero (Antena 3)", "Dice que irá; sin fecha", "—"], source: SANCHEZ_WILD_HORM },
            { cells: ["Vox · Santiago Abascal", "The Wild Project", "No publicada el 13 de noviembre", "Estaba prevista el 13 de noviembre"], source: WILD_LV },
            { cells: ["Vox · Santiago Abascal", "La Revuelta (La 1)", "Emitida", "Lunes 9 de noviembre"], source: ABASCAL_REVUELTA_RTVE },
            { cells: ["Frente Amplio · Ada Colau", "The Wild Project", "Emitida", "Viernes 13 de noviembre"], source: WILD_COLAU_YT },
            { cells: ["Frente Amplio · Ada Colau", "Programa de Manu Sánchez en TVE («El Perro Andaluz», grabado en Bilbao)", "Entrevistada", "22 de octubre"], source: COLAU_TVE },
            { cells: ["Frente Amplio · Ada Colau", "La Revuelta (La 1)", "Emitida", "Martes 10 de noviembre"], source: COLAU_REVUELTA_RTVE },
          ],
        },
      },
      {
        id: "criterios",
        title: "Criterios",
        paragraphs: [
          "Solo incluimos entrevistas confirmadas por el programa, el candidato o un medio fiable. Cuando se emiten, enlazamos el vídeo oficial y, si es relevante, un resumen con citas comprobadas como el de Sánchez en La Revuelta.",
          "Jordi Wild planteó al principio que acudieran todos o ninguno; según Europa Press, dio de plazo hasta el viernes 23 de octubre para cerrar las participaciones. Según Marca, publicará las entrevistas el 13 de noviembre y ha rechazado otras peticiones de partidos (Podemos, ERC, Junts y SALF).",
          "Los debates electorales tienen su propia página, enlazada abajo.",
        ],
      },
    ],
  },
];
