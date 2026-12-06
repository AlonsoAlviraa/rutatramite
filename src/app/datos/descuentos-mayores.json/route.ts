import { descuentosMayoresDataset } from "@/lib/mayores/dataset";

export const dynamic = "force-static";

export function GET() {
  return Response.json(descuentosMayoresDataset(), {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
