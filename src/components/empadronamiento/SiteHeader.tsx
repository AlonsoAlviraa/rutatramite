import { SiteNav } from "@/components/empadronamiento/SiteNav";
import { PRODUCT_NAME } from "@/lib/types";

export function SiteHeader() {
  return (
    <header className="site-header relative z-40 border-b border-sand bg-white">
      <div className="header-inner mx-auto flex min-h-[58px] max-w-[1240px] flex-wrap items-center justify-between gap-4 px-4 py-1.5">
        <div className="shrink-0">
          <a href="/" aria-label={PRODUCT_NAME} title="Ir a la portada de RutaTrámite" className="brand-lockup font-display font-bold leading-tight tracking-tight no-underline" data-brand-home="">
            <span className="flex items-center gap-2">
              <svg className="brand-mark" width="40" height="40" viewBox="0 0 40 40" style={{ width: 40, height: 40 }} aria-hidden="true" focusable="false">
                <rect width="40" height="40" rx="20" fill="#1B4332" />
                <path d="M12 31V10h9a6 6 0 0 1 0 12h-4l11 9" fill="none" stroke="#FAF7F2" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24.5 31H28.5V27" fill="none" stroke="#E9A23B" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="brand-wordmark">
                <span className="brand-ruta" style={{ color: "#252B26" }}>Ruta</span>
                <span className="brand-tramite" style={{ color: "#1B4332" }}>Trámite</span>
                <span className="brand-kicker block font-normal tracking-normal text-ink/80">Guía ciudadana independiente</span>
              </span>
            </span>
          </a>
        </div>
        <SiteNav />
      </div>
    </header>
  );
}
