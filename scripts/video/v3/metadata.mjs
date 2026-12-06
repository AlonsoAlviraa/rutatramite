// Validación SEO/UTM obligatoria y generación de metadatos para YouTube (v3).
// Exige que toda ruta CTA exista en sitemap_keep de consolidacion-20261110.json.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FORMAT_PROFILES } from "./format.mjs";

const RAIZ = fileURLToPath(new URL("../../../", import.meta.url));
const CONSOLIDACION_PATH = path.join(RAIZ, "src", "lib", "seo", "consolidacion-20261110.json");
const UTM_CAMPAIGN_RE = /^[a-z0-9-]+$/;
const UTM_CAMPAIGN_MAX_LEN = 40;

/**
 * Normaliza una ruta interna del sitio manteniendo "/" y eliminando "/" final en subrutas.
 */
export function normalizeSitePath(rawPath) {
  if (typeof rawPath !== "string") return "";
  const trimmed = rawPath.trim();
  if (!trimmed) return "";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withSlash.length > 1 ? withSlash.replace(/\/+$/, "") : "/";
}

/**
 * Carga el conjunto de rutas permitidas (`sitemap_keep`) desde consolidacion-20261110.json.
 */
export function loadSitemapKeep(jsonPath = CONSOLIDACION_PATH) {
  const raw = readFileSync(jsonPath, "utf8");
  const parsed = JSON.parse(raw);
  const keep = parsed?.sitemap_keep;
  if (!Array.isArray(keep) || keep.length === 0) {
    throw new Error(`No se encontró sitemap_keep válido en ${jsonPath}`);
  }
  return new Set(keep.map(normalizeSitePath));
}

/**
 * Valida la especificación de vídeo frente a las reglas editoriales, de formato y SEO/UTM.
 * Lanza Error si incumple cualquier requisito obligatorio.
 */
export function validateVideoSpec(spec, sitemapKeepSet = loadSitemapKeep()) {
  if (!spec || typeof spec !== "object") {
    throw new Error("La especificación de vídeo debe ser un objeto.");
  }
  if (typeof spec.id !== "string" || !spec.id.trim()) {
    throw new Error("Falta spec.id.");
  }
  if (!spec.format || !(spec.format in FORMAT_PROFILES)) {
    throw new Error(
      `[${spec.id}] Formato inválido "${spec.format}". Permitidos: ${Object.keys(FORMAT_PROFILES).join(", ")}.`,
    );
  }

  const ctaPath = normalizeSitePath(spec.cta?.path);
  if (!ctaPath) {
    throw new Error(`[${spec.id}] Falta spec.cta.path.`);
  }
  const keepSet = sitemapKeepSet instanceof Set ? sitemapKeepSet : new Set(sitemapKeepSet || []);
  if (!keepSet.has(ctaPath)) {
    throw new Error(
      `[${spec.id}] La ruta CTA "${ctaPath}" no está en sitemap_keep de consolidacion-20261110.json.`,
    );
  }

  if (typeof spec.utmCampaign !== "string" || !spec.utmCampaign) {
    throw new Error(`[${spec.id}] Falta spec.utmCampaign.`);
  }
  if (!UTM_CAMPAIGN_RE.test(spec.utmCampaign)) {
    throw new Error(
      `[${spec.id}] utmCampaign "${spec.utmCampaign}" debe cumplir ${UTM_CAMPAIGN_RE}.`,
    );
  }
  if (spec.utmCampaign.length > UTM_CAMPAIGN_MAX_LEN) {
    throw new Error(
      `[${spec.id}] utmCampaign "${spec.utmCampaign}" supera ${UTM_CAMPAIGN_MAX_LEN} caracteres (${spec.utmCampaign.length}).`,
    );
  }

  if (!Array.isArray(spec.slides) || spec.slides.length === 0) {
    throw new Error(`[${spec.id}] spec.slides debe contener al menos una diapositiva.`);
  }
  spec.slides.forEach((slide, idx) => {
    if (!slide || typeof slide.voz !== "string" || !slide.voz.trim()) {
      throw new Error(`[${spec.id}] La diapositiva #${idx + 1} no tiene campo "voz" no vacío.`);
    }
  });

  const lastSlide = spec.slides[spec.slides.length - 1];
  if (lastSlide.tipo !== "cta") {
    throw new Error(
      `[${spec.id}] La última diapositiva debe ser tipo "cta" (recibido "${lastSlide.tipo}").`,
    );
  }
  if (!lastSlide.voz.toLowerCase().includes("rutatramite.com")) {
    throw new Error(
      `[${spec.id}] La locución de la diapositiva CTA final debe mencionar "rutatramite.com".`,
    );
  }

  return true;
}

/**
 * Construye la URL canónica con parámetros UTM para YouTube.
 */
export function buildUtmUrl(spec) {
  const ctaPath = normalizeSitePath(spec.cta?.path);
  const medium = spec.format === "short_9x16" ? "shorts" : "video";
  return `https://rutatramite.com${ctaPath}?utm_source=youtube&utm_medium=${medium}&utm_campaign=${spec.utmCampaign}&utm_content=${spec.id}`;
}

/**
 * Formatea segundos en marca temporal de capítulo YouTube (`MM:SS` o `H:MM:SS`).
 */
export function formatChapterTimestamp(totalSec) {
  const clamped = Math.max(0, Math.floor(totalSec));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  const pad2 = (n) => String(n).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${pad2(minutes)}:${pad2(seconds)}`;
  }
  return `${pad2(minutes)}:${pad2(seconds)}`;
}

/**
 * Calcula los capítulos a partir de las diapositivas y sus duraciones reales en segundos.
 * Agrupa diapositivas consecutivas con el mismo título de capítulo (`slide.chapter || slide.titulo`).
 */
export function computeChapters(spec, segmentDurations) {
  const durations = Array.isArray(segmentDurations) ? segmentDurations : [];
  const chapters = [];
  let cursor = 0;

  spec.slides.forEach((slide, idx) => {
    const label = (slide.chapter || slide.titulo || slide.kicker || `Parte ${idx + 1}`).trim();
    const prev = chapters[chapters.length - 1];
    if (!prev || prev.label !== label) {
      chapters.push({
        index: chapters.length + 1,
        startSec: idx === 0 ? 0 : cursor,
        timestamp: formatChapterTimestamp(idx === 0 ? 0 : cursor),
        label,
      });
    }
    const segDur = Number(durations[idx] ?? slide.dur ?? 4);
    cursor += Number.isFinite(segDur) && segDur > 0 ? segDur : 4;
  });

  if (chapters.length > 0) {
    chapters[0].startSec = 0;
    chapters[0].timestamp = "00:00";
  }
  return chapters;
}

function yamlScalar(value) {
  if (value === null || value === undefined) return "null";
  return JSON.stringify(String(value));
}

function serializeUploadMetaYaml(meta) {
  const lines = [
    `id: ${yamlScalar(meta.id)}`,
    `format: ${yamlScalar(meta.format)}`,
    `title: ${yamlScalar(meta.title)}`,
    `guide: ${yamlScalar(meta.guide)}`,
    `utm_source: ${yamlScalar(meta.utm_source)}`,
    `utm_medium: ${yamlScalar(meta.utm_medium)}`,
    `utm_campaign: ${yamlScalar(meta.utm_campaign)}`,
    `utm_content: ${yamlScalar(meta.utm_content)}`,
    `utm_url: ${yamlScalar(meta.utm_url)}`,
    `related_video_id: ${meta.related_video_id ? yamlScalar(meta.related_video_id) : "null"}`,
  ];
  if (Array.isArray(meta.sources) && meta.sources.length > 0) {
    lines.push("sources:");
    for (const src of meta.sources) {
      if (typeof src === "string") {
        lines.push(`  - label: ${yamlScalar(src)}`);
      } else {
        lines.push(`  - label: ${yamlScalar(src.label ?? "")}`);
        if (src.href) {
          lines.push(`    href: ${yamlScalar(src.href)}`);
        }
      }
    }
  } else {
    lines.push("sources: []");
  }
  return `${lines.join("\n")}\n`;
}

/**
 * Genera descripción de YouTube, comentario fijado, YAML para vault/_scripts/shorts.py y capítulos.
 */
export function buildArtifacts(spec, segmentDurations = []) {
  const utmUrl = buildUtmUrl(spec);
  const ctaPath = normalizeSitePath(spec.cta.path);
  const utmMedium = spec.format === "short_9x16" ? "shorts" : "video";
  const chapters = computeChapters(spec, segmentDurations);

  const leadLines = Array.isArray(spec.descriptionLead) && spec.descriptionLead.length >= 2
    ? spec.descriptionLead.slice(0, 2)
    : [
        spec.title,
        `Guía paso a paso con cifras oficiales del BOE y enlaces directos a la sede electrónica.`,
      ];

  const sourceLines = (spec.sources || []).map((s) =>
    typeof s === "string" ? `- ${s}` : `- ${s.label}: ${s.href}`,
  );
  const hashtagLine = (spec.hashtags || [])
    .map((tag) => (tag.startsWith("#") ? tag : `#${tag}`))
    .join(" ");

  const independenceNote =
    "Nota de independencia: RutaTrámite es una guía ciudadana independiente. No somos la Seguridad Social ni un organismo oficial; en tu caso concreto resuelve el INSS.";

  let descriptionParts;
  if (spec.format === "short_9x16") {
    const relatedNote =
      spec.relatedVideoNote ||
      (spec.relatedVideoId
        ? `Vídeo largo relacionado (${spec.relatedVideoId}): explicación completa paso a paso en nuestro canal.`
        : "Consulta la guía completa paso a paso en nuestro canal.");

    descriptionParts = [
      leadLines[0],
      leadLines[1],
      "",
      `Guía oficial y simulador: ${utmUrl}`,
      "Si el enlace no es clicable, busca rutatramite.com",
      relatedNote,
    ];
  } else {
    const chapterLines = chapters.map((ch) => `${ch.timestamp} ${ch.label}`);
    descriptionParts = [
      leadLines[0],
      leadLines[1],
      "",
      `Guía completa y enlaces oficiales: ${utmUrl}`,
      "",
      "Capítulos:",
      ...chapterLines,
    ];
  }

  if (sourceLines.length > 0) {
    descriptionParts.push("", "Fuentes oficiales (BOE y Seguridad Social):", ...sourceLines);
  }
  descriptionParts.push("", independenceNote);
  if (hashtagLine) {
    descriptionParts.push("", hashtagLine);
  }
  const description = `${descriptionParts.join("\n")}\n`;

  const pinnedComment =
    spec.format === "short_9x16"
      ? `Aquí tienes la guía gratuita con el calendario de edades, la ventana de ±3 meses y el enlace directo al simulador de Tu Seguridad Social:\n${utmUrl}\nSi no puedes pulsar el enlace en Shorts, busca rutatramite.com (${ctaPath}).`
      : `Guía completa con el simulador oficial, el cuadro de edades de la DT 7.ª de la LGSS y cómo pedir la jubilación paso a paso:\n${utmUrl}\n¿Dudas con tu edad de jubilación o tus años cotizados? Déjalas en comentarios (no sustituimos al INSS).`;

  const uploadMetaYaml = serializeUploadMetaYaml({
    id: spec.id,
    format: spec.format,
    title: spec.title,
    guide: `https://rutatramite.com${ctaPath}`,
    utm_source: "youtube",
    utm_medium: utmMedium,
    utm_campaign: spec.utmCampaign,
    utm_content: spec.id,
    utm_url: utmUrl,
    related_video_id: spec.relatedVideoId || null,
    sources: spec.sources || [],
  });

  return {
    utmUrl,
    description,
    pinnedComment,
    uploadMetaYaml,
    chapters,
  };
}
