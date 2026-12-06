import { TramitePage, tramiteMetadata } from "@/components/tramites/TramitePage";
import { MAYORES_DESCUENTOS_GUIDES } from "@/lib/mayores/guias";
import type { Metadata } from "next";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return MAYORES_DESCUENTOS_GUIDES.map((g) => ({
    slug: g.path.slice("/mayores/descuentos/".length),
  }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => tramiteMetadata(`/mayores/descuentos/${slug}`));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TramitePage path={`/mayores/descuentos/${slug}`} />;
}
