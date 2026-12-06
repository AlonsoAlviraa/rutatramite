import { describe, expect, it } from "vitest";
import { getFormatProfile } from "../scripts/video/v3/format.mjs";
import {
  buildArtifacts,
  buildUtmUrl,
  computeChapters,
  loadSitemapKeep,
  normalizeSitePath,
  validateVideoSpec,
} from "../scripts/video/v3/metadata.mjs";
import { PILOTOS_PENSIONES_2027 } from "../scripts/video/v3/pilotos-pensiones-2027.mjs";
import {
  buildSubtitleEvents,
  formatAss,
  formatSrt,
  parseVttCues,
  wrapLines,
} from "../scripts/video/v3/subtitles.mjs";

describe("video v3 pipeline metadata and subtitles", () => {
  const sitemapKeep = loadSitemapKeep();

  it("validates every pilot against sitemap_keep, UTM rules, and CTA constraints", () => {
    expect(PILOTOS_PENSIONES_2027).toHaveLength(2);
    for (const spec of PILOTOS_PENSIONES_2027) {
      expect(validateVideoSpec(spec, sitemapKeep)).toBe(true);
      expect(sitemapKeep.has(normalizeSitePath(spec.cta.path))).toBe(true);
      const utm = buildUtmUrl(spec);
      expect(utm).toContain("utm_source=youtube");
      expect(utm).toContain(`utm_campaign=${spec.utmCampaign}`);
      expect(utm).toContain(`utm_content=${spec.id}`);
      expect(spec.slides.at(-1)?.tipo).toBe("cta");
      expect(spec.slides.at(-1)?.voz.toLowerCase()).toContain("rutatramite.com");
    }
  });

  it("computes progressive chapters and upload artifacts for long 16:9 and short 9:16 specs", () => {
    const longSpec = PILOTOS_PENSIONES_2027.find((s) => s.format === "long_16x9");
    expect(longSpec).toBeDefined();
    const durations = longSpec.slides.map(() => 22);
    const chapters = computeChapters(longSpec, durations);
    expect(chapters.length).toBeGreaterThanOrEqual(5);
    expect(chapters[0].timestamp).toBe("00:00");
    expect(chapters[0].startSec).toBe(0);
    for (let i = 1; i < chapters.length; i++) {
      expect(chapters[i].startSec).toBeGreaterThan(chapters[i - 1].startSec);
    }

    const artifacts = buildArtifacts(longSpec, durations);
    expect(artifacts.description).toContain("00:00 ");
    expect(artifacts.description).toContain("https://rutatramite.com/trabajo/como-pedir-la-jubilacion");
    expect(artifacts.description).toContain("Nota de independencia:");
    expect(artifacts.pinnedComment).toContain(artifacts.utmUrl);
    expect(artifacts.uploadMetaYaml).toContain(`id: "${longSpec.id}"`);
    expect(artifacts.uploadMetaYaml).toContain('utm_medium: "video"');

    const shortSpec = PILOTOS_PENSIONES_2027.find((s) => s.format === "short_9x16");
    expect(shortSpec).toBeDefined();
    const shortArtifacts = buildArtifacts(shortSpec, shortSpec.slides.map(() => 11));
    expect(shortArtifacts.description).toContain("rutatramite.com");
    expect(shortArtifacts.uploadMetaYaml).toContain('utm_medium: "shorts"');
  });

  it("wraps subtitles within profile bounds and serializes SRT and ASS", () => {
    const shortProfile = getFormatProfile("short_9x16");
    const wrapped = wrapLines(
      "Para jubilarte a los sesenta y cinco años necesitas treinta y ocho años y seis meses.",
      shortProfile.subtitle.maxCharsPerLine,
    );
    expect(wrapped.length).toBeGreaterThan(1);
    for (const line of wrapped) {
      expect(line.length).toBeLessThanOrEqual(shortProfile.subtitle.maxCharsPerLine);
    }

    const cues = parseVttCues(
      "WEBVTT\n\n00:00:00.200 --> 00:00:04.500\nSi te jubilas en 2027 cambia la edad ordinaria.",
    );
    expect(cues).toHaveLength(1);
    const events = buildSubtitleEvents([{ startSec: 0, durationSec: 5, cues }], "short_9x16");
    expect(events.length).toBeGreaterThanOrEqual(1);
    for (const ev of events) {
      expect(ev.lines.length).toBeLessThanOrEqual(2);
      for (const l of ev.lines) expect(l.length).toBeLessThanOrEqual(shortProfile.subtitle.maxCharsPerLine);
    }

    const srt = formatSrt(events);
    expect(srt).toContain("00:00:00,200 --> ");
    const ass = formatAss(events, "short_9x16", "Piloto Short");
    expect(ass).toContain(`PlayResX: ${shortProfile.width}`);
    expect(ass).toContain(`PlayResY: ${shortProfile.height}`);
    expect(ass).toContain("Dialogue: 0,");
  });
});
