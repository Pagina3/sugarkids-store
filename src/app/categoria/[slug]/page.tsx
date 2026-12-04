"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { CatalogView } from "@/components/products/CatalogView";

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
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
