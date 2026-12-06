export type PartnerCategory = "energia" | "seguros-senior" | "gestoria";

export interface PartnerConfig {
  category: PartnerCategory;
  enabled: boolean;
  partnerName: string;
  headline: string;
  description: string;
  ctaLabel: string;
  href: string | null;
}

/**
 * Configuración de colaboraciones comerciales opcionales.
 * Permanecen desactivadas (`enabled: false`) hasta verificar acuerdos reales
 * con URLs oficiales de destino, preservando la veracidad de /quienes-somos y /aviso-legal.
 */
export const PARTNER_CONFIGS: Record<PartnerCategory, PartnerConfig> = {
  energia: {
    category: "energia",
    enabled: false,
    partnerName: "",
    headline: "Comparativa de tarifas eléctricas",
    description:
      "Alternativa de mercado libre si no cumples los requisitos de renta del Bono Social PVPC.",
    ctaLabel: "Consultar opción colaboradora",
    href: null,
  },
  "seguros-senior": {
    category: "seguros-senior",
    enabled: false,
    partnerName: "",
    headline: "Servicios y coberturas para mayores",
    description:
      "Información comercial independiente sobre asistencia y coberturas privadas.",
    ctaLabel: "Consultar opción colaboradora",
    href: null,
  },
  gestoria: {
    category: "gestoria",
    enabled: false,
    partnerName: "",
    headline: "Acompañamiento administrativo privado",
    description:
      "Si prefieres delegar la tramitación ante la Administración en un profesional colegiado.",
    ctaLabel: "Consultar opción colaboradora",
    href: null,
  },
};

export function resolveActivePartner(
  category: PartnerCategory,
  override?: PartnerConfig
): PartnerConfig | null {
  const cfg = override ?? PARTNER_CONFIGS[category];
  if (!cfg || !cfg.enabled || !cfg.href || !cfg.href.startsWith("https://")) {
    return null;
  }
  return cfg;
}
