// Síntesis de locución con edge-tts (es-ES-AlvaroNeural, --rate=-5%), inspección
// real de duración con ffprobe, respiro de +0.4s por diapositiva y normalización
// de audio EBU R128 (loudnorm=I=-14:TP=-1.5:LRA=11, AAC 192k 48kHz).

import { execFile as execFileCb } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const execFile = promisify(execFileCb);

export const DEFAULT_VOICE = "es-ES-AlvaroNeural";
export const DEFAULT_RATE = "-5%";
export const DEFAULT_PAD_SEC = 0.4;

/**
 * Convierte marcas temporales de SRT (`00:00:01,250`) a WebVTT (`00:00:01.250`)
 * y garantiza cabecera `WEBVTT`.
 */
export function ensureWebVtt(rawContent) {
  const normalized = String(rawContent || "").replace(/\r\n/g, "\n").trim();
  if (!normalized) {
    return "WEBVTT\n\n";
  }
  if (normalized.startsWith("WEBVTT")) {
    return `${normalized}\n`;
  }

  // edge-tts >= 7 escribe formato SRT aunque la extensión sea .vtt
  const blocks = normalized.split(/\n{2,}/);
  const vttBlocks = ["WEBVTT"];
  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trimEnd());
    if (lines.length < 2) continue;
    let timeLineIdx = 0;
    if (/^\d+$/.test(lines[0].trim())) {
      timeLineIdx = 1;
    }
    if (!lines[timeLineIdx] || !lines[timeLineIdx].includes("-->")) continue;
    const vttTime = lines[timeLineIdx].replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
    const cueText = lines.slice(timeLineIdx + 1).join("\n").trim();
    if (!cueText) continue;
    vttBlocks.push(`${vttTime}\n${cueText}`);
  }
  return `${vttBlocks.join("\n\n")}\n`;
}

/**
 * Obtiene la duración real en segundos de un archivo multimedia mediante ffprobe.
 */
export async function probeDuration(mediaPath) {
  const { stdout } = await execFile("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "default=noprint_wrappers=1:nokey=1",
    mediaPath,
  ]);
  const dur = Number.parseFloat(stdout.trim());
  if (!Number.isFinite(dur) || dur <= 0) {
    throw new Error(`No se pudo obtener una duración válida con ffprobe para ${mediaPath}: "${stdout.trim()}"`);
  }
  return dur;
}

/**
 * Genera el audio .mp3 y los subtítulos .vtt de una sola diapositiva con edge-tts.
 */
export async function synthesizeSlideTts(text, outBasePath, options = {}) {
  const voice = options.voice || DEFAULT_VOICE;
  const rate = options.rate || DEFAULT_RATE;
  const force = Boolean(options.force);

  const txtPath = `${outBasePath}.txt`;
  const mp3Path = `${outBasePath}.mp3`;
  const vttPath = `${outBasePath}.vtt`;
  const rawSubPath = `${outBasePath}.raw.sub`;

  let canReuse = false;
  if (!force && existsSync(txtPath) && existsSync(mp3Path) && existsSync(vttPath)) {
    const prevTxt = await readFile(txtPath, "utf8");
    if (prevTxt === text) {
      canReuse = true;
    }
  }

  if (!canReuse) {
    await writeFile(txtPath, text, "utf8");
    await execFile("edge-tts", [
      "-f", txtPath,
      "-v", voice,
      `--rate=${rate}`,
      "--write-media", mp3Path,
      "--write-subtitles", rawSubPath,
      "--no-progress",
    ], { maxBuffer: 16 * 1024 * 1024 });

    const rawSub = existsSync(rawSubPath) ? await readFile(rawSubPath, "utf8") : "";
    await writeFile(vttPath, ensureWebVtt(rawSub), "utf8");
    if (existsSync(rawSubPath)) {
      await rm(rawSubPath, { force: true });
    }
  }

  const audioDurationSec = await probeDuration(mp3Path);
  return { txtPath, mp3Path, vttPath, audioDurationSec };
}

/**
 * Combina los MP3 de cada diapositiva con su respiro (+0.4s) y normaliza el audio
 * final con loudnorm=I=-14:TP=-1.5:LRA=11 a AAC 192k 48kHz estéreo.
 */
export async function buildNormalizedAudioTrack(segments, audioOutPath) {
  if (!Array.isArray(segments) || segments.length === 0) {
    throw new Error("Se requiere al menos un segmento para construir la pista de audio.");
  }

  const args = ["-y"];
  const filterParts = [];
  const concatInputs = [];

  segments.forEach((seg, i) => {
    args.push("-i", seg.mp3Path);
    const durStr = seg.durationSec.toFixed(3);
    filterParts.push(
      `[${i}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,apad=whole_dur=${durStr},atrim=0:${durStr}[a${i}]`,
    );
    concatInputs.push(`[a${i}]`);
  });

  filterParts.push(`${concatInputs.join("")}concat=n=${segments.length}:v=0:a=1[raw]`);
  filterParts.push("[raw]loudnorm=I=-14:TP=-1.5:LRA=11[norm]");

  args.push(
    "-filter_complex", filterParts.join(";"),
    "-map", "[norm]",
    "-c:a", "aac",
    "-b:a", "192k",
    "-ar", "48000",
    "-ac", "2",
    audioOutPath,
  );

  await execFile("ffmpeg", args, { maxBuffer: 64 * 1024 * 1024 });
  const actualDurationSec = await probeDuration(audioOutPath);
  return { audioPath: audioOutPath, actualDurationSec };
}

/**
 * Sintetiza todas las diapositivas de un guion y genera la pista AAC normalizada.
 */
export async function synthesizeVideoAudio(slides, workDir, options = {}) {
  const padSec = Number.isFinite(options.padSec) ? options.padSec : DEFAULT_PAD_SEC;
  await mkdir(workDir, { recursive: true });

  const segments = [];
  let cursor = 0;

  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    const base = path.join(workDir, `slide-${String(i + 1).padStart(2, "0")}`);
    const tts = await synthesizeSlideTts(slide.voz, base, options);
    const minSlideDur = Number.isFinite(slide.minDurationSec) ? slide.minDurationSec : 0;
    const durationSec = Number(Math.max(tts.audioDurationSec + padSec, minSlideDur).toFixed(3));

    segments.push({
      index: i,
      mp3Path: tts.mp3Path,
      vttPath: tts.vttPath,
      audioDurationSec: tts.audioDurationSec,
      durationSec,
      startSec: Number(cursor.toFixed(3)),
    });
    cursor += durationSec;
  }

  const audioOutPath = path.join(workDir, "narration-normalized.m4a");
  const { actualDurationSec } = await buildNormalizedAudioTrack(segments, audioOutPath);

  return {
    segments,
    audioPath: audioOutPath,
    totalDurationSec: Number(cursor.toFixed(3)),
    actualAudioDurationSec: actualDurationSec,
  };
}
