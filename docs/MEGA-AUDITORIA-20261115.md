# Mega-Auditoría SEO, GSC, VPS y Modern Web Guidance (2026-11-15)

**Sitio auditado:** `https://rutatramite.com` (`sc-domain:rutatramite.com` / `https://rutatramite.com/`)  
**Evidencia estructurada (sin credenciales):** [auditoria-gsc-vps-20261115.json](file:///c:/Users/Mariano/CI/rutatramite/docs/auditoria-gsc-vps-20261115.json) · [audit-production-after.json](file:///c:/Users/Mariano/CI/rutatramite/docs/audit-production-after.json) · [search-console-2026-11-15.json](file:///c:/Users/Mariano/CI/rutatramite/docs/search-console-2026-11-15.json)

---

## 1. Resumen ejecutivo: por qué pasamos de miles de impresiones y cientos de clics diarios a 0

1. **Causa detonante probada (2026-10-28):** Durante el pico del `2026-10-12` al `2026-10-27`, `sc-domain:rutatramite.com` acumuló **1.201 clics / 16.063 impresiones** (desglose por dispositivo; **1.203 clics / 16.146 impresiones** sumando filas por página, `104` URLs con impresiones en Google Search; `0` en Discover y Google News). Entre el `2026-10-26` (`235` clics / `2.524` impresiones, pos. media `6,96`) y el `2026-10-27` (`219` clics / `2.378` impresiones, pos. media `6,57`) el dominio estaba en máximos, y el **`2026-10-28` cayó a `0` clics / `22` impresiones** (`-100 %` clics, `-99,1 %` impresiones).
2. **Correlación exacta en los snapshots del VPS (`/var/lib/rutatramite-vault/snapshots/`):** Entre el snapshot `2026-10-28` (`urls: 453`, `in_llms_txt: 453`, `faq_schema: 248`) y los snapshots `2026-10-29`, `2026-10-30` y `2026-10-31`, el árbol activo cayó bruscamente a **`urls: 284`, `in_llms_txt: 49`, `faq_schema: 37`**: desaparecieron del sitemap/build **`207` URLs** (incluidas `164` de `/elecciones/*` y `20` de `/trabajo/*`) durante ~72 horas antes de restaurarse el `2026-11-01` (`urls: 480`).
3. **Colapso simultáneo del rastreo de Googlebot en logs Caddy (`per_day`):** Googlebot pasó de **`2.842` peticiones el `2026-10-27`** a **`46` el `2026-10-28`** (`-98,4 %`), `46` el `2026-10-29`, `27` el `2026-10-30` y `158` el `2026-10-31`. Tras la restauración del `2026-11-01`–`2026-11-02` (`508` y `481` hits) y un nuevo pico de re-rastreo menor, cayó a **`21–37` hits/día** entre el `2026-11-03` y el `2026-11-14` (salvo `118` el `2026-11-08`), mientras `OAI-SearchBot` (`137–341`/día) y `Bingbot` (`43–118`/día) siguieron rastreando con normalidad.
4. **Desindexación masiva verificada vía URL Inspection API (`28` URLs inspeccionadas):** **`26` de `28` URLs** devolvieron veredicto `NEUTRAL` con estado **`"Rastreada: actualmente sin indexar"`** (`indexingState: INDEXING_ALLOWED`, `pageFetchState: SUCCESSFUL`). Solo permanecen `PASS` (`"Enviada e indexada"`) la portada **`/`** (último rastreo `2026-11-14T15:05:07Z`) y **`/pasaporte`** (último rastreo `2026-09-12T07:56:21Z`). Tras el `2026-10-28`, casi todo el tráfico residual son búsquedas de marca (`"rutatramite"`: `15` clics / `19` impresiones en `/`).
5. **Agravante estructural detectado en el sitemap del `2026-11-10`:** El recorte a `110` URLs (`consolidacion-20261110.json`) había expulsado del sitemap principal a:
   - **`/pasaporte`** (precisamente 1 de las únicas 2 URLs que seguían indexadas en Google),
   - los hubs raíz **`/alquiler`**, **`/trabajo`**, **`/extranjeria`**,
   - las páginas de confianza E-E-A-T **`/quienes-somos`**, **`/metodologia`**, **`/fuentes`**,
   - **`11` URLs de `data/sitemap-fuertes.txt`** y **`56` URLs con impresiones/clics reales en GSC del pico de octubre**, dejándolas en `keep_out` (`internal_targets_not_in_sitemap: 952`).
   En GSC constaba `sitemap.xml` con `110` enviadas / **`0` indexadas** y `sitemap-fuertes.xml` con `38` enviadas / **`0` indexadas**.

---

## 2. Pruebas contundentes (GSC + VPS)

### 2.1 Evolución diaria en Google Search Console (`web`)

| Fecha | Clics | Impresiones | CTR | Posición media | Hits `Googlebot` (VPS `per_day`) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2026-10-20 | 64 | 1.002 | 6,39 % | 8,11 | 1.825 |
| 2026-10-21 | 106 | 1.667 | 6,36 % | 8,46 | 818 |
| 2026-10-22 | 129 | 1.940 | 6,65 % | 7,89 | 3.095 |
| 2026-10-23 | 121 | 1.629 | 7,43 % | 8,42 | 4.133 |
| 2026-10-24 | 122 | 1.614 | 7,56 % | 7,71 | 4.635 |
| 2026-10-25 | 146 | 1.825 | 8,00 % | 7,62 | 2.201 |
| 2026-10-26 | 235 | 2.524 | 9,31 % | 6,96 | 1.742 |
| 2026-10-27 | 219 | 2.378 | 9,21 % | 6,57 | **2.842** |
| **2026-10-28** | **0** | **22** | **0,00 %** | 10,14 | **46** |
| 2026-10-29 | 0 | 10 | 0,00 % | 5,70 | 46 |
| 2026-10-30 | 0 | 0 | 0,00 % | — | 27 |
| 2026-10-31 | 0 | 0 | 0,00 % | — | 158 |
| 2026-11-01 | 0 | 0 | 0,00 % | — | 508 |
| 2026-11-02 | 0 | 1 | 0,00 % | 2,00 | 481 |
| 2026-11-03..11-09 | 0 | 0–1/día | 0,00 % | — | 21–37 (118 el 11-08) |
| 2026-11-10 | 1 | 1 | 100 % | 1,00 | 27 |
| 2026-11-12..11-14 | 53 | 77 | ~68,8 % | ~1,3 | 22–35 |

> **Observación metodológica:** Las métricas `Googlebot` del VPS proceden de `bots.json` (`per_day`) por User-Agent en logs de Caddy (`"nota": "Bots identificados solo por User-Agent (sin verificación rDNS/IP)"`).

### 2.2 Principales URLs afectadas del pico (`2026-10-12`–`2026-10-27`) e inspección GSC

| URL | Clics pico | Impr. pico | Pos. pico | Estado GSC (`coverageState`) | Último rastreo |
| --- | ---: | ---: | ---: | --- | --- |
| `/elecciones/tarjeta-censal-cuando-llega` | 300 | 1.220 | 3,62 | Rastreada: actualmente sin indexar | `2026-11-10T19:04:03Z` |
| `/elecciones/que-pasa-si-no-voto` | 218 | 2.229 | 4,80 | Rastreada: actualmente sin indexar | `2026-11-10T18:58:01Z` |
| `/elecciones/programas-electorales-29n` | 127 | 1.052 | 5,56 | Rastreada: actualmente sin indexar | `2026-11-10T18:58:01Z` |
| `/elecciones/cuando-habra-gobierno-29n` | 62 | 257 | 3,76 | Rastreada: actualmente sin indexar | `2026-11-14T19:52:30Z` |
| `/elecciones/quiere-vox-quitar-las-pensiones` | 53 | 1.153 | 6,72 | Rastreada: actualmente sin indexar | `2026-11-03T10:07:22Z` |
| `/elecciones/mesa-electoral-vivo-fuera` | 43 | 113 | 4,18 | Rastreada: actualmente sin indexar | `2026-10-25T04:21:50Z` |
| `/elecciones/voluntario-mesa-electoral` | 31 | 211 | 4,90 | Rastreada: actualmente sin indexar | `2026-10-25T07:20:37Z` |
| `/elecciones/mapa-voto-util-29n` | 27 | 190 | 6,31 | Rastreada: actualmente sin indexar | `2026-10-25T20:58:41Z` |
| `/elecciones/papeleta-rota-voto-nulo` | 27 | 90 | 5,13 | Rastreada: actualmente sin indexar | `2026-10-19T21:18:54Z` |
| `/elecciones/quiere-el-pp-quitar-las-pensiones` | 26 | 437 | 5,91 | Rastreada: actualmente sin indexar | `2026-10-25T15:58:19Z` |
| `/elecciones`, `/empadronarse`, `/dni`, `/becas`, `/extranjeria`, `/alquiler` | — | — | — | Rastreada: actualmente sin indexar | `2026-10-20`–`2026-11-10` |
| `/` y `/pasaporte` | — | — | — | **Enviada e indexada** (`PASS`) | `2026-11-14` y `2026-09-12` |

### 2.3 Hipótesis explicativa basada en los datos observados

- **Disparador técnico inmediato:** El despliegue regresivo activo entre el `2026-10-28` y el `2026-10-31` (`453 -> 284` URLs, `207` URLs eliminadas de golpe durante 72 h) rompió las URLs de elecciones que concentraban ~90 % de los clics y el rastreo.
- **Motivo de no-reincorporación posterior (`"Rastreada: actualmente sin indexar"`):** Aunque Googlebot vuelve a rastrear las páginas en `2026-11-10` y `2026-11-14` (`SUCCESSFUL`), el dominio sufre una re-evaluación negativa de calidad/consolidación de sitio (histórico con ~481 URLs y cientos de promesas autonómicas casi idénticas, cambios frecuentes de títulos/fechas y recorte posterior del sitemap el `2026-11-10` que expulsó incluso `/pasaporte`, hubs raíz, páginas E-E-A-T y 56 URLs del pico de octubre).

---

## 3. Auditoría de cumplimiento con `GoogleChrome/modern-web-guidance`

Se contrastó el código en `src/` y [next.config.ts](file:///c:/Users/Mariano/CI/rutatramite/next.config.ts) mediante `npx --offline modern-web-guidance@latest legacy-scan src --json` y revisión directa frente a las guías de `modern-web-guidance`:

| Área / Guía (`modern-web-guidance`) | Hallazgo previo | Remediación aplicada y archivo |
| --- | --- | --- |
| `html` (semántica búsqueda y progreso) | Buscador sin `<search>`, enlace saltar con `tabIndex={0}` redundante, progreso del asistente implementado como `<div>`. | `<search>` nativo y atributos de teclado móvil en [DirectorySearch.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/ui/DirectorySearch.tsx); `<progress>` nativo en [Wizard.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/empadronamiento/Wizard.tsx); eliminado `tabIndex={0}` redundante en [layout.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/layout.tsx). |
| `performance` (`optimize-script-priority`) | Script de Google AdSense cargado síncronamente en `<head>` compitiendo por ancho de banda con CSS/LCP. | Movido a `<Script id="adsense-auto" strategy="lazyOnload" />` en [layout.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/layout.tsx), manteniendo `<meta name="google-adsense-account">` en `<head>`. |
| `security` (COOP / cross-domain / CSP `base-uri`) | Faltaban `Cross-Origin-Opener-Policy` y `X-Permitted-Cross-Domain-Policies`; `base-uri 'self'` en CSP Report-Only. | Añadidos `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `X-Permitted-Cross-Domain-Policies: none` y `base-uri 'none'` en [next.config.ts](file:///c:/Users/Mariano/CI/rutatramite/next.config.ts). Se mantiene `Content-Security-Policy-Report-Only` por contrato de `tests/security-headers.test.ts`. |
| `responsive-table` y `accessibility` | Contenedores horizontales `.rt-table-wrap` y tablas de promesas sin región enfocable por teclado; ocultación de `thead` en móvil con `clip: rect(0 0 0 0)` (anuncio duplicado en lectores de pantalla). | Añadidos `role="region"`, `aria-label` y `tabIndex={0}` en [GuideView.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/tramites/GuideView.tsx) y [PromesasPorComunidad.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/tramites/PromesasPorComunidad.tsx); cambiado `thead` móvil a `display: none` y añadido `container-type: inline-size` en [globals.css](file:///c:/Users/Mariano/CI/rutatramite/src/app/globals.css). |
| `breadcrumbs` y `accessible-generated-content` | Separador visual `·` en el DOM dentro de cada `<li>` en [Breadcrumbs.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/empadronamiento/Breadcrumbs.tsx). | Eliminado del DOM y movido a `.breadcrumb-trail li + li::before { content: "·\00a0" / ""; }` en [globals.css](file:///c:/Users/Mariano/CI/rutatramite/src/app/globals.css). |
| `color` / `forced-colors` | Faltaba soporte explícito `@media (forced-colors: active)` para bordes, progreso nativo y botones de alto contraste. | Añadidas reglas `@media (forced-colors: active)` y `:focus-visible` en [globals.css](file:///c:/Users/Mariano/CI/rutatramite/src/app/globals.css). |
| `copy-button` y gráficos SVG | Botón de copia se deshabilitaba (`disabled`) perdiendo el foco del teclado; `<title>` SVG duplicaba descripción con `<figcaption>`. | Evitado `disabled` (guarda en manejador + reseteo temporal de `"copied"`) en [ModelBlock.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/tramites/ModelBlock.tsx); `aria-labelledby` hacia `<figcaption>` en [GuideChartSvg.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/tramites/GuideChartSvg.tsx). |
| `forms` | Buscador municipal sin desactivar autocorrección/autocapitalización ni `enterKeyHint`. | Añadidos `autoCorrect="off"`, `autoCapitalize="none"`, `spellCheck={false}` y `enterKeyHint="search"` en [MunicipioTypeahead.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/empadronamiento/MunicipioTypeahead.tsx). |

Resultado post-cambios de `npx.cmd --offline modern-web-guidance@latest legacy-scan src --json`: **`totalFindings: 0`** (`35` reglas evaluadas across `33` guías).

---

## 4. Cambios SEO/Sitemaps, build aislado, despliegue y comprobaciones realizadas

1. **Consolidación SEO y sitemaps:**
   - Promovidas **74 URLs** desde `keep_out` hacia `sitemap_keep` en [consolidacion-20261110.json](file:///c:/Users/Mariano/CI/rutatramite/src/lib/seo/consolidacion-20261110.json) (todas las `11` URLs faltantes de [sitemap-fuertes.txt](file:///c:/Users/Mariano/CI/rutatramite/data/sitemap-fuertes.txt), las `56` URLs con impresiones/clics en el pico GSC de octubre que estaban en `keep_out`, todos los hubs raíz `/alquiler`, `/trabajo`, `/extranjeria`, `/pasaporte/*` y E-E-A-T `/quienes-somos`, `/metodologia`, `/fuentes`).
   - Resultado: [sitemap.xml](file:///c:/Users/Mariano/CI/rutatramite/public/sitemap.xml) regenerado con **`184` URLs** (`keep_out = 268`, manteniendo `index, follow` por contrato existente) y [sitemap-fuertes.xml](file:///c:/Users/Mariano/CI/rutatramite/public/sitemap-fuertes.xml) con **`49` URLs** (`0` omitidas).
   - Añadida salvaguarda `required_hubs` en [predeploy_check.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/predeploy_check.py) para abortar si algún hub principal o página de confianza queda fuera del sitemap.
2. **Build aislado en Linux y despliegue en VPS (`visionsetil-ovh`):**
   - Primer intento (`slot2-build-20261115T095644Z.service`) abortó por `JavaScript heap out of memory` en el subproceso de comprobación de tipos con el límite de `512` MB. Se ajustó `NODE_OPTIONS=--max-old-space-size=1024` en [build_linux.sh](file:///c:/Users/Mariano/CI/rutatramite/scripts/build_linux.sh) (dentro del tope `MemoryMax=2000M` de `tenant-slot2.slice`).
   - Segundo build (`slot2-build-20261115T100348Z.service` en `/srv/tenants/slot2/builds/20261115T100348Z`):
     - `npm test` en Linux: **`104 passed | 1 skipped (105)`** archivos, **`413 passed | 3 skipped (416)`** tests.
     - `scripts/test_growth.py` (`6` tests OK) y `scripts/test_weekly_review.py` (`2` tests OK).
     - `next build`: **`1311/1311`** páginas estáticas generadas (`build_id: XIb-wB7joICOj7-c_qRWp`).
     - Auditorías de build: `audit_build.py` (`1270` HTML, `452` indexables, `184` sitemap, `issue_counts: {}`), `audit_fragment_references.py` (`18.843` enlaces de fragmento, `1.607` refs, `issues: []`), `audit_accessibility_build.py` (`1270` páginas, `issue_counts: {}`), `audit_discoverability.py` (`184` páginas, `3.802 pass / 246 skipped`, profundidad máx. `3`).
     - **Nota sobre `/tmp/rutatramite-check.sh`:** el script legado del `2026-10-23` en `/tmp` falló en aserciones obsoletas (`/pasaporte` antiguo con `REF_1086` y `len(urls) > 200` anterior a la consolidación de noviembre). La activación y verificación se realizó con [activate_release.sh](file:///c:/Users/Mariano/CI/rutatramite/scripts/activate_release.sh), confirmando `LOST=0` (`110 -> 184`), `SERVED_SITEMAP=184`, `slot2-app.service active` y **`ACTIVE=/srv/tenants/slot2/releases/20261115T101241Z`** (previo: `20261115T072345Z`).
3. **Verificación en producción (`https://rutatramite.com`):**
   - [audit_site.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/audit_site.py) ([audit-production-after.json](file:///c:/Users/Mariano/CI/rutatramite/docs/audit-production-after.json)): **`184` URLs** del sitemap auditadas, `0` URLs duplicadas, `0` títulos o descripciones duplicadas, `0` incidencias en páginas. El único 404 reportado es `/cdn-cgi/l/email-protection` (ofuscación automática de emails en el proxy de Cloudflare al leer con `urllib`).
   - Comprobación directa HTTP en vivo: `/` (`200`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `X-Permitted-Cross-Domain-Policies: none`, `X-Content-Type-Options: nosniff`, `base-uri 'none'` en CSP Report-Only, `<search>` presente, AdSense fuera de `<head>`), `/empadronarse` (`200`, `<progress>` nativo), `/pasaporte`, `/alquiler`, `/trabajo`, `/extranjeria`, `/quienes-somos`, `/metodologia`, `/fuentes`, `/elecciones` y las guías principales de elecciones (`200`, `noindex=False`), `/sitemap.xml` (`184` URLs), `/sitemap-fuertes.xml` (`49` URLs).
4. **Envío a buscadores (distinguiendo recepción vs. indexación medida):**
   - **IndexNow ([submit_search.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/submit_search.py)):** envío de las **`184` URLs** completado con **HTTP `200`** en los 5 endpoints (`api.indexnow.org`, `www.bing.com`, `yandex.com`, `search.seznam.cz`, `searchadvisor.naver.com`).
   - **Google Search Console API ([gsc_authorize.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/gsc_authorize.py) `--write` + [submit_search.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/submit_search.py)):** tras conceder permiso `https://www.googleapis.com/auth/webmasters`, ambos sitemaps quedaron enviados (`204 No Content`) en `https://rutatramite.com/` y `sc-domain:rutatramite.com`, y retirados los antiguos `sitemap-core.xml`, `sitemap-provincias.xml` y `sitemap-municipios.xml` (`204`). Verificación posterior vía `GET /sitemaps` en `sc-domain:rutatramite.com`:
     - `sitemap.xml`: enviado `2026-11-15T10:29:58.802Z`, descargado por Google `2026-11-15T10:30:01.348Z`, `submitted: "184"`, `warnings: "0"`, `errors: "0"`.
     - `sitemap-fuertes.xml`: enviado `2026-11-15T10:29:59.045Z`, descargado por Google `2026-11-15T10:29:59.611Z`, `submitted: "49"`, `warnings: "0"`, `errors: "0"`.
   - **Google Search Console Web UI (`browser` subagent):** bloqueado en **`NEED_USER_LOGIN`** porque el navegador integrado del agente no comparte la sesión de Chrome del sistema y `accounts.google.com` requiere inicio de sesión manual del usuario dentro del panel de navegador de Antigravity.

---

## 5. Pendiente exclusivo de interfaz web (Google Search Console UI)

La publicación en producción, IndexNow y el envío + descarga de ambos sitemaps en la API de Google Search Console **ya están completados**. La API de Google no expone endpoint público para *Solicitar indexación* ni lectura de *Acciones manuales* / *Retiradas*, por lo que solo queda:

1. **Iniciar sesión con tu cuenta de Google en el panel del navegador de Antigravity** (actualmente en `https://search.google.com/search-console/about`, botón *Empezar ahora*) y avisar para reanudar en la misma pestaña, o ejecutarlo directamente en tu Chrome:
   - Revisar **Seguridad y acciones manuales -> Acciones manuales / Problemas de seguridad** y **Indexación -> Retiradas**.
   - Inspeccionar y pulsar **Solicitar indexación** (hasta agotar cuota diaria) sobre: `/`, `/elecciones`, `/elecciones/tarjeta-censal-cuando-llega`, `/elecciones/que-pasa-si-no-voto`, `/elecciones/programas-electorales-29n`, `/elecciones/cuando-habra-gobierno-29n`, `/pasaporte`, `/dni`, `/empadronarse`, `/alquiler`, `/trabajo`, `/quienes-somos`.
2. **Expectativa realista post-corrección:** La descarga sin errores de los sitemaps y la solicitud de indexación acreditan **recepción técnica**, no indexación ni recuperación automática de rankings (`"Rastreada: actualmente sin indexar"`). Conviene consolidar o diferenciar las promesas autonómicas casi duplicadas y evitar rotaciones frecuentes de títulos/fechas mientras Google re-evalúa el dominio.
