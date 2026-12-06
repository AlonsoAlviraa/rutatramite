// Renderizador de vídeo v3 de RutaTrámite (9:16 Shorts + 16:9 YouTube largo).
// Pipeline:
//   1. Validación obligatoria SEO/UTM (validateVideoSpec contra sitemap_keep)
//   2. Locución por diapositiva con edge-tts (es-ES-AlvaroNeural, -5%) + respiro +0.4s
//   3. Subtítulos duales (.srt para YouTube Studio y .ass estilado Public Sans Bold)
//   4. Captura PNG de diapositivas en Playwright Chromium con zonas seguras 55+
//   5. Montaje ffmpeg H.264 (-crf 20, yuv420p, +faststart) + AAC 192k 48kHz loudnorm
//   6. Exportación de description.txt, pinned-comment.txt y upload-meta.yml

import { execFile as execFileCb } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { getFormatProfile } from "./format.mjs";
import { buildArtifacts, loadSitemapKeep, normalizeSitePath, validateVideoSpec } from "./metadata.mjs";
import { generateSubtitleFiles } from "./subtitles.mjs";
import { synthesizeVideoAudio } from "./tts.mjs";
import { PILOTOS_PENSIONES_2027 } from "./pilotos-pensiones-2027.mjs";

const execFile = promisify(execFileCb);
const RAIZ = fileURLToPath(new URL("../../../", import.meta.url));
const OUT_DIR_DEFAULT = path.join(RAIZ, "tmp", "videos-v3");

const FONTS_LINK = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,600;6..72,700&family=Public+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
`;

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function withEmphasis(text, phrases = []) {
  let out = escapeHtml(text);
  for (const phrase of phrases) {
    const escaped = escapeHtml(phrase).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(escaped), (m) => `<span class="em">${m}</span>`);
  }
  return out;
}

function buildBaseCss(profile) {
  const isShort = profile.id === "short_9x16";
  const padTop = profile.safeZone.top;
  const padRight = profile.safeZone.right;
  const padLeft = profile.safeZone.left;
  // Reserva espacio inferior para la zona segura + píldora de subtítulos quemados
  const padBottom = isShort ? 660 : 250;

  return `
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: ${profile.width}px;
      height: ${profile.height}px;
      overflow: hidden;
    }
    body {
      font-family: "Public Sans", "Segoe UI", Arial, sans-serif;
      color: #252B26;
      background: #FFFFFF;
      -webkit-font-smoothing: antialiased;
    }
    .serif { font-family: "Newsreader", Georgia, "Times New Roman", serif; }
    .frame {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: ${padTop}px ${padRight}px ${padBottom}px ${padLeft}px;
      background: #FFFFFF;
    }
    .frame > * { min-width: 0; max-width: 100%; }
    .topbar {
      display: flex;
      flex-direction: column;
      gap: ${isShort ? 16 : 14}px;
    }
    .cab {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      font-size: ${isShort ? 30 : 28}px;
      font-weight: 700;
      color: #1B4332;
      letter-spacing: -0.3px;
    }
    .brand-dot {
      width: ${isShort ? 18 : 16}px;
      height: ${isShort ? 18 : 16}px;
      border-radius: 50%;
      background: #2D6A4F;
      flex: none;
    }
    .meta-right {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: ${isShort ? 26 : 24}px;
      font-weight: 600;
      color: #4A544C;
      white-space: nowrap;
    }
    .progress-track {
      width: 100%;
      height: ${isShort ? 10 : 8}px;
      background: #E5EDE7;
      border-radius: 999px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      background: #2D6A4F;
      border-radius: 999px;
    }
    .chapter-row {
      margin-top: ${isShort ? 28 : 24}px;
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .chapter-label {
      display: inline-block;
      padding: ${isShort ? "10px 20px" : "8px 18px"};
      border-radius: 6px;
      background: #E9F1ED;
      color: #1B4332;
      font-size: ${isShort ? 26 : 24}px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }
    .kicker {
      font-size: ${isShort ? 28 : 26}px;
      font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: #2D6A4F;
    }
    .main-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: 0;
      padding: ${isShort ? "24px 0" : "18px 0"};
    }
    .cifra-pill {
      display: inline-block;
      align-self: flex-start;
      margin-bottom: ${isShort ? 22 : 18}px;
      padding: ${isShort ? "14px 26px" : "12px 24px"};
      border-radius: 8px;
      background: #1B4332;
      color: #FFFFFF;
      font-size: ${isShort ? 44 : 46}px;
      font-weight: 800;
      letter-spacing: -0.5px;
      font-variant-numeric: tabular-nums;
    }
    .headline {
      font-weight: 700;
      font-size: ${isShort ? 78 : 74}px;
      line-height: 1.08;
      letter-spacing: -1px;
      color: #1B4332;
    }
    .headline .em { color: #B44A1F; }
    .titulo {
      font-weight: 700;
      font-size: ${isShort ? 62 : 58}px;
      line-height: 1.12;
      letter-spacing: -0.5px;
      color: #1B4332;
    }
    .titulo .em { color: #2D6A4F; }
    .cuerpo {
      margin-top: ${isShort ? 26 : 20}px;
      font-size: ${isShort ? 38 : 34}px;
      line-height: 1.38;
      color: #252B26;
      font-weight: 500;
    }
    .puntos {
      margin-top: ${isShort ? 26 : 22}px;
      display: flex;
      flex-direction: column;
      gap: ${isShort ? 18 : 14}px;
      list-style: none;
    }
    .puntos li {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      padding: ${isShort ? "16px 20px" : "14px 22px"};
      background: #F3F6F4;
      border-left: 6px solid #2D6A4F;
      border-radius: 6px;
      font-size: ${isShort ? 34 : 30}px;
      line-height: 1.32;
      color: #252B26;
      font-weight: 600;
    }
    .step-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: ${isShort ? 44 : 40}px;
      height: ${isShort ? 44 : 40}px;
      border-radius: 50%;
      background: #1B4332;
      color: #FFFFFF;
      font-size: ${isShort ? 26 : 24}px;
      font-weight: 800;
      flex: none;
    }
    .tabla-grid {
      margin-top: ${isShort ? 24 : 20}px;
      display: grid;
      grid-template-columns: ${isShort ? "1fr" : "repeat(2, minmax(0, 1fr))"};
      gap: ${isShort ? 18 : 24}px;
    }
    .card {
      background: #F3F6F4;
      border: 2px solid #DEDFD5;
      border-radius: 10px;
      padding: ${isShort ? "24px 26px" : "26px 30px"};
    }
    .card.highlight {
      background: #E9F1ED;
      border-color: #2D6A4F;
    }
    .card-tag {
      font-size: ${isShort ? 24 : 22}px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #2D6A4F;
    }
    .card-val {
      margin-top: 10px;
      font-size: ${isShort ? 42 : 42}px;
      font-weight: 800;
      color: #1B4332;
      line-height: 1.15;
    }
    .card-desc {
      margin-top: 10px;
      font-size: ${isShort ? 32 : 28}px;
      line-height: 1.35;
      color: #252B26;
    }
    .nota-pie {
      margin-top: auto;
      padding-top: 18px;
      border-top: 2px solid #DEDFD5;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      font-size: ${isShort ? 25 : 23}px;
      color: #4A544C;
      font-weight: 600;
    }
  `;
}

/**
 * Genera el HTML autocontenido para una diapositiva en el perfil indicado.
 */
export function renderSlideHtml(spec, slide, slideIndex) {
  const profile = getFormatProfile(spec.format);
  const isShort = profile.id === "short_9x16";
  const total = spec.slides.length;
  const pct = Math.round(((slideIndex + 1) / total) * 100);
  const stepLabel = `${String(slideIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const ctaPath = normalizeSitePath(spec.cta?.path);

  if (slide.tipo === "cta") {
    const endScreenNote = isShort
      ? ""
      : `
        <div class="endscreen-zone">
          <div class="endscreen-badge">Pantalla final · últimos ${profile.endScreenSec} s</div>
          <div class="endscreen-title">Espacio reservado para tarjetas finales de YouTube</div>
          <div class="endscreen-cards">
            <div class="endscreen-slot">Vídeo recomendado</div>
            <div class="endscreen-slot">Suscripción / Lista</div>
          </div>
        </div>
      `;

    const ctaCss = `
      .frame {
        background: #1B4332;
        color: #FFFFFF;
      }
      .brand { color: #FFFFFF; }
      .brand-dot { background: #95D5B2; }
      .meta-right { color: #95D5B2; }
      .progress-track { background: rgba(255,255,255,0.2); }
      .progress-fill { background: #95D5B2; }
      .chapter-label { background: rgba(149,213,178,0.18); color: #95D5B2; }
      .cta-layout {
        flex: 1;
        display: ${isShort ? "flex" : "grid"};
        ${isShort ? "flex-direction: column; justify-content: center;" : "grid-template-columns: 1.25fr 0.85fr; align-items: center; gap: 40px;"}
        min-height: 0;
      }
      .cta-main {
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-width: 0;
      }
      .titulo {
        color: #FFFFFF;
        font-size: ${isShort ? 68 : 60}px;
      }
      .cuerpo {
        color: #E9F1ED;
        font-size: ${isShort ? 36 : 32}px;
      }
      .caja-url {
        margin-top: ${isShort ? 34 : 28}px;
        background: #F3F6F4;
        border-radius: 10px;
        padding: ${isShort ? "28px 30px" : "26px 32px"};
        border: 3px solid #95D5B2;
      }
      .caja-url .url-label {
        font-size: ${isShort ? 22 : 20}px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 2px;
        color: #2D6A4F;
      }
      .caja-url .ruta {
        margin-top: 8px;
        font-size: ${isShort ? 36 : 34}px;
        font-weight: 800;
        color: #1B4332;
        line-height: 1.22;
        word-break: break-word;
      }
      .endscreen-zone {
        border: 2px dashed rgba(149, 213, 178, 0.5);
        background: rgba(255, 255, 255, 0.05);
        border-radius: 14px;
        padding: 28px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        height: 430px;
        justify-content: center;
      }
      .endscreen-badge {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: #95D5B2;
      }
      .endscreen-title {
        font-size: 26px;
        font-weight: 600;
        color: rgba(255,255,255,0.88);
        line-height: 1.3;
      }
      .endscreen-cards {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
        margin-top: 8px;
      }
      .endscreen-slot {
        height: 170px;
        border-radius: 10px;
        border: 2px solid rgba(149, 213, 178, 0.35);
        background: rgba(255, 255, 255, 0.04);
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 12px;
        font-size: 22px;
        font-weight: 600;
        color: rgba(255,255,255,0.72);
      }
      .nota-pie {
        border-top-color: rgba(255,255,255,0.24);
        color: #95D5B2;
      }
    `;

    return `<!doctype html><html lang="es"><head><meta charset="utf-8">${FONTS_LINK}
      <title>${escapeHtml(spec.id)} CTA</title>
      <style>${buildBaseCss(profile)}${ctaCss}</style></head>
      <body>
        <div class="frame">
          <div class="topbar">
            <div class="cab">
              <div class="brand"><span class="brand-dot"></span>rutatramite.com</div>
              <div class="meta-right">Guía ciudadana independiente · ${stepLabel}</div>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          ${slide.chapter ? `<div class="chapter-row"><span class="chapter-label">${escapeHtml(slide.chapter)}</span></div>` : ""}
          <div class="cta-layout">
            <div class="cta-main">
              <h2 class="titulo serif">${withEmphasis(slide.titulo, slide.enfasis)}</h2>
              ${slide.cuerpo ? `<p class="cuerpo">${escapeHtml(slide.cuerpo)}</p>` : ""}
              <div class="caja-url">
                <div class="url-label">Guía gratuita y enlaces oficiales</div>
                <div class="ruta">rutatramite.com${escapeHtml(ctaPath)}</div>
              </div>
            </div>
            ${endScreenNote}
          </div>
          <div class="nota-pie">
            <span>${escapeHtml(slide.fuente || "Fuentes oficiales: BOE (LGSS) y Seguridad Social")}</span>
            <span>No somos la Seguridad Social</span>
          </div>
        </div>
      </body></html>`;
  }

  let bodyInner = "";
  if (slide.tipo === "hook") {
    bodyInner = `
      ${slide.cifra ? `<div class="cifra-pill">${escapeHtml(slide.cifra)}</div>` : ""}
      <h1 class="headline serif">${withEmphasis(slide.titulo, slide.enfasis)}</h1>
      ${slide.cuerpo ? `<p class="cuerpo">${escapeHtml(slide.cuerpo)}</p>` : ""}
    `;
  } else if (slide.tipo === "comparativa" && Array.isArray(slide.cards)) {
    bodyInner = `
      <h2 class="titulo serif">${withEmphasis(slide.titulo, slide.enfasis)}</h2>
      <div class="tabla-grid">
        ${slide.cards
          .map(
            (c) => `
          <div class="card${c.highlight ? " highlight" : ""}">
            <div class="card-tag">${escapeHtml(c.etiqueta)}</div>
            <div class="card-val">${escapeHtml(c.valor)}</div>
            ${c.detalle ? `<div class="card-desc">${escapeHtml(c.detalle)}</div>` : ""}
          </div>`,
          )
          .join("")}
      </div>
    `;
  } else if (slide.tipo === "pasos" && Array.isArray(slide.pasos)) {
    bodyInner = `
      <h2 class="titulo serif">${withEmphasis(slide.titulo, slide.enfasis)}</h2>
      <ul class="puntos">
        ${slide.pasos
          .map(
            (p, idx) => `
          <li><span class="step-num">${idx + 1}</span><span>${escapeHtml(p)}</span></li>`,
          )
          .join("")}
      </ul>
    `;
  } else {
    // "dato" o "texto"
    const puntosHtml = Array.isArray(slide.puntos) && slide.puntos.length > 0
      ? `<ul class="puntos">${slide.puntos.map((p) => `<li><span>${escapeHtml(p)}</span></li>`).join("")}</ul>`
      : "";
    bodyInner = `
      ${slide.cifra ? `<div class="cifra-pill">${escapeHtml(slide.cifra)}</div>` : ""}
      <h2 class="titulo serif">${withEmphasis(slide.titulo, slide.enfasis)}</h2>
      ${slide.cuerpo ? `<p class="cuerpo">${escapeHtml(slide.cuerpo)}</p>` : ""}
      ${puntosHtml}
    `;
  }

  return `<!doctype html><html lang="es"><head><meta charset="utf-8">${FONTS_LINK}
    <title>${escapeHtml(spec.id)} #${slideIndex + 1}</title>
    <style>${buildBaseCss(profile)}</style></head>
    <body>
      <div class="frame">
        <div class="topbar">
          <div class="cab">
            <div class="brand"><span class="brand-dot"></span>rutatramite.com</div>
            <div class="meta-right">Guía independiente · ${stepLabel}</div>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        ${
          slide.chapter || slide.kicker
            ? `<div class="chapter-row">${
                slide.chapter ? `<span class="chapter-label">${escapeHtml(slide.chapter)}</span>` : ""
              }${slide.kicker ? `<span class="kicker">${escapeHtml(slide.kicker)}</span>` : ""}</div>`
            : ""
        }
        <div class="main-body">
          ${bodyInner}
        </div>
        <div class="nota-pie">
          <span>${escapeHtml(slide.fuente || "Fuente: BOE / Seguridad Social")}</span>
          <span>Cifras oficiales verificadas</span>
        </div>
      </div>
    </body></html>`;
}

/**
 * Ajusta gradualmente la tipografía si alguna línea o bloque desborda su caja o alto seguro.
 */
export async function autoFitPage(page, profile) {
  await page.evaluate(
    ({ maxW, maxH }) => {
      const shrinkWidth = (el, minPx) => {
        let size = parseFloat(getComputedStyle(el).fontSize);
        while (el.scrollWidth > el.clientWidth + 1 && size > minPx) {
          size -= 2;
          el.style.fontSize = `${size}px`;
        }
      };
      document.querySelectorAll(".headline, .titulo, .cuerpo, .cifra-pill, .ruta, .card-val").forEach((el) =>
        shrinkWidth(el, 28),
      );

      let guard = 0;
      const frame = document.querySelector(".frame");
      while (
        (document.documentElement.scrollWidth > maxW ||
          document.body.scrollHeight > maxH ||
          (frame && frame.scrollHeight > frame.clientHeight + 1)) &&
        guard < 80
      ) {
        guard += 1;
        document.querySelectorAll(".headline, .titulo").forEach((el) => {
          const size = parseFloat(getComputedStyle(el).fontSize);
          if (size > 44) el.style.fontSize = `${size - 2}px`;
        });
        document.querySelectorAll(".cuerpo, .puntos li, .card-desc").forEach((el) => {
          const size = parseFloat(getComputedStyle(el).fontSize);
          if (size > 24) el.style.fontSize = `${size - 1}px`;
        });
      }
    },
    { maxW: profile.width, maxH: profile.height },
  );
}

async function captureSlides(page, spec, slidesDir) {
  const profile = getFormatProfile(spec.format);
  await mkdir(slidesDir, { recursive: true });
  const pngPaths = [];

  for (let i = 0; i < spec.slides.length; i++) {
    const html = renderSlideHtml(spec, spec.slides[i], i);
    await page.goto("data:text/html;charset=utf-8," + encodeURIComponent(html), {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    await autoFitPage(page, profile);
    await page.waitForTimeout(100);
    const pngPath = path.join(slidesDir, `slide-${String(i + 1).padStart(2, "0")}.png`);
    await page.screenshot({ path: pngPath, type: "png" });
    pngPaths.push(pngPath);
  }
  return pngPaths;
}

function escapeFilterPath(filePath) {
  return filePath.replace(/\\/g, "/").replace(/:/g, "\\:").replace(/'/g, "\\'");
}

async function composeMp4({ pngPaths, segments, audioPath, assPath, outMp4, profile, workDir }) {
  const concatLines = ["ffconcat version 1.0"];
  pngPaths.forEach((pngPath, idx) => {
    const safePath = pngPath.replace(/\\/g, "/").replace(/'/g, "'\\''");
    concatLines.push(`file '${safePath}'`);
    concatLines.push(`duration ${segments[idx].durationSec.toFixed(3)}`);
  });
  // ffconcat requiere repetir el último fotograma para respetar su duración final
  const lastSafe = pngPaths[pngPaths.length - 1].replace(/\\/g, "/").replace(/'/g, "'\\''");
  concatLines.push(`file '${lastSafe}'`);

  const concatTxtPath = path.join(workDir, "slides.ffconcat");
  await writeFile(concatTxtPath, `${concatLines.join("\n")}\n`, "utf8");

  const assEscaped = escapeFilterPath(assPath);
  const vf = `scale=${profile.width}:${profile.height}:flags=lanczos,fps=30,setsar=1,format=yuv420p,ass='${assEscaped}'`;
  const totalDur = segments.reduce((sum, s) => sum + s.durationSec, 0);

  await execFile(
    "ffmpeg",
    [
      "-y",
      "-f", "concat",
      "-safe", "0",
      "-i", concatTxtPath,
      "-i", audioPath,
      "-vf", vf,
      "-map", "0:v:0",
      "-map", "1:a:0",
      "-t", totalDur.toFixed(3),
      "-c:v", "libx264",
      "-crf", "20",
      "-preset", "medium",
      "-pix_fmt", "yuv420p",
      "-c:a", "copy",
      "-movflags", "+faststart",
      outMp4,
    ],
    { maxBuffer: 64 * 1024 * 1024 },
  );
}

async function probeMedia(mp4Path) {
  const { stdout } = await execFile("ffprobe", [
    "-v", "error",
    "-show_entries", "stream=index,codec_type,codec_name,width,height,sample_rate,channels:format=duration,size",
    "-of", "json",
    mp4Path,
  ]);
  return JSON.parse(stdout);
}

export async function launchChromiumBrowser() {
  try {
    return await chromium.launch();
  } catch (err) {
    for (const channel of ["chrome", "msedge"]) {
      try {
        return await chromium.launch({ channel });
      } catch {
        // continúa con el siguiente canal instalado en el sistema
      }
    }
    throw err;
  }
}

export async function renderVideoSpec(spec, outBaseDir, options = {}) {
  const sitemapKeep = options.sitemapKeep || loadSitemapKeep();
  validateVideoSpec(spec, sitemapKeep);

  const profile = getFormatProfile(spec.format);
  const videoOutDir = path.join(outBaseDir, spec.id);
  const workDir = path.join(videoOutDir, "_work");
  const slidesDir = path.join(workDir, "slides");
  const ttsDir = path.join(workDir, "tts");
  await mkdir(videoOutDir, { recursive: true });

  // 1. Locución TTS + normalización loudnorm
  const ttsResult = await synthesizeVideoAudio(spec.slides, ttsDir, {
    force: Boolean(options.forceTts),
  });
  const segmentDurations = ttsResult.segments.map((s) => s.durationSec);

  // 2. Subtítulos .srt y .ass
  const srtPath = path.join(videoOutDir, `${spec.id}.srt`);
  const assPath = path.join(videoOutDir, `${spec.id}.ass`);
  const subResult = await generateSubtitleFiles(
    ttsResult.segments,
    spec.format,
    srtPath,
    assPath,
    spec.title,
  );

  // 3. Metadatos YouTube + YAML
  const artifacts = buildArtifacts(spec, segmentDurations);
  await writeFile(path.join(videoOutDir, "description.txt"), artifacts.description, "utf8");
  await writeFile(path.join(videoOutDir, "pinned-comment.txt"), `${artifacts.pinnedComment}\n`, "utf8");
  await writeFile(path.join(videoOutDir, "upload-meta.yml"), artifacts.uploadMetaYaml, "utf8");

  // 4. Captura HTML → PNG con Playwright
  const browser = options.browser || (await launchChromiumBrowser());
  const ownBrowser = !options.browser;
  let pngPaths;
  try {
    const context = await browser.newContext({
      viewport: { width: profile.width, height: profile.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    pngPaths = await captureSlides(page, spec, slidesDir);
    await context.close();
  } finally {
    if (ownBrowser) {
      await browser.close();
    }
  }

  // 5. Composición final MP4
  const mp4Path = path.join(videoOutDir, `${spec.id}.mp4`);
  await composeMp4({
    pngPaths,
    segments: ttsResult.segments,
    audioPath: ttsResult.audioPath,
    assPath,
    outMp4: mp4Path,
    profile,
    workDir,
  });

  const probe = await probeMedia(mp4Path);
  const videoStream = probe.streams?.find((s) => s.codec_type === "video");
  const audioStream = probe.streams?.find((s) => s.codec_type === "audio");
  const durationSec = Number.parseFloat(probe.format?.duration || "0");

  if (!videoStream || !audioStream) {
    throw new Error(`[${spec.id}] El MP4 final carece de pista de vídeo o audio.`);
  }
  if (profile.maxDurationSec && durationSec > profile.maxDurationSec) {
    throw new Error(
      `[${spec.id}] Duración ${durationSec.toFixed(2)}s supera maxDurationSec (${profile.maxDurationSec}s).`,
    );
  }
  if (profile.minDurationSec && durationSec < profile.minDurationSec) {
    throw new Error(
      `[${spec.id}] Duración ${durationSec.toFixed(2)}s es inferior a minDurationSec (${profile.minDurationSec}s).`,
    );
  }

  return {
    id: spec.id,
    format: spec.format,
    outDir: videoOutDir,
    mp4Path,
    srtPath,
    assPath,
    durationSec,
    videoStream,
    audioStream,
    subtitleEventsCount: subResult.events.length,
    utmUrl: artifacts.utmUrl,
    chapters: artifacts.chapters,
  };
}

function parseCliArgs(argv) {
  const getArg = (names) => {
    for (const name of names) {
      const idx = argv.indexOf(name);
      if (idx !== -1 && argv[idx + 1]) return argv[idx + 1];
      const eq = argv.find((a) => a.startsWith(`${name}=`));
      if (eq) return eq.slice(name.length + 1);
    }
    return null;
  };
  const outArg = getArg(["--out", "--out-dir"]);
  const onlyArg = getArg(["--only"]);
  const forceTts = argv.includes("--force-tts");
  return {
    outDir: outArg ? path.resolve(RAIZ, outArg) : OUT_DIR_DEFAULT,
    only: onlyArg ? onlyArg.split(",").map((s) => s.trim()).filter(Boolean) : null,
    forceTts,
  };
}

async function main() {
  const { outDir, only, forceTts } = parseCliArgs(process.argv.slice(2));
  const sitemapKeep = loadSitemapKeep();
  const specs = only
    ? PILOTOS_PENSIONES_2027.filter((v) => only.includes(v.id))
    : PILOTOS_PENSIONES_2027;

  if (specs.length === 0) {
    throw new Error(`Ningún vídeo coincide con --only (${only?.join(",")}).`);
  }

  const browser = await launchChromiumBrowser();
  const summary = [];
  try {
    for (const spec of specs) {
      const res = await renderVideoSpec(spec, outDir, { browser, sitemapKeep, forceTts });
      summary.push(res);
      console.log(
        `✔ ${res.id} (${res.format}) — ${res.durationSec.toFixed(2)}s · ${res.videoStream.width}×${res.videoStream.height} ${res.videoStream.codec_name} + ${res.audioStream.codec_name} ${res.audioStream.sample_rate}Hz → ${res.mp4Path}`,
      );
    }
  } finally {
    await browser.close();
  }

  await writeFile(
    path.join(outDir, "render-summary-v3.json"),
    JSON.stringify({ generatedAt: new Date().toISOString(), videos: summary }, null, 2),
    "utf8",
  );
}

const isEntry =
  process.argv[1] &&
  import.meta.url === new URL(`file:///${path.resolve(process.argv[1]).replace(/\\/g, "/")}`).href;

if (isEntry) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
