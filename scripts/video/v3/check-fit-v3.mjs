// Comprobación determinista de ajuste de texto y safe zones para vídeos v3 (9:16 y 16:9).
// Verifica metadatos (sitemap_keep, UTM, CTA) y comprueba en Chromium que ninguna diapositiva
// desborda su lienzo ni su contenedor seguro tras autoFitPage().
// Uso: node scripts/video/v3/check-fit-v3.mjs

import { getFormatProfile } from "./format.mjs";
import { loadSitemapKeep, validateVideoSpec } from "./metadata.mjs";
import { PILOTOS_PENSIONES_2027 } from "./pilotos-pensiones-2027.mjs";
import { autoFitPage, launchChromiumBrowser, renderSlideHtml } from "./render-v3.mjs";

const sitemapKeep = loadSitemapKeep();
for (const spec of PILOTOS_PENSIONES_2027) {
  validateVideoSpec(spec, sitemapKeep);
}

const browser = await launchChromiumBrowser();
let overflowCount = 0;
const report = [];

try {
  for (const spec of PILOTOS_PENSIONES_2027) {
    const profile = getFormatProfile(spec.format);
    const context = await browser.newContext({
      viewport: { width: profile.width, height: profile.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    try {
      for (let i = 0; i < spec.slides.length; i++) {
        const html = renderSlideHtml(spec, spec.slides[i], i);
        await page.goto("data:text/html;charset=utf-8," + encodeURIComponent(html), {
          waitUntil: "domcontentloaded",
        });
        await page.evaluate(() => document.fonts.ready);
        await autoFitPage(page, profile);

        const check = await page.evaluate(
          ({ maxW, maxH }) => {
            const problems = [];
            if (document.documentElement.scrollWidth > maxW + 1) {
              problems.push(`docW=${document.documentElement.scrollWidth}>${maxW}`);
            }
            if (document.body.scrollHeight > maxH + 1) {
              problems.push(`bodyH=${document.body.scrollHeight}>${maxH}`);
            }
            const frame = document.querySelector(".frame");
            if (frame && frame.scrollHeight > frame.clientHeight + 1) {
              problems.push(`frameH=${frame.scrollHeight}>${frame.clientHeight}`);
            }
            for (const el of document.querySelectorAll(
              ".headline, .titulo, .cuerpo, .cifra-pill, .ruta, .card-val, .kicker, .chapter-label",
            )) {
              if (el.scrollWidth > el.clientWidth + 1) {
                problems.push(`${el.className}:${el.scrollWidth}>${el.clientWidth}`);
              }
            }
            const heading = document.querySelector(".headline, .titulo");
            return {
              problems,
              headingSize: heading ? getComputedStyle(heading).fontSize : null,
            };
          },
          { maxW: profile.width, maxH: profile.height },
        );

        const tag = `${spec.id}#${i + 1}`;
        report.push(`${tag} (${profile.width}x${profile.height}): title=${check.headingSize}`);
        if (check.problems.length > 0) {
          overflowCount += 1;
          console.error(`✗ ${tag} -> ${check.problems.join(", ")}`);
        }
      }
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

console.log(report.join("\n"));
if (overflowCount > 0) {
  console.error(`\n${overflowCount} diapositivas v3 con desbordamiento.`);
  process.exit(1);
}
console.log(
  `\nOK: ${PILOTOS_PENSIONES_2027.length} especificaciones v3 encajan en sus safe zones sin recortes.`,
);
