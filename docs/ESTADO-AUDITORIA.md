# RutaTrámite: estado vigente

## Actualización `2026-12-06` — Cirugía SEO v2, herramientas `/mayores` y despliegue verificado

Tras auditar en vivo Google Search Console, Bing Webmaster Tools, YouTube Studio (`@rutatramitebot`) y los logs de Caddy en OVH (`visionsetil-ovh`), se consolidaron y desplegaron en producción las mejoras de calidad, herramientas interactivas, dataset abierto de mayores y eliminación del 404 de ofuscación de correo:

- **Build y release activos en `visionsetil-ovh`:** build Linux `hqxx24bRO67Zb12G6rbfA` (`slot2-build-20261206T193248Z.service`, `Result=success`, `LINUX_BUILD_OK`), activado atómicamente en `/srv/tenants/slot2/releases/20261206T194120Z` (previo conservado para rollback: `/srv/tenants/slot2/releases/20261123T175635Z`; SHA256 `31ab1b1ed060fb13fa57660e9cc8510de66b17d8310dab8b30df35c5d2253be9`, `340.203.520` bytes; `slot2-app.service` `active`, Caddy intacto, `https://visionsetil.com/` HTTP `200`). [Recibo de despliegue](deployed-hqxx24bRO67Zb12G6rbfA.json) · [Plan operativo](PLAN-MONETIZACION-RECUPERACION-20261206.md).
- **Correcciones clave publicadas:**
  - **Títulos `<= 60` caracteres garantizados ([titleExperiment.ts](file:///C:/Users/Mariano/CI/rutatramite/src/lib/seo/titleExperiment.ts)):** cualquier título cuyo largo con sufijo supere `60` caracteres se publica sin sufijo, corrigiendo los `12` avisos `Title too long` detectados en Bing Webmaster Tools.
  - **Poda interna de enlaces `keep_out` (`1.009 -> 53` rutas fuera del sitemap):** [isIndexableInternalHref](file:///C:/Users/Mariano/CI/rutatramite/src/lib/seo/consolidacion.ts) y limpieza en hubs/componente [padron-municipal](file:///C:/Users/Mariano/CI/rutatramite/src/app/recursos/padron-municipal/page.tsx); reducción de URLs fuera del sitemap enlazadas desde KEEP a solo activos permitidos (`33` PDFs, `8` JSON/CSV, `/buscar`, `/feed.xml` y `10` HTML `200`).
  - **Eliminación de `/cdn-cgi/l/email-protection` (antes único `404` en producción):** nuevo componente cliente [ContactEmail](file:///C:/Users/Mariano/CI/rutatramite/src/components/ui/ContactEmail.tsx) en `/contacto`, `/aviso-legal`, `/privacidad` y `/quienes-somos` (`0` enlaces `mailto:` en SSR).
  - **Clúster `/mayores/descuentos` y calculadoras sin PII:** dataset abierto en `/datos/descuentos-mayores.json` (`43` registros verificados) y `/datos/descuentos-mayores.csv` (`44` líneas), comprobador de Bono Social eléctrico, calculadora de jubilación 2026-2027 en `/trabajo/como-pedir-la-jubilacion`, [AlertCaptureBox](file:///C:/Users/Mariano/CI/rutatramite/src/components/conversion/AlertCaptureBox.tsx), [PartnerHelpCard](file:///C:/Users/Mariano/CI/rutatramite/src/components/conversion/PartnerHelpCard.tsx) con `PARTNER_CONFIGS` en `enabled: false`, y las `33` fuentes oficiales visibles en `/mayores/descuentos` para cumplir `citations_visible_as_links` del `Dataset` JSON-LD.
- **Verificación local, en Linux aislado y en producción (`2026-12-06`):**
  - **Tests:** `tsc --noEmit` (`0`), Vitest local y en Linux `110 passed | 1 skipped (111)` archivos / `439 passed | 3 skipped (442)` tests, `test_growth.py` (`6/6`), `test_weekly_review.py` (`2/2`), `test_domain_recovery_snapshot.py` (`3/3`).
  - **Auditorías `.next` Linux (`hqxx24bRO67Zb12G6rbfA`):** `html_pages: 1277`, `indexable_pages: 135 == sitemap_urls: 135`, `0` incidencias en `audit_build`, `audit_fragment_references` (`17.610` enlaces fragmento) y `audit_accessibility_build`; `audit_discoverability.py`: `135` páginas, `2.767` pass, `203` skipped, `0` fail, `maximum_click_depth: 2`.
  - **Auditoría live ([audit-production-after.json](audit-production-after.json)):** `sitemap_count: 135`, `duplicate_sitemap_urls: 0`, `duplicate_titles: {}`, `duplicate_descriptions: {}`, `issue_counts: {}`, **`broken_link_targets: []`**.
  - **Lighthouse CLI headless en producción ([lighthouse-production-20261206.json](lighthouse-production-20261206.json)):** `/` móvil `100 / 96 / 100 / 100 / 100` (LCP `1,1 s`, CLS `0`) y escritorio `100 / 96 / 100 / 100 / 100`; `/mayores/descuentos` móvil `96 / 100 / 100 / 100 / 100` (LCP `1,3 s`, CLS `0`) y escritorio `100 / 100 / 100 / 100 / 100`; `/trabajo/como-pedir-la-jubilacion` móvil `100 / 96 / 100 / 100 / 100` (LCP `1,1 s`, CLS `0`) y escritorio `100 / 96 / 100 / 100 / 100` (claves `Performance / Accessibility / Best Practices / SEO / Agentic Browsing`).
- **Distribución y límites reales:** IndexNow (`200` en 5 endpoints para `135` URLs) y Google Search Console API (`HTTP 204` para `sitemap.xml` y `sitemap-fuertes.xml` en prefijo y dominio). El reenvío manual en la UI de Bing Webmaster Tools (estancado en `11/16/2026` con `191`/`49` URLs) y la regeneración de su API key (`ErrorCode 3 InvalidApiKey` en lectura previa) quedan como acción manual rápida del usuario porque el Chrome personal agotó dos veces el tiempo de espera de permiso remoto (`--autoConnect`). Ni la aceptación en GSC/IndexNow ni el despliegue acreditan por sí mismos recuperación ya consolidada de indexación o clics en Google.

---

## Actualización `2026-11-23` — Cirugía SEO Opción A publicada en producción

Ante la supresión algorítmica de indexación observada en Search Console (`13` páginas indexadas frente a `457` sin indexar al `2026-11-16`, `0` acciones manuales, y desindexación inmediata de `/pasaporte` al re-rastreo del `2026-11-21`), se ha ejecutado y publicado de extremo a extremo la **Opción A**:

- **Build y release activos en `visionsetil-ovh`:** build Linux `U8xGyXw96jHxA-pXle_F6`, release `/srv/tenants/slot2/releases/20261123T175635Z` (previo conservado: `20261117T174013Z`; SHA256 `2659389103e4b71070ce25d2ad92f0c29f1a1e95f455e7548bab040d858d234a`; `https://visionsetil.com/` HTTP `200`). [Recibo de despliegue](deployed-U8xGyXw96jHxA-pXle_F6.json) · [Informe completo Opción A](CIRUGIA-OPCION-A-20261123.md) · [Auditoría pública](audit-production-after.json).
- **Superficie indexable consolidada (`459 → 135`):** `sitemap.xml` (`135` URLs evergreen + `11` cívicas/redirect-target), `sitemap-fuertes.xml` (`45` pilares), `llms.txt` (`132` líneas con solo las `135` indexables) y todas las `324` rutas `keep_out` sirviendo `<meta name="robots" content="noindex, follow"/>` real (`indexable_pages == sitemap_urls == 135`, `1.277` HTML, `0` incidencias en Vitest `421` passed, `audit_build`, fragmentos, accesibilidad estática y `audit_discoverability` profundidad máxima `2`).
- **AdSense y transparencia editorial:** pausado temporalmente AdSense auto-ads en `layout.tsx` (eliminado el aviso `data-nscript` comprobado en la prueba publicada de Search Console Web UI para `/pasaporte`: `Mensajes de la consola de JavaScript: No hay mensajes`) y reforzado `/quienes-somos` (`2026-11-23`) sin inventar autores ni titulaciones.
- **Recepción por buscadores y límites:** IndexNow (`200`/`202` para `135` URLs) y Google Search Console API (`204`, descarga verificada a `2026-11-23T17:59:05Z` para `135` y `45` URLs con `0` errores). Al pulsar *Solicitar indexación* en Web UI apareció CAPTCHA (`BOT_CHECK_DETECTED`) y se detuvo la automatización conforme a las reglas; la reevaluación algorítmica tras el re-rastreo de `noindex` requiere observación en las próximas semanas (aún no hay recuperación medida de clics ni indexación).

---

## Histórico anterior (`2026-09-15`)

Corrección del aviso de licencia de Google publicada y verificada el 15 de septiembre de 2026, sobre la ampliación de los cuatro puntos del día 14. El objetivo de 1.000 impresiones y 50 clics diarios no está acreditado.

Google ha iniciado la validación de los dos conjuntos de datos y ha aceptado el sitemap actualizado: 258 URLs, cero errores o avisos. La inspección individual de las 258 URLs confirma 13 indexadas, 68 descubiertas sin indexar, seis rastreadas sin indexar y 171 todavía no reconocidas por la inspección. Las validaciones siguen pendientes. [Correos, actuaciones y límites](GOOGLE-AVISOS-20260915.md).

## Publicación

- Build `mc2BEFYMW13Izl_iG8j50`; release `/srv/tenants/slot2/releases/20260915T171408Z`.
- Versión anterior conservada: `/srv/tenants/slot2/releases/20260914T192535Z`.
- SHA256 del paquete: `eae3660d0c7ddb419d4efde1785ba4e2e7894b5e1851612b5590bf74c874079c`.
- 258 URLs indexables, 1.009 páginas navegables, 1.010 HTML y 33 PDF aprobados.
- [Publicación actual comprobada](google-license-published-20260915.json), [auditoría pública actual](google-postpublish-audit-20260915.json). [Activación anterior](followup-deployed.json), [resultados anteriores](followup-final-verification.json).

## Resultado de los cuatro puntos

Revisados de nuevo los diez municipios pendientes: siete reúnen ahora evidencia suficiente. La comparación municipal tiene 18 verificados y tres pendientes: Gijón, Las Palmas de Gran Canaria y Vitoria-Gasteiz. Las limitaciones concretas y sus fuentes permanecen visibles. A Coruña mantiene el canal electrónico desconocido.

Los datos de ayudas pasan de 8 a 22 registros, con referencias seleccionadas de las 17 comunidades y la guía `/alquiler/ayudas-por-comunidad`. No es un catálogo exhaustivo ni son 17 solicitudes abiertas. Se diferencian convocatorias, justificaciones y programas propios. JSON/CSV 1.2 conservan fechas sin hora y calculan los cierres conocidos.

La medición diaria y semanal está instalada, actualizada y ejecutada. Se conservan los días definitivos, una referencia del 7 al 13 de septiembre y ventanas de 7, 14 y 28 días desde el 15 de septiembre. Las revisiones del 21 y 28 de septiembre y del 12 de octubre esperan sus datos definitivos. [Medición](four-points-ops.json).

Comprobadas las cinco conversaciones enviadas: ninguna respuesta observada. Las búsquedas en los cinco dominios no encontraron menciones indexadas; no se confirma ningún backlink nuevo. No se enviaron mensajes adicionales. [Recibo](four-points-outreach-readback.json).

Copilot completado: diez preguntas originales enviadas una vez cada una en conversaciones independientes; diez respuestas completas observadas, 0 con citas a RutaTrámite y 0 con mención de marca. La verificación humana se completó con autorización del usuario. El control del navegador está recuperado. Modo Smart, región efectiva no verificada. [Resultados y límites](COPILOT-RESULTADOS-20260914.md).

## Validación

El 15 de septiembre pasaron 110 pruebas de aplicación, seis de crecimiento y dos de seguimiento; compilación y tipos correctos. El paquete supera 5.258 controles de descubrimiento (418 no aplicables), y los auditores de HTML, accesibilidad estática y referencias no detectan incidencias. La auditoría pública posterior comprueba las 258 páginas del sitemap y 788 destinos enlazados adicionales sin incidencias. La matriz de tres navegadores descrita a continuación corresponde al 14 de septiembre y no se contabiliza como una ejecución nueva.

Pasaron 1257 comprobaciones E2E de la previsualización: todas las rutas HTTP/PDF/datos, 40 vistas móviles y de escritorio de páginas afectadas y 102 recorridos funcionales en Chromium, Firefox y WebKit. Tras activar pasaron otras 1.115 comprobaciones HTTP/PDF/datos en producción con un solo trabajador y sin reintentos automáticos. Las dos pasadas paralelas previas terminaron cada una con 1.114 aprobadas y un corte ECONNRESET, en Camargo y en la portada. La causa sigue sin establecerse; la pasada secuencial no acredita que la incidencia concurrente esté resuelta. La repetición visual de todo el inventario se interrumpió por memoria y se conserva sin contabilizarla como aprobada. [Alcance y correcciones](SEGUIMIENTO-VALIDACION-20260914.md).

El sitemap público está actualizado. El recibo distingue los permisos de envío a Google y su lectura; la propiedad ya tenía el sitemap registrado. IndexNow respondió con HTTP 200. La recepción no garantiza indexación ni tráfico. [Distribución](followup-search-distribution.json).

Se mantiene el contador agregado privado, sin identificadores ni datos de consultas, con retención de 180 días. Las rutas de métricas privadas y el PDF excluido devuelven 404.

[Seguimiento de los cuatro puntos](SEGUIMIENTO-CUATRO-PUNTOS-20260914.md). [Publicación anterior](plan-final-verification.json).
