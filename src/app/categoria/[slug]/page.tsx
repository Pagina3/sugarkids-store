import React from "react";
import { INITIAL_CATEGORIES } from "@/data/demo-data";
import { CategoryPageClient } from "@/components/products/CategoryPageClient";

export function generateStaticParams() {
  return INITIAL_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategoryPageClient slug={slug} />;
}
