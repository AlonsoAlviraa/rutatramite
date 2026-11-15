import { PackIndex } from "@/components/tramites/PackIndex";
import { pageMetadata } from "@/lib/seo/meta";
import { ELECCIONES_HUB_DESCRIPTION, ELECCIONES_HUB_TITLE } from "@/lib/seo/elecciones-hub";

// Title estable: se cambia solo en src/lib/seo/elecciones-hub.ts (nunca con titulares de actualidad).
export const metadata = pageMetadata({
  title: ELECCIONES_HUB_TITLE,
  description: ELECCIONES_HUB_DESCRIPTION,
  path: "/elecciones",
});

export default function Page() {
  return <PackIndex pack="elecciones" />;
}
