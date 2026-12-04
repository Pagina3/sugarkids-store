import type { Metadata } from "next";
import { INITIAL_PRODUCTS } from "@/data/demo-data";
import { ProductDetailView } from "@/components/products/ProductDetailView";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const prod = INITIAL_PRODUCTS.find((p) => p.slug === slug);

  if (!prod) {
    return {
      title: "Producto SugarKids",
    };
  }

  return {
    title: prod.name,
    description: prod.shortDescription,
    openGraph: {
      title: `${prod.name} | SugarKids – Dulce Infancia`,
      description: prod.shortDescription,
      images: prod.images[0] ? [{ url: prod.images[0] }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  return <ProductDetailView slug={slug} />;
}
