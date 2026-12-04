import React from "react";
import { LegalPageClient } from "@/components/legal/LegalPageClient";

export function generateStaticParams() {
  return [
    { slug: "privacidad" },
    { slug: "terminos" },
    { slug: "despacho" },
    { slug: "cambios-y-devoluciones" },
    { slug: "cuidados-y-seguridad" },
  ];
}

export default async function LegalInfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <LegalPageClient slug={slug} />;
}
