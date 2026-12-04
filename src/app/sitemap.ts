import type { MetadataRoute } from "next";
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from "@/data/demo-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/productos",
    "/personalizados",
    "/sobre-sugarkids",
    "/contacto",
    "/favoritos",
    "/informacion/privacidad",
    "/informacion/terminos",
    "/informacion/despacho",
    "/informacion/cambios-y-devoluciones",
    "/informacion/cuidados-y-seguridad",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = INITIAL_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/categoria/${cat.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = INITIAL_PRODUCTS.map((prod) => ({
    url: `${baseUrl}/productos/${prod.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
