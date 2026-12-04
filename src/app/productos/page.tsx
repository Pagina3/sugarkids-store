import type { Metadata } from "next";
import { CatalogView } from "@/components/products/CatalogView";

export const metadata: Metadata = {
  title: "Catálogo de Productos",
  description:
    "Explora teepees infantiles, BabySwing, columpios sensoriales y Babynest hechos a mano y personalizables en Chile.",
};

export default function ProductosPage() {
  return (
    <CatalogView
      title="Catálogo SugarKids"
      subtitle="Productos infantiles confeccionados a mano con dedicación. Filtra por categoría, precio o disponibilidad y personaliza el tuyo."
    />
  );
}
