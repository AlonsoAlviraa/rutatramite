# Análisis de Indexación, Clics, Impresiones y Rendimiento — 19 de noviembre de 2026

**Propiedad analizada:** `sc-domain:rutatramite.com` / `https://rutatramite.com/`  
**Fecha de corte:** `2026-11-19` (`19:00 UTC` / `20:00 CET`), 4 días después de la remediación SEO/sitemap del `2026-11-15` y 2 días después del despliegue del `2026-11-17`.  
**Evidencia estructurada (sin credenciales):** [auditoria-gsc-vps-20261119.json](file:///c:/Users/Mariano/CI/rutatramite/docs/auditoria-gsc-vps-20261119.json) · [growth-latest.json](file:///c:/Users/Mariano/CI/rutatramite/docs/growth-latest.json) · [search-console-2026-11-19.json](file:///c:/Users/Mariano/CI/rutatramite/docs/search-console-2026-11-19.json) · [Referencia anterior (2026-11-15)](file:///c:/Users/Mariano/CI/rutatramite/docs/MEGA-AUDITORIA-20261115.md)

---

## 1. Veredicto directo

| Pregunta | Respuesta basada en datos | Evidencia principal |
| --- | --- | --- |
| **¿Hemos arreglado los problemas técnicos de indexación en nuestra web y sitemaps?** | **SÍ (implementado, publicado y recibido por Google).** | `sitemap.xml` (`191` URLs) y `sitemap-fuertes.xml` (`49` URLs) enviados y descargados el `2026-11-17T17:41:31Z` con `0` errores y `0` avisos. Todas las rutas verificadas responden HTTP `200`, `index, follow`, canónica propia y compresión `zstd`. |
| **¿Se ha recuperado ya la indexación en el índice de Google?** | **NO todavía.** | De **49 URLs** inspeccionadas vía URL Inspection API, solo **3 (`6,1 %`) están `"Enviada e indexada"` (`PASS`)** (`/`, `/pasaporte`, `/empadronarse/comunidad-de-madrid`). **40 (`81,6 %`) siguen en `"Rastreada: actualmente sin indexar"`** y **6 (`12,2 %`) en `"Google no reconoce esta URL"`**. |
| **¿Ha vuelto Googlebot a rastrear tras los arreglos?** | **SÍ.** | **21 de las 49 URLs** (incluida `/` y **20 páginas actualmente sin indexar**, entre ellas 5 nuevas de `/mayores/descuentos*`) muestran `lastCrawlTime` entre el **`2026-11-15` y el `2026-11-18`** con `pageFetchState: SUCCESSFUL` e `INDEXING_ALLOWED`. |
| **¿Estamos recuperando clics e impresiones?** | **NO todavía.** | En `2026-11-15`–`2026-11-19` (`dataState: "all"`), el dominio suma **15 clics y 33 impresiones totales** (`3–6` clics/día en días finales del `15` al `17`, `1` clic provisional el `18` y `1` el `19`). El **100 % de los clics** entra por `/` con búsquedas de marca (`rutatramite.com`, `rutatramite`). El objetivo de `1.000` impresiones y `50` clics diarios permanece en **`0/7` días** (`goal_evidenced: false`). |
| **¿Cómo está el rendimiento técnico y la telemetría del VPS?** | **HTTP en vivo estable (`127,5–517,9 ms`, `zstd`); logs VPS `SIN DATO` post-15-nov.** | Todas las comprobaciones HTTP en vivo devuelven `200 OK` con compresión `zstd` y caché configurada. La lectura directa del VPS por SSH vía `ops/ci/ssh_transport.py` está bloqueada (`BadAuthenticationType: allowed types: ['publickey']`). |

---

## 2. Separación estricta de fases (implementación vs. resultados medidos)

1. **Implementación y compilación local:** [audit-build.json](file:///c:/Users/Mariano/CI/rutatramite/docs/audit-build.json) registra el build `Zqv_Lu00VTnIBT9kYSos8` con `1.277` HTML generados, `459` páginas indexables (`191` en `sitemap_keep` y `268` en `keep_out` según [consolidacion-20261110.json](file:///c:/Users/Mariano/CI/rutatramite/src/lib/seo/consolidacion-20261110.json)), `0` incidencias en `audit_build.py` y `191` URLs en `public/sitemap.xml` (incorporando las 7 rutas del clúster `/mayores/descuentos*`).
2. **Publicación en producción:** Existen recibos de despliegue en `docs/` para las releases del `2026-11-15` (`185148Z`, `191916Z`, `211009Z`, `221242Z`), `2026-11-16` (`203606Z`) y `2026-11-17T17:40:13Z` ([deployed-iyTQGPn27VBoEtBrEk5Lp.json](file:///c:/Users/Mariano/CI/rutatramite/docs/deployed-iyTQGPn27VBoEtBrEk5Lp.json)). La verificación HTTP en vivo del `2026-11-19` confirma que producción sirve el `sitemap.xml` actualizado de `191` URLs y `/mayores/descuentos` en `200 OK`.
3. **Recepción por buscadores (`GSC Sitemaps API`):** Tanto en `sc-domain:rutatramite.com` como en `https://rutatramite.com/`:
   - `https://rutatramite.com/sitemap.xml`: enviado `2026-11-17T17:41:29.733Z`, descargado **`2026-11-17T17:41:31.127Z`**, `submitted: "191"`, `warnings: "0"`, `errors: "0"`.
   - `https://rutatramite.com/sitemap-fuertes.xml`: enviado `2026-11-17T17:41:30.101Z`, descargado **`2026-11-17T17:41:31.548Z`**, `submitted: "49"`, `warnings: "0"`, `errors: "0"`.
   - **Limpieza ejecutada el `2026-11-19`:** El antiguo `https://rutatramite.com/sitemap-index.xml` (`lastSubmitted: 2026-11-01T23:45:36.291Z`) fue retirado de GSC mediante `DELETE` (`HTTP 204` en ambas propiedades) sin reenviar los sitemaps vigentes del `2026-11-17`, y añadido a `leftovers` en [submit_search.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/submit_search.py). La lectura posterior `GET /sitemaps` confirma que ya solo figuran `sitemap.xml` (`191`) y `sitemap-fuertes.xml` (`49`).
   - *(Nota: el campo `indexed: "0"` de la API de sitemaps no sustituye a la inspección ni al informe de Páginas.)*
4. **Rastreo efectivo por Googlebot:** Confirmado por `lastCrawlTime` en **21 de 49 URLs** entre el `2026-11-15` y el `2026-11-18`. El acceso directo a logs de Caddy en el VPS no pudo leerse en esta sesión por bloqueo de clave pública SSH.
5. **Indexación efectiva (`URL Inspection API`):** Estancada en **3 de 49** URLs inspeccionadas (`PASS`), sin ninguna re-indexación observada respecto al `2026-11-15` entre las 28 URLs comparables.
6. **Resultados medidos (`GSC Search Analytics`):** Sin recuperación de tráfico orgánico no-marca.

---

## 3. Evolución de clics e impresiones en Google Search Console (`sc-domain:rutatramite.com`)

### 3.1 Resumen por etapas

| Etapa | Ventana (fecha GSC / PT) | Días | Estado datos | Clics | Impresiones | CTR | Media clics/día |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| **Pico pre-caída** | `2026-10-12` a `2026-10-27` | 16 | `final` | **1.201** | **16.063** | 7,48 % | 75,1 |
| **Valle post-incidente** | `2026-10-28` a `2026-11-11` | 15 | `final` | **1** | **37** | 2,70 % | 0,1 |
| **Rebote de marca** | `2026-11-12` a `2026-11-14` | 3 | `final` | **54** | **78** | 69,23 % | 18,0 |
| **Post-corrección (final)** | `2026-11-15` a `2026-11-17` | 3 | `final` | **13** | **27** | 48,15 % | 4,3 |
| **Post-corrección (incl. prov.)** | `2026-11-15` a `2026-11-19` | 5 | `all` | **15** | **33** | 45,45 % | 3,0 |

> **Por tipo de búsqueda (`2026-11-01` a `2026-11-19`, `dataState: "all"`):** `web` suma `70` clics / `116` impresiones; `image` suma `0` clics / `1` impresión (`2026-11-12`); `video`, `news` y `discover` permanecen en **`0` clics / `0` impresiones**.

### 3.2 Serie diaria completa (`2026-10-20` a `2026-11-19`)

| Fecha | Clics | Impresiones | CTR | Posición media | Estado API |
| --- | ---: | ---: | ---: | ---: | --- |
| `2026-10-20` | 64 | 1.002 | 6,39 % | 8,11 | `final` |
| `2026-10-21` | 106 | 1.667 | 6,36 % | 8,46 | `final` |
| `2026-10-22` | 129 | 1.940 | 6,65 % | 7,89 | `final` |
| `2026-10-23` | 121 | 1.629 | 7,43 % | 8,42 | `final` |
| `2026-10-24` | 122 | 1.614 | 7,56 % | 7,71 | `final` |
| `2026-10-25` | 146 | 1.825 | 8,00 % | 7,62 | `final` |
| `2026-10-26` | 235 | 2.524 | 9,31 % | 6,96 | `final` |
| `2026-10-27` | 219 | 2.378 | 9,21 % | 6,57 | `final` |
| `2026-10-28` | 0 | 22 | 0,00 % | 10,14 | `final` |
| `2026-10-29` | 0 | 10 | 0,00 % | 5,70 | `final` |
| `2026-10-30`–`2026-11-01` | 0 | 0 | 0,00 % | — | `final` |
| `2026-11-02`–`2026-11-05` | 0 | 1/día (4 total) | 0,00 % | 1,00–4,00 | `final` |
| `2026-11-06`–`2026-11-09` | 0 | 0 | 0,00 % | — | `final` |
| `2026-11-10` | 1 | 1 | 100,00 % | 1,00 | `final` |
| `2026-11-11` | 0 | 0 | 0,00 % | — | `final` |
| `2026-11-12` | 31 | 47 | 65,96 % | 1,23 | `final` |
| `2026-11-13` | 13 | 16 | 81,25 % | 1,38 | `final` |
| `2026-11-14` | 10 | 15 | 66,67 % | 1,40 | `final` |
| `2026-11-15` | 6 | 11 | 54,55 % | 1,36 | `final` |
| `2026-11-16` | 4 | 10 | 40,00 % | 1,30 | `final` |
| `2026-11-17` | 3 | 6 | 50,00 % | 7,17 | `final` |
| `2026-11-18` | 1 | 4 | 25,00 % | 2,00 | `all` (prov.) |
| `2026-11-19` | 1 | 2 | 50,00 % | 2,00 | `all` (prov.) |

### 3.3 Qué páginas y consultas generan ese tráfico (`2026-11-15` a `2026-11-19`, `dataState: "all"`)

**Por página (`2026-11-15` a `2026-11-19`):**

| Página | Clics | Impresiones | CTR | Posición media | Estado en URL Inspection |
| --- | ---: | ---: | ---: | ---: | --- |
| `https://rutatramite.com/` | 15 | 33 | 45,45 % | 2,52 | `PASS` (Enviada e indexada) |
| `https://rutatramite.com/empadronarse/comunidad-de-madrid` | 0 | 14 | 0,00 % | 3,00 | `PASS` (Enviada e indexada) |
| `https://rutatramite.com/pasaporte` | 0 | 14 | 0,00 % | 2,07 | `PASS` (Enviada e indexada) |

**Por consulta (`2026-11-15` a `2026-11-19`, filas no anonimizadas por GSC):**

| Consulta | Clics | Impresiones | CTR | Posición media | Naturaleza |
| --- | ---: | ---: | ---: | ---: | --- |
| `rutatramite.com` | 8 | 13 | 61,54 % | 1,00 | Marca / dominio exacto |
| `rutatramite` | 4 | 8 | 50,00 % | 2,13 | Marca |
| `ruta tramite` | 0 | 1 | 0,00 % | 2,00 | Marca |
| `solicitud pasaporte` | 0 | 1 | 0,00 % | 36,00 | No-marca (17-nov, pág. 4) |

> **Observación e inferencia sobre `/pasaporte` y `/empadronarse/comunidad-de-madrid`:**
> - **Hecho medido:** Entre el `2026-11-12` y el `2026-11-18`, el desglose `fecha × página` muestra exactamente las mismas impresiones diarias para `/empadronarse/comunidad-de-madrid` y `/pasaporte` (`13-nov`: `6` y `6`; `14-nov`: `5` y `5`; `15-nov`: `5` y `5`; `16-nov`: `6` y `6`; `17-nov`: `1` y `1`; `18-nov`: `2` y `2`), mientras la agregación por propiedad (`byProperty`) del `15` al `19` suma exactamente `33` impresiones (las mismas `33` de `/`).
> - **Inferencia:** Las dos únicas URLs internas que permanecen indexadas aparecen principalmente como enlaces de sitio (*sitelinks*) debajo de `/` cuando se busca la marca, y **no** están generando tráfico orgánico no-marca relevante (solo `1` impresión aislada en posición `36` para `"solicitud pasaporte"` el `17-nov`).

---

## 4. Auditoría de indexación y re-rastreo (`URL Inspection API`, 49 URLs)

Se inspeccionaron **49 URLs** representativas de todo el dominio (portada, hubs principales, top 21 de elecciones del pico de octubre, guías troncales, recursos de datos, páginas E-E-A-T y las 7 rutas nuevas de `/mayores/descuentos*`). Tras reintentar las 4 peticiones con `TimeoutError` inicial, **las 49 URLs devolvieron respuesta válida (0 errores)**.

### 4.1 Resumen de cobertura en las 49 URLs

| Estado (`coverageState`) | Veredicto | URLs (`2026-11-19`) | Con rastreo posterior al `2026-11-15` |
| --- | --- | ---: | ---: |
| **Enviada e indexada** | `PASS` | **3** | 1 (`/`) |
| **Rastreada: actualmente sin indexar** | `NEUTRAL` | **40** | **20** |
| **Google no reconoce esta URL** | `NEUTRAL` | **6** | 0 |
| **Total** | — | **49** | **21** |

En las **28 URLs** comparables directamente con [auditoria-gsc-vps-20261115.json](file:///c:/Users/Mariano/CI/rutatramite/docs/auditoria-gsc-vps-20261115.json), **11 recibieron un nuevo rastreo** entre el `2026-11-15` y el `2026-11-18`, pero **0 de 26** URLs excluidas pasaron a `"Enviada e indexada"`.

### 4.2 Grupo A — URLs `"Enviada e indexada"` (`3` de `49`)

| Ruta | Último rastreo | Rich Results | Canónica Google = Usuario |
| --- | --- | --- | --- |
| `/` | `2026-11-18T13:17:32Z` | — | `https://rutatramite.com/` |
| `/pasaporte` | `2026-09-12T07:56:21Z` | `PASS` | `https://rutatramite.com/pasaporte` |
| `/empadronarse/comunidad-de-madrid` | `2026-09-12T07:52:20Z` | `PASS` | `https://rutatramite.com/empadronarse/comunidad-de-madrid` |

### 4.3 Grupo B — URLs re-rastreadas tras el `2026-11-15` que siguen en `"Rastreada: actualmente sin indexar"` (`20` URLs)

Todas presentan `pageFetchState: SUCCESSFUL`, `robotsTxtState: ALLOWED`, `indexingState: INDEXING_ALLOWED`, `crawledAs: MOBILE` y canónica coincidente, pero Google decidió no indexarlas tras el rastreo:

| Ruta | Rastreo anterior (`11-15`) | Nuevo `lastCrawlTime` | `referringUrls` reportado por GSC |
| --- | --- | --- | --- |
| `/elecciones/cuando-habra-gobierno-29n` | `2026-11-14` | **`2026-11-18T22:31:15Z`** | — |
| `/quienes-somos` | N/I | **`2026-11-18T19:03:39Z`** | `/trabajo/pension-viudedad-pareja-de-hecho-con-hijos` |
| `/trabajo` | N/I | **`2026-11-17T19:13:09Z`** | — |
| `/becas` | `2026-10-20` | **`2026-11-17T19:13:08Z`** | `/`, `/empadronarse/andalucia/almeria/vicar` |
| `/alquiler` | `2026-10-20` | **`2026-11-17T19:13:08Z`** | — |
| `/empadronarse` | `2026-10-20` | **`2026-11-17T19:11:08Z`** | — |
| `/trabajo/como-pedir-la-jubilacion` | N/I | **`2026-11-17T19:11:08Z`** | `/sitemaps/trabajo.xml` |
| `/dni` | `2026-10-27` | **`2026-11-17T19:07:07Z`** | `/empadronarse/.../denia`, `http://rutatramite.com/` |
| `/elecciones/quiere-vox-quitar-las-pensiones` | `2026-11-03` | **`2026-11-17T08:07:27Z`** | `/sitemaps/elecciones.xml` |
| `/elecciones/programas-electorales-29n` | `2026-11-10` | **`2026-11-16T18:44:03Z`** | — |
| `/elecciones/que-pasa-si-no-voto` | `2026-11-10` | **`2026-11-16T18:42:01Z`** | — |
| `/elecciones/tarjeta-censal-cuando-llega` | `2026-11-10` | **`2026-11-16T18:39:59Z`** | — |
| `/mayores/descuentos/cine-senior-cultura-mayores` | N/I | **`2026-11-16T18:35:59Z`** | — |
| `/mayores/descuentos/abono-mas-65-madrid` | N/I | **`2026-11-16T18:33:58Z`** | — |
| `/mayores/descuentos/tarjeta-dorada-renfe` | N/I | **`2026-11-16T18:32:02Z`** | — |
| `/mayores/descuentos/bono-social-electrico-pensionistas` | N/I | **`2026-11-16T18:32:01Z`** | — |
| `/mayores/descuentos/cambios` | N/I | **`2026-11-16T18:32:01Z`** | — |
| `/mayores/descuentos` | N/I | **`2026-11-16T18:29:59Z`** | — |
| `/trabajo/revalorizacion-pensiones-2026` | N/I | **`2026-11-15T23:03:34Z`** | `/sitemaps/trabajo.xml` |
| `/elecciones` | `2026-11-10` | **`2026-11-15T10:39:44Z`** | — |

### 4.4 Grupo C — `"Rastreada: actualmente sin indexar"` sin re-rastreo posterior al `2026-11-15` (`20` URLs)

- **Elecciones (15 URLs, último rastreo entre `2026-10-19` y `2026-10-25`):** `/elecciones/mesa-electoral-vivo-fuera`, `/elecciones/voluntario-mesa-electoral`, `/elecciones/mapa-voto-util-29n`, `/elecciones/papeleta-rota-voto-nulo`, `/elecciones/quiere-el-pp-quitar-las-pensiones`, `/elecciones/notificacion-mesa-electoral-que-hacer`, `/elecciones/voto-nulo-ejemplos`, `/elecciones/a-quien-beneficia-el-voto-en-blanco`, `/elecciones/sorteo-mesa-electoral-29n`, `/elecciones/candidaturas-29n-boe`, `/elecciones/objeto-en-el-sobre-de-votacion`, `/elecciones/quiere-algun-partido-quitar-las-pensiones`, `/elecciones/escribir-en-la-papeleta`, `/elecciones/mesa-electoral-cuidado-familiar-dependiente`, `/elecciones/resultados-y-escrutinio`.
- **Otras secciones (5 URLs):** `/extranjeria` (`2026-11-03`), `/trabajo/vida-laboral` (`2026-11-04`), `/recursos` (`2026-10-29`), `/recursos/padron-municipal` (`2026-10-29`), `/fuentes` (`2026-10-25`).

### 4.5 Grupo D — `"Google no reconoce esta URL"` (`6` URLs)

- `/empadronarse/comunidad-de-madrid/madrid/madrid`
- `/becas/mec`
- `/ayudas`
- `/metodologia`
- `/mayores/descuentos/viajes-imserso-precios-requisitos`
- `/alquiler/ayudas-por-comunidad`

*(Nota sobre URLs fuera de sitemap: las comprobaciones en vivo de muestra sobre `/elecciones/promesas/partido-pp` y `/empadronarse/andalucia/sevilla/sevilla` confirman que los `268` caminos de `keep_out` siguen devolviendo HTTP `200` con `<meta name="robots" content="index, follow" />`.)*

---

## 5. Rendimiento técnico, verificación HTTP en vivo y estado del VPS

### 5.1 Respuestas HTTP en vivo (`https://rutatramite.com`, medido el `2026-11-19`)

| Ruta | HTTP | Tiempo respuesta (sin compresión) | Bytes sin comprimir | Bytes con `zstd` (`Content-Encoding`) | `Cache-Control` | `noindex` / `X-Robots-Tag` |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| `/` | 200 | 148,3 ms | 152.800 | **29.092** (`zstd`) | `public, max-age=60, s-maxage=300, stale-while-revalidate=600, stale-if-error=86400` | No / `null` |
| `/pasaporte` | 200 | 127,5 ms | 54.391 | — | `public, max-age=60, s-maxage=300...` | No / `null` |
| `/elecciones` | 200 | 139,8 ms | 331.578 | **47.794** (`zstd`) | `public, max-age=60, s-maxage=300...` | No / `null` |
| `/elecciones/tarjeta-censal-cuando-llega` | 200 | 253,0 ms | 105.811 | — | `public, max-age=60, s-maxage=300...` | No / `null` |
| `/empadronarse` | 200 | 250,9 ms | 138.997 | — | `public, max-age=60, s-maxage=300...` | No / `null` |
| `/mayores/descuentos` | 200 | 156,7 ms | 78.602 | **14.457** (`zstd`) | `s-maxage=3600, stale-while-revalidate=31532400` | No / `null` |
| `/dni` | 200 | 269,0 ms | 119.638 | — | `public, max-age=60, s-maxage=300...` | No / `null` |
| `/becas` | 200 | 517,9 ms | 106.023 | — | `s-maxage=3600, stale-while-revalidate=31532400` | No / `null` |
| `/sitemap.xml` | 200 | 162,9 ms | 20.656 | — | `public, max-age=0` (`191` `<loc>`) | — / `null` |
| `/sitemap-fuertes.xml` | 200 | — | 5.208 | — | `49` `<loc>` | — / `null` |
| `/sitemap-index.xml` | 200 | — | — | — | `11` sitemaps hijos (`191` `<loc>` totales) | — / `null` |
| `/robots.txt` | 200 | — | 1.459 | — | `Allow: /`, `Disallow: /api/, /borrador/` | — |
| `/llms.txt` | 200 | — | 58.483 | — | `144` líneas (incluye `/mayores/descuentos`) | — |

### 5.2 Limitaciones documentadas (VPS SSH y Bing Webmaster)

- **Telemetría directa del VPS (logs Caddy, `events-latest.json` y snapshots del vault post-`2026-11-15`):** **`SIN DATO` directo en esta sesión.** El helper legado `../VISIONSETIL/tmp/vps.py` fue retirado y el transporte vigente ([ssh_transport.py](file:///c:/Users/Mariano/CI/rutatramite/ops/ci/ssh_transport.py)) intenta autenticar con `password` (`look_for_keys=False, allow_agent=False`), mientras el servidor VPS solo acepta `publickey` (`BadAuthenticationType: Bad authentication type; allowed types: ['publickey']`).
- **Bing Webmaster API:** **`SIN DATO` posterior al `2026-10-12`** en los ficheros locales ([api-2026-10-12.json](file:///c:/Users/Mariano/CI/rutatramite/vault/_data/bing/api-2026-10-12.json)); los envíos a IndexNow respondieron HTTP `200` el `2026-11-15`.

---

## 6. Diagnóstico y próximos pasos recomendados

### Por qué sigue en `"Rastreada: actualmente sin indexar"` pese a estar arreglado técnicamente

1. **No hay bloqueo técnico ni de rastreo:** Google descargó los sitemaps actualizados el `2026-11-17T17:41:31Z` sin errores, y Googlebot rastreó inmediatamente incluso el clúster nuevo `/mayores/descuentos*` el `2026-11-16` (`200 OK`, `INDEXING_ALLOWED`, canónica propia).
2. **Evaluación algorítmica a nivel de dominio (post-incidente del 28-oct y churn reciente):** Entre el `2026-11-15` y el `2026-11-17` hubo al menos siete despliegues consecutivos, y el dominio sigue exponiendo `1.277` páginas HTML compiladas de las cuales `268` URLs (`keep_out`, incluyendo decenas de páginas de promesas y municipios) están fuera del sitemap pero siguen siendo rastreables con `index, follow`. Cuando Google degrada la confianza global de un dominio joven tras una desaparición brusca de URLs (`28`–`31` oct), suele tardar semanas en levantar el filtro de `"Rastreada: actualmente sin indexar"`, y cualquier cambio frecuente o volumen alto de páginas secundarias `index, follow` retrasa la re-evaluación.

### Actuación ejecutada el 19 de noviembre y calendario exacto de congelación ("hasta cuándo pararlo")

1. **Actuación ejecutada hoy (`2026-11-19`):**
   - Eliminado el antiguo `https://rutatramite.com/sitemap-index.xml` (`2026-11-01`) en Google Search Console para `https://rutatramite.com/` y `sc-domain:rutatramite.com` (`HTTP 204`, verificado con `GET /sitemaps`), dejando únicamente `sitemap.xml` (`191` URLs) y `sitemap-fuertes.xml` (`49` URLs) con su descarga intacta del `2026-11-17T17:41:31Z`.
   - Añadido `sitemap-index.xml` a `leftovers` en [submit_search.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/submit_search.py).
   - **No se ha tocado ni redesplegado producción** (se conserva la release del `2026-11-17T17:40:13Z`) para no reiniciar el reloj de estabilidad tras los 7 despliegues del 15 al 17 de noviembre y proteger la ventana de las elecciones del **29-N** (`101` de `191` URLs del sitemap, un `52,9 %`).

2. **Ventana de congelación dura (`2026-11-19` → `2026-12-01` inclusive):**
   - **Parar despliegues y cambios hasta el martes `1 de diciembre de 2026` (inclusive):** cumple **14 días completos** desde el último despliegue y descarga del sitemap (`2026-11-17`) y cubre toda la recta final electoral del `29-N` más el lunes post-electoral `30-N`.
   - **Qué NO hacer hasta el `2026-12-01`:** cero despliegues a producción; cero reenvíos de `sitemap.xml` o pings masivos a IndexNow; cero ediciones de títulos, `<meta name="description">`, fechas de revisión, canónicas o estructura de enlazado.
   - **Qué SÍ se puede hacer sin romper la congelación:** lecturas pasivas de GSC (`python scripts/measure_growth.py`) y una única solicitud manual de indexación en la UI web de GSC (con `alonso.alvbal@gmail.com`) sobre 8–10 URLs pilar (`/elecciones`, `/elecciones/tarjeta-censal-cuando-llega`, `/elecciones/que-pasa-si-no-voto`, `/dni`, `/empadronarse`, `/alquiler`, `/trabajo`, `/becas`, `/mayores/descuentos`), verificando de paso *Acciones manuales* y *Retiradas*.

3. **Hitos de control y decisión:**
   - **Martes `24 de noviembre de 2026` (+7 días desde el `17-nov`):** Control pasivo de solo lectura (`measure_growth.py` e inspección de las URLs re-rastreadas el `15`–`18` de noviembre) para comprobar si empiezan a pasar de `"Rastreada: actualmente sin indexar"` a `"Enviada e indexada"`.
   - **Martes `1 de diciembre de 2026` (+14 días, fin de la congelación dura):**
     - **Escenario A (ya hay recuperación de indexación e impresiones no-marca):** mantener la estabilidad 7 días más hasta el **martes `8 de diciembre de 2026` (+21 días)** sin tocar estructura.
     - **Escenario B (sigue bloqueado en `"Rastreada: actualmente sin indexar"`):** ejecutar una única release de poda post-electoral (retirar o consolidar las URLs estacionales del `29-N` ya caducadas y aplicar `noindex, follow` a las `268` URLs secundarias `keep_out`) para concentrar la señal de calidad del dominio en las guías permanentes.
   - **Mantenimiento operativo independiente:** Restaurar el acceso SSH `publickey` en [ssh_transport.py](file:///c:/Users/Mariano/CI/rutatramite/ops/ci/ssh_transport.py) / `C:/Users/Mariano/CI/secrets` para volver a leer los logs de Caddy y el contador privado `events-latest.json` en el VPS.
