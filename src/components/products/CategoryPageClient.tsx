"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { CatalogView } from "@/components/products/CatalogView";

export function CategoryPageClient({ slug }: { slug: string }) {
  const { categories } = useStore();
  const category = categories.find((c) => c.slug === slug);

  return (
    <CatalogView
      initialCategorySlug={slug}
      title={category ? category.name : "Categoría SugarKids"}
      subtitle={
        category
          ? category.description
          : "Descubre nuestros productos confeccionados a mano."
      }
    />
  );
}
