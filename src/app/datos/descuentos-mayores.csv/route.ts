import { descuentosMayoresCsv } from "@/lib/mayores/dataset";

export const dynamic = "force-static";

export function GET() {
  return new Response(descuentosMayoresCsv(), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rutatramite-descuentos-mayores.csv"',
      "Access-Control-Allow-Origin": "*",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
