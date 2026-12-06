"use client";

import { useEffect, useState } from "react";

const USER = "hola";
const HOST = "rutatramite.com";

export function ContactEmail({ className = "inline-flex items-center gap-2 font-semibold underline" }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const email = `${USER}@${HOST}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {mounted ? (
        <a className={className} href={`mailto:${email}`}>
          {USER}&#64;{HOST}
        </a>
      ) : (
        <span className={className}>
          {USER}&#64;{HOST}
        </span>
      )}
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[44px] items-center rounded border border-sand bg-paper px-3 py-1 text-sm font-medium text-mossDark hover:bg-mist"
      >
        {copied ? "Correo copiado" : "Copiar correo"}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copiado al portapapeles` : ""}
      </span>
    </span>
  );
}
