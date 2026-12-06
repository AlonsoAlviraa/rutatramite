// Procesamiento de subtítulos VTT por diapositiva → eventos ajustados al perfil
// (<=30 chars/línea en 9:16, <=52 chars/línea en 16:9, máximo 2 líneas por evento)
// y exportación dual: .srt limpio para YouTube Studio y .ass con estilo de marca.

import { readFile, writeFile } from "node:fs/promises";
import { getFormatProfile } from "./format.mjs";

/**
 * Convierte una marca temporal `HH:MM:SS.mmm`, `HH:MM:SS,mmm` o `MM:SS.mmm` a segundos.
 */
export function parseTimestampSec(ts) {
  const clean = String(ts || "").trim().replace(",", ".");
  const parts = clean.split(":");
  if (parts.length === 2) {
    const mins = Number.parseInt(parts[0], 10);
    const secs = Number.parseFloat(parts[1]);
    return mins * 60 + secs;
  }
  if (parts.length === 3) {
    const hours = Number.parseInt(parts[0], 10);
    const mins = Number.parseInt(parts[1], 10);
    const secs = Number.parseFloat(parts[2]);
    return hours * 3600 + mins * 60 + secs;
  }
  throw new Error(`Marca temporal no válida: "${ts}"`);
}

/**
 * Parsea un archivo WebVTT (o SRT) en una lista de `{ startSec, endSec, text }`.
 */
export function parseVttCues(rawContent) {
  const normalized = String(rawContent || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const blocks = normalized.split(/\n{2,}/);
  const cues = [];

  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) continue;
    if (lines[0] === "WEBVTT" || lines[0].startsWith("NOTE")) continue;

    let timeIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeIdx === -1) continue;

    const [rawStart, rawEndPart] = lines[timeIdx].split("-->").map((s) => s.trim());
    const rawEnd = rawEndPart.split(/\s+/)[0];
    const startSec = parseTimestampSec(rawStart);
    const endSec = parseTimestampSec(rawEnd);

    const rawText = lines.slice(timeIdx + 1).join(" ");
    const cleanText = rawText
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanText || endSec <= startSec) continue;
    cues.push({ startSec, endSec, text: cleanText });
  }
  return cues;
}

/**
 * Envuelve un texto en líneas de longitud <= maxCharsPerLine sin cortar palabras
 * (salvo tokens individuales que superen el máximo).
 */
export function wrapLines(text, maxCharsPerLine) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const lines = [];
  let current = "";

  const pushWord = (word) => {
    if (word.length <= maxCharsPerLine) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxCharsPerLine) {
        current = `${current} ${word}`;
      } else {
        lines.push(current);
        current = word;
      }
      return;
    }

    // Token excepcional más largo que maxCharsPerLine: partirlo de forma segura
    if (current) {
      lines.push(current);
      current = "";
    }
    for (let i = 0; i < word.length; i += maxCharsPerLine) {
      const slice = word.slice(i, i + maxCharsPerLine);
      if (slice.length === maxCharsPerLine && i + maxCharsPerLine < word.length) {
        lines.push(slice);
      } else {
        current = slice;
      }
    }
  };

  for (const word of words) {
    pushWord(word);
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

/**
 * Divide un cue en uno o varios eventos con un máximo de `maxLines` líneas
 * (<= maxCharsPerLine cada una), repartiendo la duración proporcionalmente.
 */
export function splitCueToEvents(cue, maxCharsPerLine, maxLines = 2) {
  const wrapped = wrapLines(cue.text, maxCharsPerLine);
  if (wrapped.length === 0) return [];

  const chunks = [];
  for (let i = 0; i < wrapped.length; i += maxLines) {
    chunks.push(wrapped.slice(i, i + maxLines));
  }

  if (chunks.length === 1) {
    return [{ startSec: cue.startSec, endSec: cue.endSec, lines: chunks[0] }];
  }

  const totalDur = Math.max(0.1, cue.endSec - cue.startSec);
  const weights = chunks.map((lines) => Math.max(1, lines.join(" ").length));
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  const events = [];
  let cursor = cue.startSec;
  for (let i = 0; i < chunks.length; i++) {
    const isLast = i === chunks.length - 1;
    const dur = isLast ? cue.endSec - cursor : (totalDur * weights[i]) / totalWeight;
    const endSec = isLast ? cue.endSec : Math.min(cue.endSec, cursor + Math.max(0.2, dur));
    events.push({
      startSec: Number(cursor.toFixed(3)),
      endSec: Number(Math.max(cursor + 0.05, endSec).toFixed(3)),
      lines: chunks[i],
    });
    cursor = endSec;
  }
  return events;
}

/**
 * Construye la lista completa de eventos desplazados por el inicio de cada segmento.
 */
export function buildSubtitleEvents(segmentCues, format) {
  const profile = getFormatProfile(format);
  const { maxCharsPerLine, maxLines } = profile.subtitle;
  const events = [];

  for (const seg of segmentCues) {
    const offset = Number(seg.startSec || 0);
    const maxEnd = Number.isFinite(seg.durationSec) ? offset + seg.durationSec : Infinity;

    for (const cue of seg.cues || []) {
      const shiftedCue = {
        startSec: Number((offset + cue.startSec).toFixed(3)),
        endSec: Number(Math.min(maxEnd, offset + cue.endSec).toFixed(3)),
        text: cue.text,
      };
      if (shiftedCue.endSec <= shiftedCue.startSec) continue;

      const split = splitCueToEvents(shiftedCue, maxCharsPerLine, maxLines);
      for (const ev of split) {
        const prev = events[events.length - 1];
        const safeStart = prev ? Math.max(ev.startSec, prev.endSec) : ev.startSec;
        const safeEnd = Math.max(safeStart + 0.05, ev.endSec);
        events.push({
          startSec: Number(safeStart.toFixed(3)),
          endSec: Number(safeEnd.toFixed(3)),
          lines: ev.lines,
        });
      }
    }
  }
  return events;
}

function formatSrtTime(sec) {
  const msTotal = Math.max(0, Math.round(sec * 1000));
  const hours = Math.floor(msTotal / 3_600_000);
  const mins = Math.floor((msTotal % 3_600_000) / 60_000);
  const secs = Math.floor((msTotal % 60_000) / 1000);
  const ms = msTotal % 1000;
  const pad2 = (n) => String(n).padStart(2, "0");
  return `${pad2(hours)}:${pad2(mins)}:${pad2(secs)},${String(ms).padStart(3, "0")}`;
}

function formatAssTime(sec) {
  const csTotal = Math.max(0, Math.round(sec * 100));
  const hours = Math.floor(csTotal / 360_000);
  const mins = Math.floor((csTotal % 360_000) / 6_000);
  const secs = Math.floor((csTotal % 6_000) / 100);
  const cs = csTotal % 100;
  const pad2 = (n) => String(n).padStart(2, "0");
  return `${hours}:${pad2(mins)}:${pad2(secs)}.${pad2(cs)}`;
}

/**
 * Serializa los eventos en formato SRT limpio para YouTube Studio CC.
 */
export function formatSrt(events) {
  return (
    events
      .map((ev, idx) => `${idx + 1}\n${formatSrtTime(ev.startSec)} --> ${formatSrtTime(ev.endSec)}\n${ev.lines.join("\n")}`)
      .join("\n\n") + (events.length ? "\n" : "")
  );
}

/**
 * Serializa los eventos en formato ASS con Public Sans Bold, texto blanco (#FFFFFF),
 * píldora oscura opaca (BorderStyle=3) y MarginV específico del perfil.
 */
export function formatAss(events, format, title = "RutaTramite") {
  const profile = getFormatProfile(format);
  const { fontSize, marginV } = profile.subtitle;
  const { left, right } = profile.safeZone;

  const header = [
    "[Script Info]",
    `Title: ${title}`,
    "ScriptType: v4.00+",
    "WrapStyle: 2",
    "ScaledBorderAndShadow: yes",
    `PlayResX: ${profile.width}`,
    `PlayResY: ${profile.height}`,
    "",
    "[V4+ Styles]",
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
    // BorderStyle=3 usa OutlineColour como fondo opaco de la píldora; Outline=14 aporta padding legible 55+
    `Style: Default,Public Sans,${fontSize},&H00FFFFFF,&H00FFFFFF,&H1A0B1810,&H80000000,-1,0,0,0,100,100,0,0,3,14,0,2,${left},${right},${marginV},1`,
    "",
    "[Events]",
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
  ];

  const dialogueLines = events.map((ev) => {
    const text = ev.lines
      .map((l) => l.replace(/\{/g, "\\{").replace(/\}/g, "\\}"))
      .join("\\N");
    return `Dialogue: 0,${formatAssTime(ev.startSec)},${formatAssTime(ev.endSec)},Default,,0,0,0,,${text}`;
  });

  return `${[...header, ...dialogueLines].join("\n")}\n`;
}

/**
 * Lee los .vtt de cada segmento TTS, construye los eventos ajustados y guarda .srt y .ass.
 */
export async function generateSubtitleFiles(segments, format, srtPath, assPath, title = "RutaTramite") {
  const segmentCues = [];
  for (const seg of segments) {
    const rawVtt = await readFile(seg.vttPath, "utf8");
    const cues = parseVttCues(rawVtt);
    segmentCues.push({
      startSec: seg.startSec,
      durationSec: seg.durationSec,
      cues,
    });
  }

  const events = buildSubtitleEvents(segmentCues, format);
  const srt = formatSrt(events);
  const ass = formatAss(events, format, title);

  await writeFile(srtPath, srt, "utf8");
  await writeFile(assPath, ass, "utf8");

  return { events, srt, ass, srtPath, assPath };
}
