"use client";

import { useId } from "react";
import { sendMetric } from "@/lib/metrics/events";
import {
  resolveActivePartner,
  type PartnerCategory,
  type PartnerConfig,
} from "@/lib/monetization/partners";

export interface PartnerHelpCardProps {
  category: PartnerCategory;
  overrideConfig?: PartnerConfig;
}

export function PartnerHelpCard({ category, overrideConfig }: PartnerHelpCardProps) {
  const headingId = useId();
  const partner = resolveActivePartner(category, overrideConfig);
  if (!partner || !partner.href) return null;

  return (
    <aside
      aria-labelledby={headingId}
      className="mayores-no-print mt-6 rounded-xl border border-sand bg-white p-5"
      data-partner-category={partner.category}
    >
      <p className="text-xs sm:text-sm font-semibold text-ink/80">
        Colaboración independiente · El trámite oficial arriba es gratuito
      </p>
      <h2 id={headingId} className="mt-1 font-display text-lg text-mossDark">
        {partner.headline}
      </h2>
      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-ink/90">
        {partner.description}
      </p>
      <div className="mt-3">
        <a
          href={partner.href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          onClick={() => sendMetric("partner_cta_click")}
          className="mayores-btn mayores-btn--secondary"
        >
          {partner.ctaLabel}
          {partner.partnerName ? ` (${partner.partnerName})` : ""}
        </a>
      </div>
    </aside>
  );
}
