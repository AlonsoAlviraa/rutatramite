import { ALL_GUIDES } from "@/lib/tramites/catalog";
import { isMerged } from "@/lib/seo/consolidacion";

/** 2026-11-10: resumen de las 19 páginas de comunidad en el hub (sus datos propios no se pierden al unificarlas).
 * Se calcula de los mismos datos de cada página; orden de partidos = votos en 2023. */
const ORDEN = ["PP", "PSOE", "Vox", "Frente Amplio", "Podemos", "Democracia 21"];
type Sec = { id?: string; title?: string; paragraphs?: string[]; table?: { head?: string[]; rows: { cells: string[]; source?: { label: string; href: string } }[] } };
const num = (s: string) => { const n = parseInt(s, 10); return Number.isFinite(n) ? n : 0; };

export function porComunidad() {
  const guides = ALL_GUIDES.filter((g) => g.path.startsWith("/elecciones/promesas/comunidad-"));
  const filas = guides.map((g) => {
    const secs = g.sections as Sec[];
    const sec = (id: string) => secs.find((s) => s.id === id);
    const nombre = (g.h1.match(/afectarían en (.+)$/)?.[1] ?? g.h1).trim();
    const circ = sec("circunscripciones-29n");
    const rows = circ?.table?.rows ?? [];
    const diputados = rows.reduce((a, r) => a + num(r.cells[1] ?? ""), 0);
    const senNum = rows.every((r) => /^\d+$/.test(r.cells[2] ?? ""));
    const senTexto = (circ?.paragraphs ?? []).join(" ").match(/Se eligen (\d+) senadores/)?.[1];
    const senadores = senNum ? String(rows.reduce((a, r) => a + num(r.cells[2]), 0)) : senTexto ? `${senTexto} (por islas)` : "por islas";
    const res = sec("resumen")?.table?.rows ?? [];
    const tot = [1, 2, 3, 4].map((i) => res.reduce((a, r) => a + num(r.cells[i] ?? ""), 0));
    const regimen = sec("competencias")?.paragraphs?.[0] ?? "";
    const fecha = (sec("resumen")?.paragraphs?.[0] ?? "").match(/Última actualización de los datos: ([^.]+)\./)?.[1] ?? "";
    return { path: g.path, nombre, circunscripciones: rows.map((r) => `${r.cells[0]} ${r.cells[1]}`).join(", "), diputados, senadores, tot, regimen, fecha, propia: !isMerged(g.path), tabla: sec("tabla")?.table?.rows ?? [] };
  });
  const medidas = new Map<string, { cells: string[]; source?: { label: string; href: string }; donde: string[] }>();
  for (const f of filas) for (const r of f.tabla) {
    const k = r.cells.slice(0, 3).join("|");
    const m = medidas.get(k) ?? { cells: r.cells.slice(0, 3), source: r.source, donde: [] };
    m.donde.push(f.nombre); medidas.set(k, m);
  }
  const lista = [...medidas.values()].sort((a, b) => ORDEN.indexOf(a.cells[0]) - ORDEN.indexOf(b.cells[0]));
  const fechas = [...new Set(filas.map((f) => f.fecha).filter(Boolean))];
  return { filas, lista, fechas };
}

export function PromesasPorComunidad() {
  const { filas, lista, fechas } = porComunidad();
  const todas = filas.length;
  return (
    <section id="por-comunidad" aria-labelledby="por-comunidad-title" className="mt-8" data-promesas-por-comunidad="">
      <h2 id="por-comunidad-title" className="font-display text-2xl text-mossDark">Por comunidad: cómo se aplicarían las promesas en cada territorio</h2>
      <p className="mt-2">
        Las {todas} comunidades y ciudades autónomas en una sola tabla. Diputados según el anexo del Real Decreto 806/2026 de convocatoria (BOE).
        Recuento de medidas con fuente de los partidos que se presentan en cada territorio, con datos a {fechas.join(" y ") || "la fecha indicada en cada ficha"}.
        Un número mayor solo indica que un partido ha concretado más medidas, no que sean mejores o peores para ese territorio.
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left text-ink/70">Promesas del 29-N por comunidad: escaños, régimen fiscal y medidas que cambian</caption>
          <thead><tr><th scope="col">Comunidad</th><th scope="col">Diputados (por circunscripción)</th><th scope="col">Senadores elegidos</th><th scope="col">Medidas con fuente</th><th scope="col">Igual que en el resto de España</th><th scope="col">Necesitan también a la comunidad</th><th scope="col">Solo en parte o no tal cual</th><th scope="col">Régimen fiscal y competencias</th></tr></thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.path} data-comunidad={f.path.split("/").pop()}>
                <th scope="row">{f.propia ? <a className="underline" href={f.path}>{f.nombre}</a> : f.nombre}</th>
                <td>{f.diputados} ({f.circunscripciones})</td>
                <td>{f.senadores}</td>
                <td>{f.tot[0]}</td><td>{f.tot[1]}</td><td>{f.tot[2]}</td><td>{f.tot[3]}</td>
                <td>{f.regimen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm">
        Fuentes: <a className="underline" href="https://www.boe.es/eli/es/rd/2026/10/05/806">BOE: Real Decreto 806/2026, anexo</a> ·{" "}
        <a className="underline" href="https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a69">Constitución, artículo 69 (Senado)</a> ·{" "}
        <a className="underline" href="/elecciones/diputados-por-provincia-29n">Diputados por provincia</a> ·{" "}
        <a className="underline" href="/elecciones/cuantas-cruces-senado-provincia-isla">Cuántas cruces en el Senado</a>
      </p>
      <h3 className="mt-6 font-display text-xl text-mossDark">Medidas que cambian según el territorio</h3>
      <p className="mt-2">Cada fila es una medida anunciada que en algunas comunidades necesitaría también al gobierno autonómico o no se aplicaría tal cual. Partidos ordenados por votos en las generales de 2023.</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left text-ink/70">Medidas del 29-N cuya aplicación depende del territorio, con su fuente</caption>
          <thead><tr><th scope="col">Partido</th><th scope="col">Medida</th><th scope="col">¿Se aplicaría?</th><th scope="col">Dónde</th><th scope="col">Fuente</th></tr></thead>
          <tbody>
            {lista.map((m, i) => (
              <tr key={i}>
                <td>{m.cells[0]}</td><td>{m.cells[1]}</td><td>{m.cells[2]}</td>
                <td>{m.donde.length === todas ? "Todas las comunidades" : m.donde.join(", ")}</td>
                <td>{m.source ? <a className="underline" href={m.source.href}>{m.source.label}</a> : null}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-ink/70">Tabla añadida el <time dateTime="2026-11-10">10 de noviembre de 2026</time> reuniendo los datos de las páginas por comunidad. Por Equipo RutaTrámite. No recomendamos ningún voto.</p>
    </section>
  );
}
