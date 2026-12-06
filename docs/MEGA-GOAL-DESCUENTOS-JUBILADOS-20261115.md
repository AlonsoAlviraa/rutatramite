# Mega-Goal Verificable: Nicho «Descuentos y Ventajas para Jubilados y Mayores en España» (`/mayores/descuentos`)

**Fecha de especificación:** 2026-11-15  
**Alcance técnico de esta entrega:** Implementación local verificable en RutaTrámite (`next` + exportación/build estático), validación de esquema JSON (`ajv`), suite de pruebas automatizadas (`vitest`) y auditorías de compilación, descubribilidad y accesibilidad. *(Se distingue explícitamente entre implementación/verificación local y posterior despliegue a producción, rastreo en Google Search Console, indexación y métricas reales de ingresos.)*

---

## 0. Corrección forense (Fase 0) y contexto de partida

1. **Estado real del sitio antes de esta ampliación:**
   - `public/sitemap.xml` contiene **184 URLs** alineadas con `src/lib/seo/consolidacion-20261110.json` (`sitemap_keep`).
   - `public/llms.txt` debe coincidir byte a byte con `renderLlmsTxt()` y mantenerse por debajo de **200 líneas** (y sin términos promocionales de métricas en los titulares, validado por `tests/seo-geo-mega.test.ts` y `tests/enlazado-indexacion-20261017.test.ts`).
   - La cuenta de AdSense (`ca-pub-5984256473146677`) está integrada en `src/app/layout.tsx`.
2. **Por qué el nicho «descuentos +60 / +65 y pensionistas» encaja con RutaTrámite:**
   - Conecta de forma natural con el clúster ya existente en `/trabajo/como-pedir-la-jubilacion`, `/trabajo/revalorizacion-pensiones-2026`, `/trabajo/jubilacion-anticipada-2026` y `/trabajo/pension-no-contributiva-2026`.
   - Evita competir frontalmente con medios generalistas mediante una **herramienta interactiva por código postal + edad/situación + tramo de renta**, separación rigurosa de fuentes oficiales verificadas frente a elementos `por_verificar`, alertas reales de caducidad (especialmente las prórrogas vigentes hasta el `2026-12-31`) y diseño adaptado al público sénior y sus familiares.
3. **Fundamento demográfico y digital oficial (INE TIC-H 2026):**
   - El **97,6 %** de las personas de 55 a 64 años y el **89,7 %** de las de 65 a 74 años usan internet, pero solo el **61,0 %** (55–64) y el **43,3 %** (65–74) alcanzan habilidades digitales básicas o superiores.
   - Consecuencia directa en producto: interfaz paso a paso sin jerga, botones de radio visibles (nunca desplegables ocultos), tipografía escalable por el sistema operativo (`<meta name="text-scale" content="scale" />`), versión imprimible en A4 y resumen compartible por WhatsApp sin incluir código postal ni renta personal.

---

## 1. Auditoría de demanda oficial y matemática de ingresos (`200 €/mes`)

### 1.1 Escala oficial de los 5 programas tractores (sin inventar tráfico)

| Programa tractor | Alcance / cifra oficial verificada | Fuente primaria |
|---|---|---|
| **Viajes del IMSERSO** (`BOE-A-2026-12865`) | **879.213 plazas** en total; **7.447 plazas** con tarifa plana de **50 €** para rentas equivalentes a pensión no contributiva | `imserso.es` / BOE |
| **Cine Sénior (Ministerio de Cultura / ICAA / FECE)** | Entradas a **2 €** los martes para mayores de 65 años en **más de 400 cines**; superó los **1,6 millones de espectadores** en edición previa | `cultura.gob.es` |
| **Tarjeta Dorada Renfe** | **6 €** (1 año), **12 €** (2 años), **15 €** (3 años); **25 % a 40 %** de descuento según tren/fecha para +60, pensionistas de incapacidad permanente o discapacidad ≥ 33 % | `renfe.com` |
| **Bono Social Eléctrico (MITECO)** | **42,5 %** de descuento (consumidor vulnerable) y **57,5 %** (vulnerable severo), prorrogado en 2026 hasta el **31-12-2026** | `bonosocial.gob.es` / `miteco.gob.es` |
| **Abono Transporte +65 Madrid (CRTM) y madridmayor.es** | **0 €** en todas las zonas A–C2 durante 2026 (hasta **31-12-2026**, con **4 €** de emisión inicial de TTP); tarjeta `madridmayor.es` gratuita con **91+** centros municipales y descuentos de **70 %–75 %** en Abono Deporte y **10 %–20 %** en comercios | `crtm.es` / `madrid.es` |

### 1.2 Matemática explícita para el objetivo de `200 €/mes` en AdSense

> Fórmula: `Páginas vistas mensuales necesarias = (200 € / RPM efectivo) × 1.000`

| Escenario | RPM neto estimado | Páginas vistas / mes | Páginas vistas / día | Páginas / sesión | Sesiones / mes necesarias |
|---|---|---|---|---|---|
| **Conservador** | **4,00 €** | 50.000 | ~1.667 | 1,6 | ~31.250 (~1.042/día) |
| **Base (ahorro/trámites ES)** | **8,00 €** | 25.000 | ~833 | 1,8 | ~13.889 (~463/día) |
| **Alto (herramienta + guía larga)** | **12,00 €** | 16.667 | ~556 | 2,0 | ~8.334 (~278/día) |

*Nota de rigor:* Estas cifras son **objetivos aritméticos de planificación**, no resultados medidos de tráfico ni de RPM real tras la publicación. La captura estimada por intención se reparte entre el hub interactivo `/mayores/descuentos`, las 5 guías pilar transaccionales/informativas y `/mayores/descuentos/cambios` para búsquedas estacionales de prórroga y caducidad en diciembre.

---

## 2. Auditoría de competidores en las SERP españolas

| Competidor real analizado | Formato predominante | Fortalezas | Huecos detectados que cubre RutaTrámite |
|---|---|---|---|
| **65ymas.com** | Artículos periodísticos y listados largos | Alta autoridad editorial en audiencia sénior | Sin filtro por código postal ni tramo de renta; mezcla ventajas vigentes con noticias antiguas |
| **ocu.org** | Guías prácticas de consumo y comparativas | Credibilidad técnica e independencia | Parte del contenido bajo muro de socios; sin buscador estructurado con caducidad |
| **eldiario.es** | Noticias de actualidad y piezas de servicio | Tráfico rápido en cambios normativos (IMSERSO, Bono Social) | Cobertura fragmentada por fecha de noticia; difícil saber qué sigue vigente hoy |
| **vidacaixa.es** | Blog financiero y ahorro sénior | Buen tono divulgativo sobre pensiones y ocio | Sin detalle municipal por CP ni checklist imprimible por perfiles |
| **bankinter.com** | Artículos de educación financiera | Fuerte autoridad de dominio | Enfoque bancario genérico; no distingue acceso directo con DNI frente a solicitud previa |
| **carrefour.es** | Landing comercial (`Tarjeta +65`) | Información oficial de su propio descuento (equivalente al IVA en frescos en ChequeAhorro) | Solo cubre su programa comercial; obliga a saltar entre decenas de webs para comparar |
| **renfe.com** | Ficha oficial de Tarjeta Dorada | Datos contractuales y precios exactos | Dispersión respecto a abonos autonómicos y culturales locales |
| **aesfas.org / hablandoenplata.es** | Clubes sénior y portales de actualidad | Recopilaciones amplias de clubes y ocio | Falta trazabilidad de `verifiedAt` campo a campo y separación de fuentes primarias frente a ítems pendientes |

---

## 3. Mega-Goal verificable: Nivel Web (`WG`) y Nivel Página (`PG`)

### 3.1 Nivel Web (`WG-1` a `WG-7`)

- **WG-1 (Arquitectura e indexabilidad técnica):** 7 rutas estáticas nuevas registradas en `src/lib/seo/sitemapEntries.ts`, `src/lib/seo/consolidacion-20261110.json` y `scripts/build_sitemaps.py`, elevando `public/sitemap.xml` de **184** a **191 URLs** exactas (en el sitemap hijo `ayudas` vía `sitemapSections.ts`) y todas compiladas como HTML estático en `.next/server/app`.
- **WG-2 (Gobernanza LLMs / SEO):** `public/llms.txt` regenerado desde `renderLlmsTxt()` (`npm test` valida igualdad exacta byte a byte, `< 200` líneas y ausencia de términos prohibidos como métricas de tráfico o citas).
- **WG-3 (Calidad e integridad del dataset):** Dataset `data/ventajas/ventajas.json` y índice postal `data/ventajas/cp-madrid.json` validados por esquema JSON estricto con `ajv` + `ajv-formats` (`src/lib/mayores/schema.ts`), con **≥ 36 ventajas `verificada`** (`verifiedAt: "2026-11-15"`, `sourceUrl` oficial `https://`, `amountOrDiscount`, `accessMethod`) y un backlog explícito e independiente de ventajas `por_verificar` que nunca se mezclan en el buscador principal ni generan falsos reclamos.
- **WG-4 (Enlazado interno bidireccional sin huérfanas):** Enlaces desde `/` (`MORE_TOPICS` y `POPULARES`), `SiteFooter`, `/ayudas` y enlace bidireccional con `/trabajo/como-pedir-la-jubilacion`, `/trabajo/revalorizacion-pensiones-2026`, `/trabajo/jubilacion-anticipada-2026` y `/trabajo/pension-no-contributiva-2026`.
- **WG-5 (Originalidad editorial medida):** Similitud Jaccard de 3-gramas por pares `< 0.50` entre todas las 7 páginas nuevas entre sí y frente a las guías existentes de jubilación/pensiones.
- **WG-6 (Estándar Chrome `modern-web-guidance` completo):** Cumplimiento verificable en DOM estático y pruebas unitarias:
  - `<meta name="text-scale" content="scale" />` en `src/app/layout.tsx` y cero `height` / `max-height` fijos en contenedores de texto.
  - Buscador en `<search>` con `<form noValidate>`, `<progress value={step} max={3}>` sin texto fallback dentro ni foco en `<progress>`, ni reglas CSS combinadas de WebKit/Mozilla.
  - Campo de código postal con `type="text" inputMode="numeric" pattern="\d{5}" autoComplete="postal-code"` (nunca `type="number"`).
  - Opciones mutuamente excluyentes (≤ 5 opciones) como `<input type="radio">` visibles dentro de `<fieldset><legend>` estilados con `accent-color`.
  - Pasos inactivos del asistente ocultos con el atributo nativo `hidden` (fuera del orden Tab y árbol de accesibilidad) y transferencia de foco al encabezado `<h2>` del nuevo paso en transiciones.
  - Acordeones nativos `<details><summary>` sin encabezados (`h1–h6`) dentro de `<summary>`.
  - Botón de copiar enlace/resumen nunca `disabled` durante la confirmación, con `<span role="status">` fuera del `<button>` y alternancia `\u00A0` para re-anuncio en VoiceOver.
  - Tabla comparativa envuelta en `<div role="region" aria-labelledby="..." tabIndex={0}>` con `container-type: inline-size` y diseño apilado en ancho estrecho; badges de método de acceso con icono + texto + borde y soporte `@media (forced-colors: active)`.
- **WG-7 (Cero regresiones de compilación y auditoría):** Cero errores en `npx tsc --noEmit`, `npm test`, `npm run build`, `python scripts/audit_build.py`, `python scripts/audit_discoverability.py` y `python scripts/audit_accessibility_build.py`.

### 3.2 Nivel Página (`PG-1` a `PG-8`)

| ID | Ruta | Rol en el clúster | Criterio de verificación técnica y editorial |
|---|---|---|---|
| **PG-1** | `/mayores/descuentos` | Hub interactivo y tabla maestra | Asistente 3 pasos (CP + edad/situación + tramo de renta), categorización en 3 bloques (`direct_dni`, `prior_application`, `check_income`), alerta de caducidad a 60 días (`2026-12-31`), botón imprimir A4, copia accesible y enlace WhatsApp sin PII, tabla comparativa responsiva, enlaces a las 5 guías y `/cambios`, JSON-LD (`WebPage` + `FAQPage` + `BreadcrumbList`). |
| **PG-2** | `/mayores/descuentos/cambios` | Transparencia, cambios y caducidades | Radar de medidas que vencen en ≤ 60 días (`2026-12-31`), registro cronológico verificado y cola transparente de elementos `por_verificar`. |
| **PG-3** | `/mayores/descuentos/tarjeta-dorada-renfe` | Guía pilar movilidad nacional | Precios `6/12/15 €`, requisitos `60+` / incapacidad / discapacidad `≥ 33 %`, porcentajes `25 %–40 %`, canales de renovación, FAQ nativo y enlaces bidireccionales. |
| **PG-4** | `/mayores/descuentos/bono-social-electrico-pensionistas` | Guía pilar energía y hogar | Descuentos `42,5 %` / `57,5 %`, vigencia `2026-12-31`, documentación frente a comercializadoras de referencia (COR), compatibilidad con pensión mínima y enlace a Bono Térmico. |
| **PG-5** | `/mayores/descuentos/abono-mas-65-madrid` | Guía pilar transporte local y tarjeta municipal | Diferencia clara entre Abono `+65` CRTM (`0 €` zonas A–C2, `4 €` tarjeta) y Tarjeta `madridmayor.es` (91+ centros, `70 %–75 %` Abono Deporte, comercios `10 %–20 %`), más referencia a municipios como Getafe. |
| **PG-6** | `/mayores/descuentos/viajes-imserso-precios-requisitos` | Guía pilar turismo y termalismo | Datos `BOE-A-2026-12865` (`879.213` plazas, `7.447` plazas a `50 €`), requisitos de acreditación, acompañantes y calendario de comercialización. |
| **PG-7** | `/mayores/descuentos/cine-senior-cultura-mayores` | Guía pilar ocio, cultura y comercio | Cine Sénior `2 €` los martes (`400+` cines), museos estatales gratuitos para `65+` y jubilados/pensionistas, Paradores Días Dorados (`55+`, `10 %`) y Carrefour Tarjeta `+65`. |
| **PG-8** | `/trabajo/como-pedir-la-jubilacion` y `/trabajo/revalorizacion-pensiones-2026` | Puente semántico con el clúster de pensiones | Enlace bidireccional verificado hacia `/mayores/descuentos` y las guías específicas desde `related`. |

---

## 4. Cronograma de verificación local ejecutado / a ejecutar

1. Actualización del documento maestro en `docs/` y Escritorio.
2. Creación del dataset estructurado (`data/ventajas/ventajas.json`, `data/ventajas/cp-madrid.json`) y validador `ajv` (`src/lib/mayores/schema.ts`, `src/lib/mayores/ventajas.ts`).
3. Redacción de las 5 guías pilar (`src/lib/mayores/guias.ts`) y enlazado bidireccional con `/trabajo/*`.
4. Implementación de estilos (`src/app/layout.tsx`, `src/app/globals.css`), componente interactivo (`src/components/mayores/DescuentosFinder.tsx`) y rutas (`src/app/mayores/descuentos/*`).
5. Integración completa en catálogo, sitemaps, `consolidacion-20261110.json`, Home, Footer, `/ayudas` y `public/llms.txt`.
6. Suite `tests/ventajas-mayores.test.ts` + ejecución limpia de todos los comprobadores (`build_sitemaps.py`, `tsc`, `vitest`, `next build`, `audit_build.py`, `audit_discoverability.py`, `audit_accessibility_build.py`).
