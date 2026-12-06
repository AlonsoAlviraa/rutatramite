"use client";

import { useId } from "react";
import { sendMetric } from "@/lib/metrics/events";

export interface AlertCaptureBoxProps {
  title?: string;
  description?: string;
  shareUrl?: string;
  shareLabel?: string;
}

export function AlertCaptureBox({
  title = "Avisos de cambios y plazos (sin cookies ni registro)",
  description = "Seguimos las fechas límite oficiales (como el 31-12-2026 del Bono Social Eléctrico, Abono +65 Madrid y prórrogas de pensiones). No guardamos tu correo ni tu teléfono.",
  shareUrl = "https://rutatramite.com/mayores/descuentos/cambios",
  shareLabel = "Consulta cambios y plazos oficiales en RutaTrámite",
}: AlertCaptureBoxProps) {
  const headingId = useId();
  const rawChannelUrl = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL ?? "";
  const channelUrl = rawChannelUrl.startsWith("https://") ? rawChannelUrl : null;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(`${shareLabel}: ${shareUrl}`)}`;

  return (
    <aside
      aria-labelledby={headingId}
      className="mayores-no-print mt-6 rounded-xl border border-sand bg-mist p-5"
    >
      <h2 id={headingId} className="font-display text-lg sm:text-xl text-mossDark">
        {title}
      </h2>
      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-ink/90">
        {description}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {channelUrl ? (
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sendMetric("alert_cta_click")}
            className="mayores-btn"
          >
            Seguir canal de avisos en WhatsApp
          </a>
        ) : (
          <a
            href="/mayores/descuentos/cambios"
            onClick={() => sendMetric("alert_cta_click")}
            className="mayores-btn"
          >
            Ver avisos y caducidades 2026
          </a>
        )}
        <a
          href="/feed.xml"
          onClick={() => sendMetric("alert_cta_click")}
          className="mayores-btn mayores-btn--secondary"
        >
          Suscripción RSS (sin cookies)
        </a>
        <a
          href={whatsappShareHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            sendMetric("alert_cta_click");
            sendMetric("whatsapp_share");
          }}
          className="mayores-btn mayores-btn--secondary"
        >
          Guardar enlace por WhatsApp
        </a>
      </div>
    </aside>
  );
}
