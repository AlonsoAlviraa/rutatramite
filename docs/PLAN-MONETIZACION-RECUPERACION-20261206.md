# Plan Operativo de Recuperación del Dominio y Monetización Ética — RutaTrámite (`2026-12-06`)

> [!CAUTION]
> **Alerta de infraestructura inmediata:** La renovación manual del servidor OVH VPS (`vps-79f9a09d.vps.ovh.net`, co-alojando `rutatramite.com` y `visionsetil.com`) vence el **`2026-12-15`** (`9` días restantes desde `2026-12-06`). Debe renovarse manualmente antes de esa fecha para evitar caída total de servicio.

Este plan se apoya exclusivamente en datos reales medidos hasta el `2026-12-06` y mantiene intactas las reglas de **Opción A** (cero datos inventados, cero PII en `/api/metricas`, `135` URLs KEEP `index, follow`, `324` `keep_out` en `200` + `noindex, follow`, AdSense pausado y `PARTNER_CONFIGS` en `enabled: false` hasta cumplir cada puerta).

---

## 1. Línea base medida y contrastada (`2026-12-06`)

| Plataforma / Fuente | Qué está pasando realmente (medido hoy) | Diagnóstico operativo |
| --- | --- | --- |
| **Google Search Console (`sc-domain:rutatramite.com`)** | `0` acciones manuales, `0` seguridad, `0` retiradas (6m). `12` indexadas / `265` no indexadas (corte `30/11`, bajando desde `457` el `16/11`: `139` rastreadas sin indexar, `91` descubiertas sin indexar, `27` `noindex`). **`0` enlaces externos** (`15` internos solo a `/`). Crawl Stats 90d (`2.680` pet., `284 ms` medio): `robots.txt unavailable: 6%` histórico (`0` errores 5xx recientes en Caddy). Ventana `2026-11-12..12-05`: `202` clics / `366` impr (`1` clic / `12` impr en `Nov 30–Dec 6`). Inspección `09:15Z`: `1/24` KEEP `PASS` (`/`) y `1/11` `PRUNED_NOINDEX` ya en `BLOCKED_BY_META_TAG` (`/trabajo/autonomos-cambio-base-cotizacion-2027`). | Supresión algorítmica a nivel de dominio + autoridad externa nula (`0` backlinks). La etiqueta `noindex` ya empieza a surtir efecto en el re-rastreo, pero Googlebot rastreó poco (`170` peticiones desde 23-nov frente a `2.286` de Bingbot). |
| **Bing Webmaster Tools (`https://rutatramite.com/`)** | `349` indexadas (`0` errores). Rendimiento 3M (`Sep 7–Dec 4`): **`433` clics, `20.9K` impresiones (`2,07%` CTR)**. **AI Performance (BETA, 3M): `7.2K` citas en Copilot y socios** (`190–396` citas/día y `29–45` páginas citadas/día desde el 23-nov). `1` dominio referente (`https://avite.org`). Sitemaps congelados en `11/16/2026` (`191`/`49`). API key local (`apikey.txt`) devolvió `HTTP 400 ErrorCode 3 InvalidApiKey`. `12` avisos `Title too long` ya corregidos en despliegue de hoy. | **Tracción real en Bing + Copilot/AI** pese a tener los sitemaps desfasados de noviembre. Es el canal de demanda inmediata mientras Google reevalúa el dominio. |
| **Logs reales de Caddy VPS (`2026-11-23..12-06`)** | Referencias HTTP `200` limpias en HTML: **Bing `40`**, **DuckDuckGo `16`**, **Yahoo `16`**, Google `8` (`1` última semana), Ecosia `2`, Qwant `1`, **ChatGPT HTML `3`** (+`103` fetch de `/manifest.webmanifest`), **Perplexity `1`**, **YouTube real `0`** (los `86` hits `?utm_source=youtube` fueron bots/escáneres automáticos como `Google-Safety`, `AHC/2.1`, `um-LN/1.0`, `Mediatoolkitbot`, `curl`). Bots IA: `Amazonbot` `1.581`, `OAI-SearchBot` `1.376`, `ChatGPT-User` `736`, `PerplexityBot` `457`. `/robots.txt`: `3.233` HTTP `200`, `85` `301`, `0` 5xx. | La atribución actual confirma que el 88 % del tráfico buscador limpio no-bot proviene de Bing/DDG/Yahoo y asistentes IA, mientras que los Shorts de YouTube hoy no transfieren clics web. |
| **YouTube Studio (`@rutatramitebot`)** | 28d (`Nov 8–Dec 5`): **`20.3K` vistas**, `7.5K` engaged, `45,8 h` reproducción, `36` suscriptores (`+9`). Retención Shorts: `40,0%` se quedó / `60,0%` deslizó. Fuentes: `86,5%` Shorts feed, `12,1%` Búsqueda YouTube. Fidelidad: `88,0%` nuevos, `12,0%` ocasionales, **`0,0%` habituales**. Audiencia: **`75,8%` tiene `55+` años (`45,0%` `65+`, `30,8%` `55–64`)**, `77,7%` España, `87,4%` móvil, **`97,6%` ve sin subtítulos CC**. | Audiencia senior perfecta para `/mayores/descuentos` y `/trabajo/como-pedir-la-jubilacion`, pero el formato exclusivo Short + falta de enlace clicable en Shorts impide convertir visualizaciones en sesiones web. |
| **Despliegue de hoy (`hqxx24bRO67Zb12G6rbfA`)** | Release `/srv/tenants/slot2/releases/20261206T194120Z`. `audit_site.py`: `sitemap_count: 135`, **`broken_link_targets: 0`** (eliminado el 404 de `/cdn-cgi/l/email-protection`), `linked_pages_outside_sitemap: 1009 -> 53`. Lighthouse headless: Performance `100` (salvo `/mayores/descuentos` móvil `96`), Accessibility `96–100`, Best Practices `100`, SEO `100`, Agentic Browsing `100`, CLS `0`, LCP `0,3–1,3 s`. `visionsetil.com` HTTP `200`. | Base técnica sobresaliente: cero deuda de rastreo, cero enlaces rotos, velocidad/CWV excelentes y `33` fuentes oficiales visibles en `/mayores/descuentos`. |

---

## 2. Auditoría de MCPs y Google Skills oficiales

- **MCP activo instalado (`chrome-devtools`):** instalado `chrome-devtools-mcp@1.15.0` mediante `t3_mcp_server_update` con `--autoConnect --no-usage-statistics`. Permitió auditar GSC Web UI, Bing Webmaster Tools (incluido AI Performance y SEO Reports) y YouTube Studio en el navegador autenticado del usuario.
- **Decisión de seguridad sobre MCPs adicionales:** tras revisar opciones del ecosistema (`@digestseo/mcp-gsc`, `bing-webmaster-tools-mcp`), se descarta instalar paquetes npm de terceros no verificados sobre `~/.grok/secrets/`: los scripts propios auditables ([audit_search_console.py](file:///C:/Users/Mariano/CI/rutatramite/scripts/audit_search_console.py), [submit_search.py](file:///C:/Users/Mariano/CI/rutatramite/scripts/submit_search.py), [domain_recovery_snapshot.py](file:///C:/Users/Mariano/CI/rutatramite/scripts/domain_recovery_snapshot.py)) junto a `chrome-devtools` MCP y Lighthouse CLI cubren el 100 % del flujo sin exponer tokens OAuth ni claves API.
- **Skills oficiales (`google/skills` y `.agents/skills/`):** consultado el catálogo oficial (`226` skills vía `finding-google-skills`) y las 5 skills instaladas en `.agents/skills/` (`google-analytics-data-api-basics`, `google-ads-api-quickstart`, `cloud-run-basics`, `developing-genkit-js`, `google-cloud-storage-basics`). Se mantiene deliberadamente la arquitectura sin Google Analytics ni cookies en el frontend (medición exclusiva agregada en `/api/metricas` y logs de Caddy) y AdSense pausado hasta superar la recuperación del dominio.

---

## 3. Eje A — Plan de Recuperación del Dominio (Semanas 1–12)

### A.1 Higiene de rastreo e indexación (Semanas 1–2)
1. **Bing Webmaster Tools (acción manual de 2 clics hoy):** entrar en *Sitemaps* (`https://rutatramite.com/`) y reenviar `https://rutatramite.com/sitemap.xml` (`135` URLs) y `https://rutatramite.com/sitemap-fuertes.xml` (`45` URLs) para sustituir el estado de `11/16/2026` (`191`/`49`), y regenerar la API Key en *Settings → API Access* guardándola en `~/.grok/secrets/bing/apikey.txt` (sin imprimirla en logs ni subirla a Git).
2. **Seguimiento semanal automatizado en GSC y puerta:** ejecutar semanalmente el seguimiento de inspección y comparar con:
   ```powershell
   python scripts/domain_recovery_snapshot.py --output docs/domain-recovery-snapshot-latest.json
   ```
   Objetivo semanas 2–6: que las `11+` URLs de muestreo `PRUNED_NOINDEX` pasen de *"Rastreada: actualmente sin indexar"* a `BLOCKED_BY_META_TAG`, que las alertas `robots.txt` bajen a `0%` en Crawl Stats y que Googlebot incremente el rastreo de las `45` URLs en `sitemap-fuertes.xml`.
3. **Pulido menor de accesibilidad observado en Lighthouse (`96 -> 100`):** en un futuro sprint puntual tras consolidar despliegue, revisar `color-contrast` en `/`, `label-content-name-mismatch` en buscador y `link-in-text-block` en `/trabajo/como-pedir-la-jubilacion`.

### A.2 Construcción de autoridad y backlinks reales en España (`0 -> 10–25` dominios en 12 semanas)
Con `0` enlaces externos en GSC (`1` en Bing: `avite.org`), Google carece de señales externas de confianza YMYL. El plan prohíbe granjas de enlaces, reseñas inventadas o spam automatizado; se basa únicamente en **activos ya publicados y citables**:
- **Activos estrella para difusión institucional:**
  1. [Descuentos para jubilados y mayores (JSON/CSV)](file:///C:/Users/Mariano/CI/rutatramite/src/app/mayores/descuentos/page.tsx): `/mayores/descuentos` + `/datos/descuentos-mayores.json` (`43` ayudas verificadas) + `/datos/descuentos-mayores.csv` + comprobador del Bono Social PVPC.
  2. [Padrón municipal abierto (JSON/CSV)](file:///C:/Users/Mariano/CI/rutatramite/src/app/recursos/padron-municipal/page.tsx): `/recursos/padron-municipal` + `/datos/padron-municipal.json` / `.csv`.
  3. [Calculadora de Jubilación 2027 (LGSS BOE)](file:///C:/Users/Mariano/CI/rutatramite/src/components/trabajo/CalculadoraJubilacion.tsx): `/trabajo/como-pedir-la-jubilacion#calculadora`.
- **Destinatarios concretos en España (30 contactos manuales verificados/mes, 0 envíos masivos):**
  - **Semanas 2–5 (vertical Senior / Mayores):** asociaciones provinciales de jubilados y pensionistas (UDP, CEOMA, federaciones locales), aulas de mayores, bibliotecas públicas municipales con boletines de recursos digitales y oficinas municipales de información al consumidor (OMIC) — compartiendo los archivos abiertos CSV/JSON y el buscador sin registro ni cookies.
  - **Semanas 5–9 (vertical Vivienda / Padrón / Extranjería):** ONG de acogida vecinal, federaciones de asociaciones de vecinos, plataformas de inquilinos y portales cívicos de datos abiertos (`datos.gob.es` / directorios universitarios de trabajo social) — referenciando el dataset de padrón municipal y formularios oficiales en PDF.
  - **Semanas 9–12 (prensa local / consumo):** notas breves basadas en datos verificables del BOE/INE (por ejemplo caducidad del `31-12-2026` del Bono Social reforzado en `/mayores/descuentos/cambios` y escalón 2027 de jubilación) enviadas a secciones locales/consumo cuando exista ángulo informativo real.

### A.3 Tracción inmediata en canales activos (Bing/AI + YouTube 16:9 55+)
1. **Bing + Copilot/AI (`7.2K` citas en 3M):** con los títulos ya acortados `<= 60` caracteres, las `33` fuentes oficiales visibles en `/mayores/descuentos` y `llms.txt` alineado con las `135` URLs KEEP, mantener frescas las fechas de revisión real cuando cambien normas (próximo hito crítico: **`31-12-2026`** en Bono Social Eléctrico, complemento PNC y Abono +65 Madrid) y monitorizar menciones en citas de Copilot.
2. **YouTube (`@rutatramitebot`) orientado a tráfico web real (de `0` visitas reales a tráfico medible):**
   - **Problema actual:** los Shorts tienen `86,5%` de las impresiones y **no permiten enlaces clicables salientes**, dejando `0` referencias reales de YouTube en Caddy.
   - **Solución ya construida en `scripts/video/v3/` ([pilotos-pensiones-2027.mjs](file:///C:/Users/Mariano/CI/rutatramite/scripts/video/v3/pilotos-pensiones-2027.mjs)):** usar **vídeos largos 16:9** (`long-jubilacion-2027-guia`, `245,1 s`, `1920x1080`, capítulos + subtítulos quemados ASS + SRT para el `97,6%` de audiencia `55+` que ve sin CC) que sí incluyen enlaces UTM clicables en descripción y comentario fijado hacia `/trabajo/como-pedir-la-jubilacion`, usando los Shorts (`short-jubilacion-3-meses-2027`, `40,8 s`) vinculados vía `Vídeo relacionado` al vídeo largo.
   - **Cadencia:** subir los 2 pilotos ya renderizados en `tmp/videos-v3/`, publicar 2 vídeos largos 16:9 + 2 Shorts vinculados por semana sobre: (1) Jubilación 2027 (listo), (2) Bono Social Eléctrico 42,5 % / 57,5 % antes del `31-12-2026`, (3) Renfe Tarjeta Dorada / Abono +65 / Imserso (`50 €`), (4) Pensión No Contributiva y complemento de alquiler (`525 €`).

### A.4 Retención sin cookies (`AlertCaptureBox` + WhatsApp + RSS)
- [AlertCaptureBox](file:///C:/Users/Mariano/CI/rutatramite/src/components/conversion/AlertCaptureBox.tsx) ya está integrado y preparado para mostrar automáticamente el enlace al **Canal oficial de WhatsApp de RutaTrámite** en cuanto se configure `NEXT_PUBLIC_WHATSAPP_CHANNEL_URL=https://whatsapp.com/channel/...` en el build, manteniendo `0` cookies y `0` PII junto a `/feed.xml` y `/mayores/descuentos/cambios`.

---

## 4. Eje B — Plan de Monetización Ética por Puertas Cuantitativas (`Gate 0 → Gate 3`)

Ninguna monetización comercial se activa por fecha fija: solo al desbloquear los umbrales auditables mediante [domain_recovery_snapshot.py](file:///C:/Users/Mariano/CI/rutatramite/scripts/domain_recovery_snapshot.py).

| Puerta | Estado hoy (`2026-12-06`) | Criterios objetivos de entrada | Canal / Superficie | Salvaguardas YMYL y de código |
| --- | --- | --- | --- | --- |
| **Gate 0 — Recuperación limpia** | **ACTIVO** | Dominio en limpieza Opción A (`keep_pass < 50`, `referring_domains < 5`) | `0 €` comercial en web | AdSense comentado en `layout.tsx`; `PARTNER_CONFIGS` en `enabled: false` en [partners.ts](file:///C:/Users/Mariano/CI/rutatramite/src/lib/monetization/partners.ts); cero bloques comerciales visibles. |
| **Gate 1 — YouTube Partner Program (YPP)** | En progreso (`36 / 500` subs, `45,8 / 3.000 h`) | Nivel 1: `>= 500` subs + `>= 3.000 h` vistas válidas (12m). Nivel 2 ads: `>= 1.000` subs + `>= 4.000 h` | Canal `@rutatramitebot` (16:9 + Shorts vinculados) | No carga ningún script de anuncios en `rutatramite.com`; mantiene CWV `100` en la web mientras monetiza la audiencia senior en YouTube. |
| **Gate 2 — Colaboraciones reguladas (`rel="sponsored"`)** | **CERRADO** (`active_partners_count: 0`) | 1) `>= 50` páginas KEEP `PASS` en GSC; 2) tendencia positiva 4 semanas en clics/impresiones; 3) `>= 5` dominios referentes reales distintos; 4) **acuerdo escrito firmado con URL destino oficial verificada** | [PartnerHelpCard](file:///C:/Users/Mariano/CI/rutatramite/src/components/conversion/PartnerHelpCard.tsx) por categoría (`energia`, `gestoria`, `seguros-senior`) | El trámite oficial gratuito siempre aparece primero; etiqueta obligatoria `"Colaboración independiente · El trámite oficial arriba es gratuito"`, `rel="sponsored noopener noreferrer"`, nunca en trámites vulnerables, y actualización obligatoria de `/quienes-somos` y `/aviso-legal` el mismo día de activación. Especialmente en `energia`: solo mostrar si el usuario no cumple requisitos de Bono Social PVPC. |
| **Gate 3 — Display ligero / AdSense selectivo** | **CERRADO** (AdSense pausado) | 1) `>= 10.000` visitas orgánicas limpias/mes sostenidas durante `60` días; 2) `CWV` en verde (`CLS <= 0,05`, `LCP <= 2,0 s`); 3) cero advertencias técnicas (`data-nscript`, etc.) | Reactivación controlada sin auto-ads intrusivos (slots fijos con `min-height`) | Prohibido en rutas sensibles (`sin-hogar`, exclusión social, violencia de género, procesos electorales de voto) y monitorizado para no reintroducir degradación algorítmica ni regresión en `CLS`/`INP`. |

---

## 5. Calendario de revisión y responsabilidades

1. **Semana actual (`2026-12-06` – `2026-12-14`):**
   - Renovar manualmente el VPS OVH (`vps-79f9a09d.vps.ovh.net`) **antes del `2026-12-15`**.
   - Reenviar `sitemap.xml` (`135`) y `sitemap-fuertes.xml` (`45`) en Bing Webmaster Tools UI y regenerar su API key.
   - Revisar la rama `release/2026-12-06-opcion-a-v2` y autorizar `git push` cuando corresponda.
   - Crear el Canal de WhatsApp de RutaTrámite (opcional recomendado antes del `31-12-2026`) y subir manualmente los 2 pilotos v3 en `tmp/videos-v3/`.
2. **Cada domingo (`scripts/domain_recovery_snapshot.py` + `audit_search_console.py`):** registrar evolución de `PRUNED_NOINDEX -> BLOCKED_BY_META_TAG`, páginas `KEEP` `PASS`, citas Copilot/Bing y visitas limpias de Caddy sin PII, sin abrir `Gate 2` ni `Gate 3` antes de cumplir sus puertas.
