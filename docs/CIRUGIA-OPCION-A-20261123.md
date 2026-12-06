# Cirugía SEO Opción A — Consolidación de calidad e indexación (`2026-11-23`)

## 1. Diagnóstico previo medido (`2026-11-19` / `2026-11-23`)

- **Sin sanción manual ni problema técnico de renderizado:** en Google Search Console (`sc-domain:rutatramite.com`), los informes de **Acciones manuales** y **Problemas de seguridad** muestran `No se ha detectado ningún problema`.
- **Supresión algorítmica de calidad a nivel de dominio (`92,6 %` sin indexar):** el informe de **Indexación → Páginas** (corte `2026-11-16`) mostraba `13` páginas indexadas frente a `457` sin indexar (`285` descubiertas sin indexar, `138` rastreadas sin indexar, `26` con etiqueta `noindex`).
- **Desindexación activa al re-rastrear:** `/pasaporte` pasó de `PASS` el `2026-11-19` (cuando conservaba caché de rastreo del `2026-09-12`) a `NEUTRAL` (`Rastreada: actualmente sin indexar`) nada más ser rastreada de nuevo por Googlebot el `2026-11-21T14:16:22Z`, pese a devolver HTTP `200`, HTML idéntico para Googlebot y Chrome, `1.001` palabras visibles y render limpio. De 28 URLs inspeccionadas vía API el `2026-11-23`, solo `2` permanecían `PASS` (`/` y `/empadronarse/comunidad-de-madrid`).
- **Dilución indexable previa:** convivían `459` URLs indexables (`191` en `sitemap.xml` + `268` en `keep_out` sirviendo `index, follow` fuera del sitemap). De las `191` del sitemap, `100` (`52,4 %`) y de las `459` indexables totales, `183` (`39,9 %`) pertenecían a `/elecciones/*` y `/elecciones/promesas/*` (incluyendo series políticas repetitivas `quiere-*-quitar-las-pensiones`, 25 páginas ciudad de `mesa-electoral-*`, fichas de promesas/actualidad y doorways locales `formulario-empadronamiento-*`).
- **Aviso técnico en consola Googlebot:** la prueba en tiempo real de `/pasaporte` mostraba la advertencia `AdSense head tag doesn't support data-nscript attribute.` con `0 €` de ingresos sin tráfico orgánico.

---

## 2. Cambios implementados y publicados (Opción A)

| Eje | Antes (`2026-11-17`) | Después (`2026-11-23`) | Archivos clave |
| --- | --- | --- | --- |
| Superficie indexable (`index, follow`) | `459` URLs (`191` sitemap + `268` `keep_out` indexables) | `135` URLs evergreen (`indexable_pages == sitemap_urls == 135`) | [consolidacion-20261110.json](file:///c:/Users/Mariano/CI/rutatramite/src/lib/seo/consolidacion-20261110.json) |
| Estado de `keep_out` | `268` URLs con `index, follow` fuera del sitemap | `324` URLs con `<meta name="robots" content="noindex, follow"/>` (HTTP `200` conservado, sin enlaces rotos) | [meta.ts](file:///c:/Users/Mariano/CI/rutatramite/src/lib/seo/meta.ts), [TramitePage.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/tramites/TramitePage.tsx), [page.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/empadronarse/[ccaa]/[provincia]/page.tsx) |
| Redirecciones `301` | `29` redirecciones hacia `11` destinos canónicos | `29` redirecciones conservadas sin cadenas hacia `11` destinos en `sitemap_keep` | [next.config.ts](file:///c:/Users/Mariano/CI/rutatramite/next.config.ts) |
| Peso electoral en superficie indexable | `183 / 459` (`39,9 %`; `100 / 191` en sitemap) | `11 / 135` (`8,1 %`: 10 trámites cívicos neutrales + `/elecciones/promesas` destino de 301) | [consolidacion-20261110.json](file:///c:/Users/Mariano/CI/rutatramite/src/lib/seo/consolidacion-20261110.json) |
| Portada, navegación, `latest.ts` y `llms.txt` | Centrada en 29-N, mítines y encuestas; `llms.txt` con `459` URLs | Portada orientada a trámites evergreen; `llms.txt` con `132` líneas y solo las `135` URLs indexables | [page.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/page.tsx), [SiteNav.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/empadronamiento/SiteNav.tsx), [HoySeHabla.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/components/tramites/HoySeHabla.tsx), [llms.ts](file:///c:/Users/Mariano/CI/rutatramite/src/lib/seo/llms.ts), [public/llms.txt](file:///c:/Users/Mariano/CI/rutatramite/public/llms.txt) |
| Sitemaps | `sitemap.xml` (`191`) + `sitemap-fuertes.xml` (`49`, mayoría política) | `sitemap.xml` (`135`) + `sitemap-fuertes.xml` (`45` pilares evergreen) | [sitemap.xml](file:///c:/Users/Mariano/CI/rutatramite/public/sitemap.xml), [sitemap-fuertes.xml](file:///c:/Users/Mariano/CI/rutatramite/public/sitemap-fuertes.xml), [sitemap-fuertes.txt](file:///c:/Users/Mariano/CI/rutatramite/data/sitemap-fuertes.txt) |
| Google AdSense auto-ads | Activo en `layout.tsx` (`ca-pub-5984256473146677`), aviso `data-nscript` en Googlebot | Pausado temporalmente en HTML; textos legales alineados; `public/ads.txt` conservado | [layout.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/layout.tsx), [privacidad/page.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/privacidad/page.tsx), [aviso-legal/page.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/aviso-legal/page.tsx), [contacto/page.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/contacto/page.tsx) |
| Transparencia editorial (E-E-A-T) | Redacción autolimitante («No atribuimos los textos a personas concretas...») | Control en 2 fases documentado, citas primarias y protocolo de corrección en `hola@rutatramite.com` (`2026-11-23`) sin inventar autores | [quienes-somos/page.tsx](file:///c:/Users/Mariano/CI/rutatramite/src/app/quienes-somos/page.tsx) |

---

## 3. Verificación técnica, build aislado y despliegue

### Pruebas y auditorías locales y en Linux aislado (`slot2-build-20261123T174554Z.service`)
- **Tests unitarios y contratos:** `105 passed | 1 skipped (106)` archivos, `421 passed | 3 skipped (424)` tests en Vitest (`linux-tests-complete.log` y ejecución local); `test_growth.py` (`6/6` OK) y `test_weekly_review.py` (`2/2` OK).
  - Contratos actualizados para reflejar la política Opción A (`keep_out` como `noindex, follow` en lugar de indexable fuera del sitemap): [consolidacion-20261110.test.ts](file:///c:/Users/Mariano/CI/rutatramite/tests/consolidacion-20261110.test.ts), [elecciones-20261006.test.ts](file:///c:/Users/Mariano/CI/rutatramite/tests/elecciones-20261006.test.ts), [elecciones-29n-guias.test.ts](file:///c:/Users/Mariano/CI/rutatramite/tests/elecciones-29n-guias.test.ts) y [seo-geo-mega.test.ts](file:///c:/Users/Mariano/CI/rutatramite/tests/seo-geo-mega.test.ts).
  - Regla de build endurecida en [audit_build.py](file:///c:/Users/Mariano/CI/rutatramite/scripts/audit_build.py) para impedir cualquier página `keep_out` o fuera de `sitemap.xml` con `index`.
- **Compilación Linux (`BUILD_ID`):** `U8xGyXw96jHxA-pXle_F6` (`Result=success`, `ExecMainStatus=0`, `LINUX_BUILD_OK`).
- **`audit-build-editorial.json`:** `html_pages: 1277`, `indexable_pages: 135`, `sitemap_urls: 135`, `issue_counts: {}`, `issues: []`.
- **`audit_fragment_references.py`:** `1277` páginas, `17610` enlaces fragmento, `issues: []`.
- **`audit_accessibility_build.py`:** `1277` páginas, `issue_counts: {}`.
- **`audit_discoverability.py`:** `135` páginas del sitemap, `2766` reglas `pass`, `204` `skipped`, `0` `fail`, `maximum_click_depth: 2` desde `/`.

### Despliegue atómico en `visionsetil-ovh`
- **Release activado:** `/srv/tenants/slot2/releases/20261123T175635Z` (SHA256 `2659389103e4b71070ce25d2ad92f0c29f1a1e95f455e7548bab040d858d234a`, `346.521.600` bytes). Recibo en [deployed-U8xGyXw96jHxA-pXle_F6.json](file:///c:/Users/Mariano/CI/rutatramite/docs/deployed-U8xGyXw96jHxA-pXle_F6.json).
- **Release anterior conservado para rollback:** `/srv/tenants/slot2/releases/20261117T174013Z`.
- **Podado del sitemap validado al byte (`EXPECTED_LOST_FILE`):** `live=191 -> candidate=135` con `109` URLs retiradas esperadas + `53` guías evergreen promovidas (`expected_lost=109 matched exactly`).
- **Servicio y co-inquilino:** `slot2-app.service` `active`, `SERVED_SITEMAP=135`, `https://visionsetil.com/` HTTP `200`.

### Comprobación en producción (`https://rutatramite.com`)
- **Auditoría HTML pública ([audit-production-after.json](file:///c:/Users/Mariano/CI/rutatramite/docs/audit-production-after.json)):** `sitemap_count: 135`, `duplicate_sitemap_urls: 0`, `duplicate_titles: {}`, `duplicate_descriptions: {}`, `issue_counts: {}`. Única entrada en `broken_link_targets`: `[{"path": "/cdn-cgi/l/email-protection", "status": 404}]` (causada por la ofuscación automática de `mailto:` en Cloudflare para peticiones no navegador; verificado contra origen `http://127.0.0.1:8100` con `Host: rutatramite.com` sin incidencias).
- **Muestreo con User-Agent Chrome y Googlebot (`HTTP 200`):**
  - Muestras `sitemap_keep` (`/`, `/pasaporte`, `/dni`, `/empadronarse/con-contrato`, `/mayores/descuentos`, `/quienes-somos`): `index, follow`, sin `adsbygoogle` ni `google-adsense-account`, y `/quienes-somos` actualizado.
  - Muestras `keep_out` (`/elecciones/quiere-vox-quitar-las-pensiones`, `/elecciones/mesa-electoral-madrid`, `/elecciones/miente-el-cis`, `/alquiler/caso-maricarmen-desahucio`, `/trabajo/huelga-general-11-noviembre`, `/elecciones/promesas/partido-pp`): `HTTP 200` y `noindex, follow`.
  - Endpoints de descubrimiento: `/sitemap.xml` (`200`, `135` `<loc>`), `/sitemap-fuertes.xml` (`200`, `45` `<loc>`, subconjunto estricto), `/llms.txt` (`200`, `132` líneas).

---

## 4. Recepción por buscadores y prueba en vivo en GSC

- **IndexNow (`scripts/submit_search.py`):** `135` URLs enviadas -> `api.indexnow.org` (`200`), `www.bing.com` (`200`), `yandex.com` (`202`), `search.seznam.cz` (`200`), `searchadvisor.naver.com` (`200`).
- **Google Search Console API:** `sitemap.xml` (`135` enviadas) y `sitemap-fuertes.xml` (`45` enviadas) aceptados con `HTTP 204` en `https://rutatramite.com/` y `sc-domain:rutatramite.com`. La lectura posterior vía `GET /sitemaps` confirma descarga inmediata (`2026-11-23T17:59:05.875Z` y `:08.730Z`), `warnings: "0"`, `errors: "0"`.
- **Prueba publicada en Search Console Web UI (`sc-domain:rutatramite.com`, `2026-11-23 18:59`):**
  - `/pasaporte` → **La URL está disponible para Google**, **La página se puede indexar**, HTTP `200 OK`, **`Mensajes de la consola de JavaScript`: `No hay mensajes`** (la advertencia previa de AdSense desapareció).
  - Al pulsar **Solicitar indexación** para `/pasaporte`, Google mostró un desafío **CAPTCHA** (`BOT_CHECK_DETECTED`), por lo que la automatización de navegador se detuvo de inmediato conforme a las directrices de seguridad.

---

## 5. Alcance, limitaciones y expectativas realistas

1. **Qué queda hecho hoy (implementación, publicación y recepción):** la limpieza estructural (`459 -> 135` indexables, `324` `keep_out` en `noindex, follow`, pausa de AdSense, actualización de `/quienes-somos`, sitemaps, `llms.txt`) está compilada, activada en producción y recibida con `0` errores por Google Search Console (sitemaps) e IndexNow.
2. **Qué NO acredita todavía:** ni la aceptación de sitemaps ni pasar la prueba publicada garantizan indexación inmediata ni recuperación de clics/impresiones en el día de hoy. Una clasificación algorítmica de calidad a nivel de dominio requiere que Googlebot vuelva a rastrear tanto las URLs ahora marcadas `noindex, follow` (para retirarlas del conjunto de evaluación) como las `135` URLs limpias y reevalúe el dominio en una ventana típica de **2 a 6 semanas**.
3. **Acción manual opcional para el usuario:** si deseas solicitar manualmente reindexación prioritaria de `/pasaporte`, `/dni`, `/empadronarse`, `/becas`, `/alquiler` y `/mayores/descuentos`, basta completar el CAPTCHA de **Solicitar indexación** directamente en la pestaña abierta de Google Search Console (los sitemaps ya fueron descargados por Google).
