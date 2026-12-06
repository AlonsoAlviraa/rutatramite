// Perfiles de formato y zonas seguras para el motor de vídeo v3 de RutaTrámite.
// Soporta Shorts verticales (9:16) y guías largas horizontales (16:9).

export const FORMAT_PROFILES = Object.freeze({
  short_9x16: Object.freeze({
    id: "short_9x16",
    label: "YouTube Shorts 9:16",
    width: 1080,
    height: 1920,
    coverWidth: 2160,
    coverHeight: 3840,
    safeZone: Object.freeze({
      top: 180,
      bottom: 440,
      left: 64,
      right: 160,
    }),
    maxDurationSec: 59,
    subtitle: Object.freeze({
      fontSize: 70,
      marginV: 450,
      maxCharsPerLine: 30,
      maxLines: 2,
    }),
  }),
  long_16x9: Object.freeze({
    id: "long_16x9",
    label: "YouTube 16:9",
    width: 1920,
    height: 1080,
    coverWidth: 3840,
    coverHeight: 2160,
    safeZone: Object.freeze({
      top: 72,
      bottom: 96,
      left: 88,
      right: 88,
    }),
    endScreenSec: 20,
    minDurationSec: 180,
    maxDurationSec: 600,
    subtitle: Object.freeze({
      fontSize: 60,
      marginV: 68,
      maxCharsPerLine: 52,
      maxLines: 2,
    }),
  }),
});

/**
 * Devuelve el perfil de formato o lanza Error si no existe.
 */
export function getFormatProfile(format) {
  const profile = FORMAT_PROFILES[format];
  if (!profile) {
    throw new Error(
      `Formato de vídeo no válido: "${format}". Valores admitidos: ${Object.keys(FORMAT_PROFILES).join(", ")}.`,
    );
  }
  return profile;
}
