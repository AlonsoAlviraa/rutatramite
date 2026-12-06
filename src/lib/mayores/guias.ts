import { Guide } from "@/lib/tramites/types";

export const MAYORES_DESCUENTOS_GUIDES: Guide[] = [
  {
    id: "tarjeta-dorada-renfe",
    pack: "trabajo",
    path: "/mayores/descuentos/tarjeta-dorada-renfe",
    h1: "Tarjeta Dorada de Renfe: precios, requisitos y descuentos",
    title: "Tarjeta Dorada Renfe 2026: precios y requisitos",
    description:
      "Precios oficiales de la Tarjeta Dorada (6 €, 12 € y 15 €), requisitos desde 60 años o incapacidad permanente y rebajas del 25 % al 40 % en AVE y Media Distancia.",
    lead: "La Tarjeta Dorada es nominativa e intransferible: permite ahorrar entre un 25 % y un 40 % en trenes de Renfe por 6 euros al año si tienes 60 años o eres pensionista de incapacidad permanente.",
    reviewedAt: "2026-11-15",
    cta: {
      href: "https://www.renfe.com/es/es/viajar/informacion-util/tarjetas-y-descuentos/tarjeta-dorada",
      label: "Renovar o consultar Tarjeta Dorada en Renfe",
    },
    secondaryCta: {
      href: "/mayores/descuentos",
      label: "Comprobar qué más ventajas te corresponden por código postal",
    },
    sections: [
      {
        id: "quien-puede-sacarla",
        title: "Quién tiene derecho a la Tarjeta Dorada sin esperar a los 65 años",
        paragraphs: [
          "A diferencia de otras bonificaciones ligadas a la jubilación ordinaria, la Tarjeta Dorada se abre a los 60 años cumplidos para cualquier residente o visitante que acredite su edad mediante DNI, NIE o pasaporte en vigor.",
          "También acceden desde los 18 años las personas pensionistas de la Seguridad Social por incapacidad permanente (total, absoluta o gran invalidez), las de clases pasivas retiradas por inutilidad física o psíquica y quienes tengan reconocida una discapacidad igual o superior al 33 %. En este último supuesto, cuando el grado alcance o supere el 65 %, un acompañante puede viajar disfrutando de las mismas condiciones económicas en el billete.",
        ],
        lists: [
          [
            "Edad general: cualquier persona de 60 años o más, esté jubilada o siga en activo.",
            "Incapacidad permanente (18+): requiere certificado actualizado de pensión o tarjeta acreditativa.",
            "Discapacidad ≥ 33 %: tarjeta o resolución oficial del grado emitido por la comunidad autónoma o Imserso.",
            "Acompañante con el mismo descuento: habilitado cuando la discapacidad reconocida es ≥ 65 %.",
          ],
        ],
      },
      {
        id: "tarifas-vigencia-y-descuentos",
        title: "Cuotas de emisión (1, 2 y 3 años) y porcentajes reales por tren",
        paragraphs: [
          "Renfe mantiene una cuota plana según la duración elegida al comprar o renovar el título nominativo, por lo que amortizas el coste en el primer o segundo trayecto de media o larga distancia.",
          "Los porcentajes no son idénticos en toda la red ferroviaria: en Alta Velocidad y Larga Distancia (AVE, Alvia, Euromed e Intercity) la rebaja general es del 25 % sobre la tarifa disponible, mientras que en Media Distancia Convencional y Cercanías alcanza el 40 % según núcleo y calendario. En Avant el 25 % de lunes a viernes sube al 40 % sábados y domingos.",
        ],
        table: {
          caption: "Modalidades de compra, vigencia y descuentos aplicables con Tarjeta Dorada",
          head: ["Concepto / Servicio ferroviario", "Importe o descuento", "Condición clave"],
          rows: [
            {
              cells: ["Validez 1 año", "6 €", "Emisión en estación, agencia o banca colaboradora"],
              source: {
                label: "Renfe Tarjeta Dorada",
                href: "https://www.renfe.com/es/es/viajar/informacion-util/tarjetas-y-descuentos/tarjeta-dorada",
              },
            },
            {
              cells: ["Validez 2 años", "12 €", "Renovación online habilitada antes de caducar"],
              source: {
                label: "Renfe Tarjeta Dorada",
                href: "https://www.renfe.com/es/es/viajar/informacion-util/tarjetas-y-descuentos/tarjeta-dorada",
              },
            },
            {
              cells: ["Validez 3 años", "15 €", "Ahorro de 3 € frente a tres renovaciones anuales"],
              source: {
                label: "Renfe Tarjeta Dorada",
                href: "https://www.renfe.com/es/es/viajar/informacion-util/tarjetas-y-descuentos/tarjeta-dorada",
              },
            },
            {
              cells: ["AVE y Larga Distancia", "25 % sobre precio dinámico", "Aplicable sobre tarifas Básicas/Elige elegibles"],
              source: {
                label: "Renfe Tarjeta Dorada",
                href: "https://www.renfe.com/es/es/viajar/informacion-util/tarjetas-y-descuentos/tarjeta-dorada",
              },
            },
            {
              cells: ["Avant / Media Distancia / Cercanías", "25 % L–V en Avant / 40 % resto", "Requiere validar la tarjeta al pasar o al revisor"],
              source: {
                label: "Renfe Tarjeta Dorada",
                href: "https://www.renfe.com/es/es/viajar/informacion-util/tarjetas-y-descuentos/tarjeta-dorada",
              },
            },
          ],
        },
      },
      {
        id: "como-pedirla-y-evitar-fallos",
        title: "Dónde tramitar el alta presencial, cómo renovarla online y errores comunes",
        paragraphs: [
          "La primera expedición no se completa únicamente por internet cuando hay que comprobar el DNI físico o la resolución de incapacidad: deberás acudir a las taquillas de cualquier estación de Renfe, a una agencia de viajes autorizada o a las entidades bancarias que emiten la versión vinculada a tarjeta financiera.",
          "Una vez emitida, puedes renovar tu código nominativo por internet dentro de los 90 días previos al vencimiento desde el portal de Renfe e incorporar el número de tarjeta en tu perfil de usuario para comprar billetes sin reescribir el código en cada viaje. Guarda la copia digital o el resguardo impreso junto al DNI porque el interventor solicita ambos documentos al revisar el billete.",
        ],
        lists: [
          [
            "Verifica el número completo antes de pagar en Avlo u otras tarifas promocionales: en ciertas campañas promocionales básicas el descuento puede no acumularse al precio mínimo ya rebajado.",
            "Si ya tienes Abono +65 en Madrid, Cercanías dentro de zonas A–C2 te sale a 0 € sin usar la Tarjeta Dorada.",
            "Para trayectos en autobús de más de 150 km fuera de corredores ferroviarios, compara frente al 30 % de Alsa Plus mayores de 60.",
          ],
        ],
      },
    ],
    sources: [
      {
        label: "Renfe — Tarjeta Dorada oficial",
        href: "https://www.renfe.com/es/es/viajar/informacion-util/tarjetas-y-descuentos/tarjeta-dorada",
      },
      {
        label: "Alsa — Descuento Alsa Plus mayores de 60 años",
        href: "https://www.alsa.es/",
      },
    ],
    faqs: [
      {
        q: "¿Sirve la Tarjeta Dorada en Ouigo o Iryo?",
        a: "No. La Tarjeta Dorada es un producto comercial exclusivo de Renfe; Ouigo e Iryo operan con tarifas dinámicas propias sin tarjeta de descuento homologada por edad.",
      },
      {
        q: "¿Puedo comprar el billete antes de cumplir los 60 años si viajo después de cumplirlos?",
        a: "Debes ser titular de la Tarjeta Dorada vigente tanto al aplicar el código de descuento como en la fecha real del viaje; en estación no te expedirán la tarjeta por edad hasta el día del 60.º cumpleaños.",
      },
    ],
    related: [
      { href: "/mayores/descuentos", label: "Buscador completo de ventajas para mayores" },
      { href: "/mayores/descuentos/abono-mas-65-madrid", label: "Abono +65 Madrid (0 €) y Tarjeta madridmayor" },
      { href: "/mayores/descuentos/viajes-imserso-precios-requisitos", label: "Viajes del Imserso y plazas de 50 €" },
      { href: "/trabajo/como-pedir-la-jubilacion", label: "Cómo pedir la jubilación paso a paso" },
    ],
  },
  {
    id: "bono-social-electrico-pensionistas",
    pack: "trabajo",
    path: "/mayores/descuentos/bono-social-electrico-pensionistas",
    h1: "Bono Social Eléctrico para pensionistas: 42,5 % y 57,5 % y Bono Térmico",
    title: "Bono Social Eléctrico y Térmico 2026: requisitos",
    description:
      "Cómo solicitar el Bono Social Eléctrico del 42,5 % o 57,5 % vigente hasta el 31 de diciembre de 2026 con pensión mínima o bajos ingresos y cobrar el Bono Térmico.",
    lead: "Los hogares pensionistas en tarifa regulada PVPC disfrutan en 2026 de un 42,5 % de descuento como consumidor vulnerable o del 57,5 % como vulnerable severo hasta el 31 de diciembre, además del ingreso automático del Bono Social Térmico.",
    reviewedAt: "2026-11-15",
    cta: {
      href: "https://www.bonosocial.gob.es/",
      label: "Consultar requisitos oficiales en bonosocial.gob.es",
    },
    secondaryCta: {
      href: "/mayores/descuentos/cambios",
      label: "Ver alertas de medidas que caducan el 31 de diciembre de 2026",
    },
    sections: [
      {
        id: "descuentos-y-fecha-clave-2026",
        title: "Porcentajes en vigor en 2026 y vigilancia de la fecha límite del 31 de diciembre",
        paragraphs: [
          "La normativa estatal mantiene durante todo el ejercicio 2026 porcentajes reforzados del 42,5 % para consumidores vulnerables y del 57,5 % para consumidores vulnerables severos, con vigencia expresamente fijada hasta el 31 de diciembre de 2026 salvo nueva prórroga en el Boletín Oficial del Estado.",
          "La rebaja no actúa sobre ofertas del mercado libre: es requisito imprescindible contratar el Precio Voluntario para el Pequeño Consumidor (PVPC) a través de una de las Comercializadoras de Referencia (COR) designadas y tener una potencia contratada igual o inferior a 10 kW en tu vivienda habitual.",
        ],
        table: {
          caption: "Resumen de tramos de descuento eléctrico y ayuda térmica complementaria",
          head: ["Categoría oficial", "Cuantía o descuento", "Vigencia / Observación"],
          rows: [
            {
              cells: ["Consumidor vulnerable", "42,5 % en la factura PVPC", "Confirmado hasta el 31-12-2026"],
              source: { label: "MITECO — Bono Social", href: "https://www.bonosocial.gob.es/" },
            },
            {
              cells: ["Consumidor vulnerable severo", "57,5 % en la factura PVPC", "Renta ≤ 50 % del umbral vulnerable; hasta 31-12-2026"],
              source: { label: "MITECO — Bono Social", href: "https://www.miteco.gob.es/" },
            },
            {
              cells: ["Bono Social Térmico", "Pago único anual ≥ 50 €", "Automático según zona climática A–E si tienes el eléctrico a 31 dic"],
              source: { label: "MITECO — Bono Social Térmico", href: "https://www.miteco.gob.es/" },
            },
          ],
        },
      },
      {
        id: "via-pension-minima-y-renta-iprem",
        title: "Dos caminos de acceso: pensión mínima frente a límites generales IPREM",
        paragraphs: [
          "Un error extendido consiste en pensar que cualquier pensionista obtiene automáticamente el Bono Social con independencia de lo que cobre. En realidad, existen dos puertas de entrada independientes y basta cumplir una de ellas:",
          "Por la vía específica de pensionista de la Seguridad Social por jubilación o incapacidad permanente, todos los titulares perceptores de la unidad familiar deben cobrar la cuantía mínima vigente en cada momento para su clase de pensión y no obtener otros ingresos agregados ajenos a la pensión que superen los 500 euros al año. Por la vía general de renta, si cobras una pensión contributiva superior a la mínima pero la renta conjunta de la unidad de convivencia no supera 1,5 veces el IPREM de 14 pagas (ampliable según miembros del hogar y circunstancias especiales), sigues teniendo derecho al descuento.",
        ],
        lists: [
          [
            "Contrato eléctrico PVPC en vivienda habitual a nombre de persona física y potencia ≤ 10 kW.",
            "Fotocopia del DNI del titular y de todos los miembros mayores de 14 años del hogar.",
            "Certificado de empadronamiento en vigor o libro de familia si conviven más personas.",
            "Certificado de pensión mínima (si entras por vía pensionista) o declaración/comprobación fiscal de renta ante la COR.",
          ],
        ],
      },
      {
        id: "bono-termico-y-abono-telefonico",
        title: "Cómo desencadena el Bono Social Térmico y el Abono Social telefónico",
        paragraphs: [
          "Tener activo el Bono Social Eléctrico a fecha 31 de diciembre convierte automáticamente al titular en beneficiario del Bono Social Térmico del año siguiente, sin presentar instancia adicional. La comunidad autónoma abona un pago único anual por transferencia en la cuenta donde se domicilia la factura eléctrica, con un mínimo estatal de 50 euros que crece en provincias frías (zonas D y E) y en hogares vulnerables severos.",
          "En paralelo, si la renta familiar no excede del 120 % del IPREM (~10.080 €), conviene revisar el Abono Social de telefonía fija del Servicio Universal (70 % de rebaja en cuota de alta y 95 % en cuota mensual de línea fija individual, incompatible con paquetes convergentes de fibra y móvil).",
        ],
      },
    ],
    sources: [
      { label: "MITECO — Portal oficial del Bono Social", href: "https://www.bonosocial.gob.es/" },
      { label: "MITECO — Información general energética", href: "https://www.miteco.gob.es/" },
      { label: "Movistar — Servicio Universal Abono Social", href: "https://www.movistar.es/" },
    ],
    faqs: [
      {
        q: "Si estoy en el mercado libre con una tarifa fija, ¿pierdo el Bono Social?",
        a: "Sí. El Bono Social solo se aplica en la tarifa regulada PVPC dentro de una Comercializadora de Referencia. La propia solicitud ante la COR incluye el cambio a tarifa PVPC si aceptas las condiciones.",
      },
      {
        q: "¿Por qué figura el 31 de diciembre de 2026 como fecha de atención?",
        a: "Porque los porcentajes transitorios del 42,5 % y 57,5 % tienen fijada esa fecha de cierre normativo. Conviene vigilar en noviembre y diciembre las actualizaciones publicadas en el BOE.",
      },
    ],
    related: [
      { href: "/mayores/descuentos", label: "Buscador interactivo de ventajas por código postal" },
      { href: "/mayores/descuentos/cambios", label: "Cambios y caducidades en 60 días" },
      { href: "/trabajo/pension-no-contributiva-2026", label: "Pensión no contributiva y complemento de alquiler 525 €" },
      { href: "/trabajo/revalorizacion-pensiones-2026", label: "Revalorización de pensiones 2026 (+2,7 %) y límites mínimos" },
    ],
  },
  {
    id: "abono-mas-65-madrid",
    pack: "trabajo",
    path: "/mayores/descuentos/abono-mas-65-madrid",
    h1: "Abono +65 en Madrid (0 €) y Tarjeta madridmayor.es: transporte, deporte y comercios",
    title: "Abono +65 Madrid y madridmayor 2026: cómo pedirlos",
    description:
      "Diferencias entre el Abono Transporte +65 del CRTM (0 € en zonas A–C2) y la Tarjeta madridmayor.es del Ayuntamiento (91+ centros y hasta 75 % en Abono Deporte), más ventajas locales como Getafe.",
    lead: "Quien cumple 65 años y está empadronado en la Comunidad de Madrid suele confundir el título gratuito del CRTM para viajar sin coste en Metro, bus y Cercanías con la tarjeta municipal madridmayor.es para centros y deporte. Son gratuitas, distintas y complementarias.",
    reviewedAt: "2026-11-15",
    cta: {
      href: "https://www.crtm.es/",
      label: "Consultar Abono +65 y puntos de recarga en CRTM",
    },
    secondaryCta: {
      href: "https://www.madrid.es/",
      label: "Consultar madridmayor.es y Abono Deporte en madrid.es",
    },
    sections: [
      {
        id: "crtm-abono-65-zonas-y-tarjeta",
        title: "Cómo funciona el Abono +65 del CRTM (0 € en zonas A–C2)",
        paragraphs: [
          "El Consorcio Regional de Transportes de Madrid (CRTM) mantiene durante todo el ejercicio 2026 la gratuidad del Abono +65 en la recarga anual para todas las zonas tarifarias de la región (A, B1, B2, B3, C1 y C2), con un horizonte vigente hasta el 31 de diciembre de 2026.",
          "La recarga es de 0 euros para personas de 65 años o más empadronadas en cualquier municipio de la Comunidad de Madrid. Si todavía no posees la Tarjeta Transporte Público (TTP) personal roja con fotografía, debes abonar una tasa única de emisión de 4 euros la primera vez. Conviene validar la recarga gratuita de 365 días en máquinas de Metro, estancos autorizados o desde la app oficial antes de que caduque el periodo anual.",
        ],
        table: {
          caption: "Comparativa entre tarjetas para mayores en Madrid y ejemplos metropolitanos",
          head: ["Tarjeta o beneficio", "Ámbito geográfico", "Coste / Ventaja verificada"],
          rows: [
            {
              cells: ["Abono Transporte +65 (CRTM)", "Toda la Comunidad de Madrid (zonas A–C2)", "0 € recarga anual hasta 31-12-2026 (4 € emisión TTP)"],
              source: { label: "CRTM Madrid", href: "https://www.crtm.es/" },
            },
            {
              cells: ["Tarjeta madridmayor.es", "Madrid capital (código postal 28001–28055)", "Gratuita; acceso a 91+ centros y 10 %–20 % en comercios"],
              source: { label: "Ayuntamiento de Madrid", href: "https://www.madrid.es/" },
            },
            {
              cells: ["Abono Deporte Madrid (+65 / madridmayor)", "Centros Deportivos Municipales de Madrid", "70 %–75 % de reducción sobre tarifas generales"],
              source: { label: "Ayuntamiento de Madrid", href: "https://www.madrid.es/" },
            },
            {
              cells: ["Piscinas y deporte municipal en Getafe", "Getafe (código postal 28901–28909)", "0 € en piscinas de verano L–J (+65) y 50 % (60–64 años)"],
              source: { label: "Ayuntamiento de Getafe", href: "https://www.getafe.es/" },
            },
            {
              cells: ["Carné de Centros de Mayores autonómicos", "Toda la Comunidad de Madrid (+60)", "Gratuito; talleres y acceso a Rutas Culturales"],
              source: { label: "Comunidad de Madrid", href: "https://www.comunidad.madrid/" },
            },
          ],
        },
      },
      {
        id: "tarjeta-madridmayor-y-deporte",
        title: "Qué aporta la Tarjeta madridmayor.es desde los 60 años si eres pensionista",
        paragraphs: [
          "Si vives en Madrid capital, la tarjeta municipal madridmayor.es se tramita gratis y en el acto en las Oficinas de Atención a la Ciudadanía (Línea Madrid) llevando el DNI. No exige cita previa en la mayoría de oficinas (salvo excepciones puntuales como Aravaca o El Pardo), donde te realizan la fotografía en ventanilla.",
          "Da acceso a más de 91 Centros Municipales de Mayores, descuentos de entre el 10 % y el 20 % en comercios adheridos y bonificaciones de hasta el 70 %–75 % en el Abono Deporte Madrid (piscinas cubiertas y de verano y salas deportivas). Quienes tienen entre 60 y 64 años también pueden obtenerla si perciben una pensión o son cónyuges o pareja de hecho de un titular.",
        ],
      },
      {
        id: "municipios-metropolitanos-y-rutas",
        title: "Qué cambia fuera de la capital: ejemplo de Getafe y carné autonómico",
        paragraphs: [
          "El Abono Transporte +65 del CRTM cubre por igual a Madrid capital y a municipios del área metropolitana como Getafe, Móstoles, Alcalá de Henares, Leganés o Fuenlabrada. En cambio, las tarjetas municipales de deporte y ocio dependen del empadronamiento local.",
          "En Getafe, por ejemplo, los empadronados de 65 años o más disfrutan de acceso gratuito de lunes a jueves en piscinas municipales de verano y de una rebaja del 50 % entre los 60 y 64 años mediante su acreditación local y portal deportivo. Paralelamente, la Comunidad de Madrid gestiona su red de centros autonómicos desde los 60 años y prepara la unificación del futuro Carné Senior +55 para el primer semestre de 2027 (listado en nuestra página de seguimiento mientras evoluciona su catálogo).",
        ],
        lists: [
          [
            "Empadronamiento en cualquier localidad de la región: pide el Abono +65 CRTM y el carné autonómico de Centros de Mayores.",
            "Empadronamiento en Madrid capital (280xx): añade la tarjeta madridmayor.es en Línea Madrid y activa la reducción del Abono Deporte.",
            "Empadronamiento en otro municipio madrileño (p. ej. Getafe 2890x): revisa las ordenanzas de piscinas y centros deportivos de tu ayuntamiento.",
          ],
        ],
      },
    ],
    sources: [
      { label: "CRTM — Tarjeta Transporte Público Abono +65", href: "https://www.crtm.es/" },
      { label: "Ayuntamiento de Madrid — Mayores y Deportes", href: "https://www.madrid.es/" },
      { label: "Ayuntamiento de Getafe", href: "https://www.getafe.es/" },
      { label: "Comunidad de Madrid — Envejecimiento Activo", href: "https://www.comunidad.madrid/" },
    ],
    faqs: [
      {
        q: "Si tengo la tarjeta madridmayor.es pero tengo 62 años, ¿viajo gratis en Metro?",
        a: "No. El Abono Transporte +65 gratuito del CRTM exige haber cumplido los 65 años. Entre los 60 y 64 años puedes obtener madridmayor.es si eres pensionista en Madrid capital, pero en Metro y EMT utilizarás las tarifas ordinarias o títulos propios de tu perfil.",
      },
      {
        q: "¿Sirve la Tarjeta madridmayor en municipios como Getafe o Leganés?",
        a: "La tarjeta madridmayor.es está reservada a empadronados en el municipio de Madrid. Si estás empadronado en Getafe u otro municipio, dispones de tu propio carné/tarjeta ciudadana municipal y del Abono +65 regional del CRTM.",
      },
    ],
    related: [
      { href: "/mayores/descuentos", label: "Comprobar ventajas por código postal (28001, 28901…)" },
      { href: "/mayores/descuentos/tarjeta-dorada-renfe", label: "Tarjeta Dorada de Renfe para viajes fuera de Madrid" },
      { href: "/mayores/descuentos/cine-senior-cultura-mayores", label: "Museos gratis en Madrid, teatros y Cine Sénior" },
      { href: "/mayores/descuentos/cambios", label: "Estado del Abono +65 ante el 31 de diciembre de 2026" },
    ],
  },
  {
    id: "viajes-imserso-precios-requisitos",
    pack: "trabajo",
    path: "/mayores/descuentos/viajes-imserso-precios-requisitos",
    h1: "Viajes del Imserso 2026: 879.213 plazas, tarifa plana de 50 € y Termalismo",
    title: "Viajes Imserso y Termalismo 2026: requisitos y 50 €",
    description:
      "Guía basada en BOE-A-2026-12865: 879.213 plazas de Turismo, 7.447 plazas con tarifa plana de 50 € para rentas PNC y ~199.000 plazas de Termalismo en 87 balnearios.",
    lead: "El programa de Turismo del Imserso regula 879.213 plazas e introduce 7.447 plazas con tarifa plana de 50 euros para rentas iguales o inferiores a una pensión no contributiva, complementadas por las 199.000 plazas de Termalismo.",
    reviewedAt: "2026-11-15",
    cta: {
      href: "https://www.imserso.es/",
      label: "Acceder a la Sede Electrónica del Imserso",
    },
    secondaryCta: {
      href: "/trabajo/pension-no-contributiva-2026",
      label: "Consultar cuantía de la Pensión No Contributiva (8.803,20 €/año)",
    },
    sections: [
      {
        id: "quien-accede-a-turismo-y-balnearios",
        title: "Requisitos de pensión o edad y normas para acudir con acompañante",
        paragraphs: [
          "Tanto en el Programa de Turismo como en el de Termalismo pueden participar las personas residentes en España que sean pensionistas de jubilación del Sistema de Seguridad Social, pensionistas de viudedad con 55 o más años cumplidos o pensionistas por otros conceptos y perceptores de prestaciones de desempleo con al menos 60 años.",
          "Quienes no cobren pensión propia también acceden si figuran como asegurados o beneficiarios del Sistema de la Seguridad Social español con 65 años o más. En ambos programas es posible viajar acompañado del cónyuge o pareja de hecho sin necesidad de que el acompañante cumpla el requisito de edad o pensión, así como con hijos que acrediten un grado de discapacidad igual o superior al 45 % compartiendo habitación.",
        ],
        table: {
          caption: "Cifras oficiales verificadas del Turismo Social y Termalismo del Imserso",
          head: ["Programa oficial", "Plazas / Importe verificado", "Dato destacado"],
          rows: [
            {
              cells: ["Programa de Turismo Imserso", "879.213 plazas totales", "Regulado en BOE-A-2026-12865; costa, islas y escapadas"],
              source: { label: "Imserso (BOE-A-2026-12865)", href: "https://www.imserso.es/" },
            },
            {
              cells: ["Tarifa plana rentas bajas (Turismo)", "7.447 plazas reservadas a 50 €", "Ingresos iguales o inferiores a Pensión No Contributiva"],
              source: { label: "Imserso (BOE-A-2026-12865)", href: "https://www.imserso.es/" },
            },
            {
              cells: ["Programa de Termalismo (balnearios)", "~199.000 plazas en 87 balnearios", "Turnos de 10 días / 9 noches entre 322 € y 477 €"],
              source: { label: "Imserso — Termalismo", href: "https://www.imserso.es/" },
            },
          ],
        },
      },
      {
        id: "tarifa-plana-50-euros-y-baremo",
        title: "Cómo funcionan las 7.447 plazas a 50 euros y el baremo por renta",
        paragraphs: [
          "La reserva de 7.447 plazas con precio único de 50 euros está concebida para que pensionistas con recursos equivalentes o inferiores a los de una Pensión No Contributiva (PNC) de jubilación o invalidez no queden fuera por el coste habitual de los destinos insulares o peninsulares.",
          "A la hora de tramitar la solicitud o revisar la carta de renovación anual, es fundamental declarar con exactitud los datos económicos y familiares para obtener la puntuación correcta en el baremo (que valora edad, discapacidad, situación económica y participación en campañas anteriores) y que quede reflejado tu derecho preferente a tarifa reducida.",
        ],
      },
      {
        id: "termalismo-precios-y-plazos",
        title: "Balnearios del Imserso: qué incluye la estancia de 10 días y cuándo pedirla",
        paragraphs: [
          "Cada turno de Termalismo dura 10 días (9 noches) e incluye alojamiento, pensión completa en habitación doble compartida, reconocimiento médico al llegar para pautar las aguas, tratamientos termales básicos, seguimiento sanitario y seguro colectivo, con precios entre 322 y 477 euros según establecimiento y temporada.",
          "Existen dos ventanas principales de solicitud cada temporada: una hacia principios de diciembre para los turnos de febrero a agosto, y una segunda hacia mayo para los turnos de septiembre a diciembre (quedando lista de espera para vacantes). El alta nueva puede enviarse por la Sede Electrónica del Imserso sin necesidad de certificado digital ni Cl@ve.",
        ],
        lists: [
          [
            "Si ya participaste anteriormente en Turismo Imserso, revisa la carta de renovación en tu domicilio y modifica tus preferencias antes de la fecha tope si cambiaron tus ingresos o dirección.",
            "Para Termalismo, comprueba previamente con tu médico de cabecera que no existen contraindicaciones a los baños termales solicitados.",
            "Antes de embarcar o cruzar fronteras en escapadas combinadas, recuerda pedir la Tarjeta Sanitaria Europea gratuita si viajas al extranjero en UE/EEE/Suiza/Reino Unido.",
          ],
        ],
      },
    ],
    sources: [
      { label: "Imserso — Sede y Turismo Social", href: "https://www.imserso.es/" },
      { label: "Seguridad Social — Pensión No Contributiva", href: "https://www.seg-social.es/" },
    ],
    faqs: [
      {
        q: "Si soy jubilado con 61 años por jubilación anticipada, ¿puedo pedir el Imserso?",
        a: "Sí. El requisito para pensionistas de jubilación del Sistema de Seguridad Social permite participar cualquiera que sea la edad tras acceder a la pensión; el umbral de 65 años se exige a quienes acceden sin pensión propia.",
      },
      {
        q: "¿Necesito certificado digital para enviar una alta nueva en el Imserso?",
        a: "No en el formulario web de nueva solicitud de la Sede Electrónica del Imserso, que permite registrar los datos sin Cl@ve ni certificado electrónico, aunque también sigue disponible la presentación en papel.",
      },
    ],
    related: [
      { href: "/mayores/descuentos", label: "Buscador completo de descuentos para mayores" },
      { href: "/mayores/descuentos/tarjeta-dorada-renfe", label: "Tarjeta Dorada de Renfe para viajar hasta el punto de salida" },
      { href: "/mayores/descuentos/cine-senior-cultura-mayores", label: "Paradores Días Dorados (+55) y cultura a 0–2 €" },
      { href: "/trabajo/jubilacion-anticipada-2026", label: "Jubilación anticipada: coeficientes y edad de acceso" },
    ],
  },
  {
    id: "cine-senior-cultura-mayores",
    pack: "trabajo",
    path: "/mayores/descuentos/cine-senior-cultura-mayores",
    h1: "Cine Sénior a 2 €, museos gratuitos, Paradores Días Dorados y Carrefour +65",
    title: "Cine Sénior a 2 €, museos gratis +65 y Paradores 2026",
    description:
      "Todas las ventajas de acceso rápido con el DNI o carné gratuito: Cine Sénior a 2 € los martes, museos estatales gratuitos, Paradores Días Dorados (10 % desde los 55 años) y Tarjeta +65 de Carrefour.",
    lead: "Más allá de las grandes ayudas eléctricas o de transporte, existen rebajas semanales en cine, museos, teatro, hoteles de Paradores y cesta de frescos en supermercados que se activan en taquilla o con una tarjeta gratuita en tienda.",
    reviewedAt: "2026-11-15",
    cta: {
      href: "https://www.cultura.gob.es/",
      label: "Consultar programas culturales y Museos Estatales",
    },
    secondaryCta: {
      href: "/mayores/descuentos",
      label: "Filtrar estas ventajas por tu código postal y edad",
    },
    sections: [
      {
        id: "cine-senior-martes-dos-euros",
        title: "Cine Sénior los martes a 2 €: cómo comprar en más de 400 salas",
        paragraphs: [
          "El programa Cine Sénior impulsado por el Ministerio de Cultura junto al ICAA y el sector de la exhibición (FECE) permite a las personas de 65 años o más acudir al cine todos los martes por 2 euros la entrada en más de 400 salas adheridas de toda España, superando el millón seiscientos mil espectadores en ediciones previas.",
          "Las entradas están disponibles tanto en taquilla como en la web o aplicación de las salas participantes seleccionando la tarifa específica Cine Sénior, pero es obligatorio mostrar el DNI físico al acceder a la sala para comprobar la edad.",
        ],
        table: {
          caption: "Comparativa de cultura, ocio, Paradores y supermercados verificados",
          head: ["Programa / Entidad", "Rebaja verificada", "Edad y acreditación"],
          rows: [
            {
              cells: ["Cine Sénior (martes)", "2 € por entrada (> 400 cines)", "65+ años con DNI en taquilla o control de sala"],
              source: { label: "Ministerio de Cultura (ICAA)", href: "https://www.cultura.gob.es/" },
            },
            {
              cells: ["Museos Estatales y Reina Sofía", "0 € entrada gratuita permanente", "65+ con DNI (o pensionistas en Museos Estatales)"],
              source: { label: "Museo Reina Sofía / Cultura", href: "https://www.museoreinasofia.es/" },
            },
            {
              cells: ["Museo del Prado / Thyssen / Patrimonio Nacional", "50 % Prado (7,50 €) / 10 € Thyssen / Reducida Reales Sitios", "65+ en taquilla (Thyssen incluye pensionistas)"],
              source: { label: "Museo del Prado", href: "https://www.museodelprado.es/" },
            },
            {
              cells: ["Teatro Español / Teatros del Canal", "20 % de descuento en entradas", "65+ y jubilados con acreditación"],
              source: { label: "Teatro Español", href: "https://www.teatroespanol.es/" },
            },
            {
              cells: ["Paradores «Días Dorados»", "10 % sobre Tarifa Parador y desayuno", "55+ años (extensible al acompañante de habitación)"],
              source: { label: "Paradores de Turismo", href: "https://www.paradores.es/" },
            },
            {
              cells: ["Carrefour Tarjeta +65", "Ahorro equivalente al IVA en frescos (ChequeAhorro)", "65+ socios gratuitos de El Club Carrefour"],
              source: { label: "Carrefour +65", href: "https://www.carrefour.es/" },
            },
          ],
        },
      },
      {
        id: "museos-estatales-frente-a-reales-sitios",
        title: "Gratuidad frente a tarifa reducida: Prado, Reina Sofía, Thyssen y Patrimonio Nacional",
        paragraphs: [
          "No todos los museos aplican idéntica norma al pasar por taquilla. Los Museos Estatales adscritos al Ministerio de Cultura (Museo Arqueológico Nacional, Cerralbo, Artes Decorativas, Sorolla, Museo del Greco, Museo Nacional de Escultura) y el Museo Nacional Centro de Arte Reina Sofía ofrecen acceso gratuito directo con DNI para mayores de 65 años (y también para pensionistas acreditados en la red ministerial).",
          "En cambio, el Museo Nacional del Prado aplica tarifa reducida al 50 % (7,50 € frente a 15 €), el Museo Thyssen fija 10 euros (frente a 14 €) para +65 y pensionistas, y Patrimonio Nacional aplica tarifa reducida general en el Palacio Real y Reales Sitios salvo jornadas concretas abiertas a todo el público.",
        ],
      },
      {
        id: "paradores-dias-dorados-y-carrefour-65",
        title: "Escapadas en Paradores desde los 55 años y cesta de frescos con Tarjeta +65",
        paragraphs: [
          "En hostelería pública estatal, la promoción Días Dorados de Paradores reduce un 10 % la Tarifa Parador y el desayuno para titulares de 55 años o más, extendiendo ese mismo porcentaje al acompañante que comparta la estancia dentro de las fechas de campaña habilitadas en paradores.es.",
          "En compra diaria de alimentación, quienes hayan cumplido 65 años pueden solicitar gratis en el mostrador de atención al cliente de hipermercados la Tarjeta +65 de Carrefour vinculada a El Club Carrefour: acumula en el ChequeAhorro trimestral un descuento equivalente al IVA de los productos frescos (frutería, verdulería, carnicería, pescadería, panadería y charcutería). En cambio, otras cadenas comerciales sin tarifa fija universal quedan separadas en nuestra lista de pendientes de verificación.",
        ],
      },
    ],
    sources: [
      { label: "Ministerio de Cultura — Cine Sénior y Museos", href: "https://www.cultura.gob.es/" },
      { label: "Museo Nacional Centro de Arte Reina Sofía", href: "https://www.museoreinasofia.es/" },
      { label: "Museo Nacional del Prado", href: "https://www.museodelprado.es/" },
      { label: "Paradores de Turismo — Días Dorados", href: "https://www.paradores.es/" },
      { label: "Carrefour — Tarjeta +65", href: "https://www.carrefour.es/" },
    ],
    faqs: [
      {
        q: "¿Si soy jubilado de 62 años entro en la tarifa de 2 € de Cine Sénior?",
        a: "No. Cine Sénior establece como criterio único haber cumplido 65 años o más, comprobado con documento de identidad oficial en taquilla o acceso a sala.",
      },
      {
        q: "¿Los museos del Paseo del Arte exigen sacar la entrada online o en taquilla?",
        a: "En el Reina Sofía la gratuidad de +65 años se solicita directamente en taquilla el mismo día de la visita mostrando DNI o pasaporte. Conviene ir con margen horario en festivos y puentes.",
      },
    ],
    related: [
      { href: "/mayores/descuentos", label: "Buscador interactivo de ventajas para jubilados y mayores" },
      { href: "/mayores/descuentos/abono-mas-65-madrid", label: "Abono +65 Madrid (0 €) para ir en Metro o bus al cine y museo" },
      { href: "/mayores/descuentos/viajes-imserso-precios-requisitos", label: "Viajes del Imserso y escapadas termales" },
      { href: "/mayores/descuentos/cambios", label: "Registro de verificación y elementos pendientes" },
    ],
  },
];

const BIDIRECTIONAL_PENSION_LINKS: Record<
  string,
  { href: string; label: string }[]
> = {
  "/trabajo/como-pedir-la-jubilacion": [
    {
      href: "/mayores/descuentos",
      label: "Buscador de descuentos y ventajas tras jubilarte (por código postal)",
    },
    {
      href: "/mayores/descuentos/tarjeta-dorada-renfe",
      label: "Tarjeta Dorada Renfe desde 60 años o incapacidad",
    },
  ],
  "/trabajo/revalorizacion-pensiones-2026": [
    {
      href: "/mayores/descuentos",
      label: "Todas las ventajas económicas y ayudas compatibles en 2026",
    },
    {
      href: "/mayores/descuentos/bono-social-electrico-pensionistas",
      label: "Bono Social Eléctrico (42,5 % / 57,5 %) y pensión mínima",
    },
  ],
  "/trabajo/jubilacion-anticipada-2026": [
    {
      href: "/mayores/descuentos",
      label: "Qué descuentos puedes pedir ya desde los 60 años",
    },
  ],
  "/trabajo/pension-no-contributiva-2026": [
    {
      href: "/mayores/descuentos/viajes-imserso-precios-requisitos",
      label: "Imserso con tarifa plana de 50 € para rentas PNC",
    },
    {
      href: "/mayores/descuentos/bono-social-electrico-pensionistas",
      label: "Bono Social Eléctrico y Térmico con bajos ingresos",
    },
  ],
};

export function enlazarMayores(guide: Guide): Guide {
  const extra = BIDIRECTIONAL_PENSION_LINKS[guide.path];
  if (!extra) return guide;
  const existingHrefs = new Set(guide.related.map((item) => item.href));
  const additions = extra.filter((item) => !existingHrefs.has(item.href));
  if (additions.length === 0) return guide;
  return {
    ...guide,
    related: [...guide.related, ...additions],
  };
}
