// Bloque estático destacado de utilidades y guías prácticas. Server component: sin JS ni carga diferida, sin CLS.
const HOY_SE_HABLA = [
  { href: "/mayores/descuentos", label: "Descuentos para jubilados y mayores 2026 (buscador por CP)" },
  { href: "/trabajo/salario-minimo-irpf-2026", label: "¿Paga IRPF el salario mínimo en 2026?" },
] as const;

export function HoySeHabla({ className = "mt-6" }: { className?: string }) {
  return (
    <aside aria-label="Hoy se habla de" data-hoy-se-habla="" className={`${className} rounded-md border border-ink/10 px-4 py-2 text-sm`}>
      <span className="font-semibold text-ink/80">Hoy se habla de:</span>{" "}
      {HOY_SE_HABLA.map((l, i) => (
        <span key={l.href}>
          {i > 0 ? " · " : null}
          <a className="inline-block min-h-11 py-[10px] underline" href={l.href}>{l.label}</a>
        </span>
      ))}
    </aside>
  );
}
