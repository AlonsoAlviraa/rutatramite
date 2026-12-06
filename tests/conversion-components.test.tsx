import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CalculadoraJubilacion } from "@/components/trabajo/CalculadoraJubilacion";
import { ComprobadorBonoSocial } from "@/components/mayores/ComprobadorBonoSocial";
import { AlertCaptureBox } from "@/components/conversion/AlertCaptureBox";
import { PartnerHelpCard } from "@/components/conversion/PartnerHelpCard";
import { ContactEmail } from "@/components/ui/ContactEmail";
import { PARTNER_CONFIGS } from "@/lib/monetization/partners";

describe("componentes interactivos GEO y conversión sin PII", () => {
  it("renderiza CalculadoraJubilacion y ComprobadorBonoSocial en SSR con regiones vivas accesibles", () => {
    const calcHtml = renderToStaticMarkup(<CalculadoraJubilacion />);
    expect(calcHtml).toContain("Calculadora de edad, demora y topes de jubilación");
    expect(calcHtml).toContain("38 años y 6 meses");
    expect(calcHtml).toContain('aria-live="polite"');

    const bonoHtml = renderToStaticMarkup(<ComprobadorBonoSocial />);
    expect(bonoHtml).toContain("Comprobador orientativo: Bono Social Eléctrico, Térmico y Telefónico");
    expect(bonoHtml).toContain("42,5 %");
    expect(bonoHtml).toContain('aria-live="polite"');
  });

  it("renderiza AlertCaptureBox con enlaces RSS/cambios e inactiva PartnerHelpCard por defecto", () => {
    const alertHtml = renderToStaticMarkup(
      <AlertCaptureBox title="Avisos de pensiones y descuentos" />,
    );
    expect(alertHtml).toContain("/feed.xml");
    expect(alertHtml).toContain("/mayores/descuentos/cambios");
    expect(alertHtml).toContain("wa.me/?text=");

    for (const cfg of Object.values(PARTNER_CONFIGS)) {
      expect(cfg.enabled).toBe(false);
    }
    expect(renderToStaticMarkup(<PartnerHelpCard category="gestoria" />)).toBe("");

    const activeHtml = renderToStaticMarkup(
      <PartnerHelpCard
        category="gestoria"
        overrideConfig={{
          category: "gestoria",
          enabled: true,
          partnerName: "Ejemplo",
          headline: "Asistencia opcional",
          description: "Ayuda privada opcional.",
          ctaLabel: "Consultar",
          href: "https://example.com/colaborador",
        }}
      />,
    );
    expect(activeHtml).toContain("Colaboración independiente · El trámite oficial arriba es gratuito");
    expect(activeHtml).toContain('rel="sponsored noopener noreferrer"');
  });

  it("renderiza ContactEmail en SSR sin enlaces mailto que generen /cdn-cgi/l/email-protection", () => {
    const emailHtml = renderToStaticMarkup(<ContactEmail />);
    expect(emailHtml).not.toContain("mailto:");
    expect(emailHtml).not.toContain("/cdn-cgi/l/email-protection");
    expect(emailHtml).toContain("rutatramite.com");
  });
});
