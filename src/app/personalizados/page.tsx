import type { Metadata } from "next";
import { CatalogView } from "@/components/products/CatalogView";

export const metadata: Metadata = {
  title: "Productos Personalizados",
  description:
    "Personaliza tu teepee, BabySwing, columpio sensorial o Babynest eligiendo colores, estampados de telas y nombre.",
};

export default function PersonalizadosPage() {
  return (
    <CatalogView
      onlyCustomizable
      title="Productos Personalizados"
      subtitle="Elige colores, estampados mediante muestras de telas, accesorios y el nombre de tu peque para hacerlo único."
    />
  );
}
