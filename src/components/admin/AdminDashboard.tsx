"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  LogOut,
  MessageSquare,
  Package,
  Palette,
  Plus,
  RotateCcw,
  Settings,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Upload,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatClp, slugify } from "@/lib/format";
import {
  AvailabilityStatus,
  Banner,
  Category,
  OrderStatus,
  Product,
} from "@/types/store";

type AdminTab =
  | "resumen"
  | "productos"
  | "categorias"
  | "telas"
  | "banners"
  | "pedidos"
  | "opiniones"
  | "configuracion";

interface AdminDashboardProps {
  adminEmail: string;
  mode: string;
  onLogout: () => void;
}

export function AdminDashboard({
  adminEmail,
  mode,
  onLogout,
}: AdminDashboardProps) {
  const {
    products,
    setProducts,
    categories,
    setCategories,
    fabricsAndColors,
    setFabricsAndColors,
    banners,
    setBanners,
    reviews,
    setReviews,
    orders,
    updateOrderStatus,
    settings,
    setSettings,
    resetDemoData,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>("resumen");
  const [savedToast, setSavedToast] = useState("");

  // Estado formulario producto
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState({
    name: "",
    categoryId: categories[0]?.id || "cat-teepees",
    shortDescription: "",
    description: "",
    priceClp: "",
    salePriceClp: "",
    hidePrice: false,
    imageUrl: "/images/categories/teepees.jpg",
    dimensions: "",
    craftingTime: "",
    availability: "a_pedido" as AvailabilityStatus,
    safetyWarning: "",
    isFeatured: false,
    isNew: true,
    isCustomizable: true,
    allowChildName: true,
  });

  // Estado formulario categoría
  const [catName, setCatName] = useState("");
  const [catSubtitle, setCatSubtitle] = useState("");
  const [catImage, setCatImage] = useState("/images/categories/teepees.jpg");

  // Estado formulario color/tela
  const [fabricKind, setFabricKind] = useState<"color" | "estampado">("color");
  const [fabricName, setFabricName] = useState("");
  const [fabricHex, setFabricHex] = useState("#F4B6D2");
  const [fabricImage, setFabricImage] = useState("");

  // Estado formulario banner
  const [banTitle, setBanTitle] = useState("");
  const [banSubtitle, setBanSubtitle] = useState("");
  const [banBadge, setBanBadge] = useState("");
  const [banCta, setBanCta] = useState("Ver productos");
  const [banHref, setBanHref] = useState("/productos");
  const [banImage, setBanImage] = useState("/images/banners/navidad-2026.jpg");

  // Estado formulario opinión
  const [revAuthor, setRevAuthor] = useState("");
  const [revCommune, setRevCommune] = useState("");
  const [revProduct, setRevProduct] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");

  const showToast = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(""), 2800);
  };

  const handleImageFileUpload = (
    file: File | undefined,
    onDone: (dataUrl: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onDone(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.name.trim()) return;

    const cat =
      categories.find((c) => c.id === prodForm.categoryId) || categories[0];
    const priceNum = prodForm.priceClp ? Number(prodForm.priceClp) : null;
    const saleNum = prodForm.salePriceClp
      ? Number(prodForm.salePriceClp)
      : null;

    if (editingProductId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProductId
            ? {
                ...p,
                name: prodForm.name.trim(),
                categoryId: cat.id,
                categorySlug: cat.slug,
                categoryName: cat.name,
                shortDescription: prodForm.shortDescription,
                description: prodForm.description || prodForm.shortDescription,
                priceClp: priceNum,
                salePriceClp: saleNum,
                hidePrice: prodForm.hidePrice,
                images: [prodForm.imageUrl || p.images[0]],
                dimensions: prodForm.dimensions,
                craftingTime: prodForm.craftingTime,
                availability: prodForm.availability,
                safetyWarning: prodForm.safetyWarning,
                isFeatured: prodForm.isFeatured,
                isNew: prodForm.isNew,
                isCustomizable: prodForm.isCustomizable,
                isDemoData: false,
                customizationConfig: {
                  ...p.customizationConfig,
                  allowChildName: prodForm.allowChildName,
                },
              }
            : p
        )
      );
      setEditingProductId(null);
      showToast("Producto actualizado correctamente");
    } else {
      const newProd: Product = {
        id: `prod-${Date.now()}`,
        slug: `${slugify(prodForm.name)}-${Date.now().toString().slice(-4)}`,
        name: prodForm.name.trim(),
        categoryId: cat.id,
        categorySlug: cat.slug,
        categoryName: cat.name,
        shortDescription:
          prodForm.shortDescription || "Producto artesanal SugarKids.",
        description:
          prodForm.description ||
          prodForm.shortDescription ||
          "Producto confeccionado a mano en Chile.",
        priceClp: priceNum,
        salePriceClp: saleNum,
        hidePrice: prodForm.hidePrice,
        images: [prodForm.imageUrl || "/images/categories/teepees.jpg"],
        features: ["Confección artesanal chilena", "Personalizable a pedido"],
        materials: ["Materiales seleccionados"],
        dimensions: prodForm.dimensions || "Consultar medidas",
        availability: prodForm.availability,
        craftingTime: prodForm.craftingTime || "A coordinar",
        careInstructions: "Lavar en agua fría con programa delicado.",
        safetyWarning: prodForm.safetyWarning,
        isFeatured: prodForm.isFeatured,
        isNew: prodForm.isNew,
        isCustomizable: prodForm.isCustomizable,
        isActive: true,
        isDemoData: false,
        colorIds: fabricsAndColors
          .filter((f) => f.kind === "color")
          .map((f) => f.id),
        patternIds: fabricsAndColors
          .filter((f) => f.kind === "estampado")
          .map((f) => f.id),
        customizationConfig: {
          allowColors: true,
          allowPatterns: true,
          allowChildName: prodForm.allowChildName,
          allowAdditionalNotes: true,
          variants: [],
          accessories: [],
        },
      };
      setProducts((prev) => [newProd, ...prev]);
      showToast("Producto creado correctamente");
    }

    setProdForm({
      name: "",
      categoryId: categories[0]?.id || "cat-teepees",
      shortDescription: "",
      description: "",
      priceClp: "",
      salePriceClp: "",
      hidePrice: false,
      imageUrl: "/images/categories/teepees.jpg",
      dimensions: "",
      craftingTime: "",
      availability: "a_pedido",
      safetyWarning: "",
      isFeatured: false,
      isNew: true,
      isCustomizable: true,
      allowChildName: true,
    });
  };

  const startEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    setProdForm({
      name: p.name,
      categoryId: p.categoryId,
      shortDescription: p.shortDescription,
      description: p.description,
      priceClp: p.priceClp !== null ? String(p.priceClp) : "",
      salePriceClp: p.salePriceClp !== null ? String(p.salePriceClp) : "",
      hidePrice: p.hidePrice,
      imageUrl: p.images[0] || "",
      dimensions: p.dimensions,
      craftingTime: p.craftingTime,
      availability: p.availability,
      safetyWarning: p.safetyWarning,
      isFeatured: p.isFeatured,
      isNew: p.isNew,
      isCustomizable: p.isCustomizable,
      allowChildName: p.customizationConfig.allowChildName,
    });
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const newCat: Category = {
      id: `cat-${Date.now()}`,
      slug: slugify(catName),
      name: catName.trim(),
      subtitle: catSubtitle.trim() || "Colección SugarKids",
      description: catSubtitle.trim() || "Productos hechos a mano.",
      imageUrl: catImage || "/images/categories/teepees.jpg",
      accentColor: "pink",
      displayOrder: categories.length + 1,
      isActive: true,
    };
    setCategories((prev) => [...prev, newCat]);
    setCatName("");
    setCatSubtitle("");
    showToast("Categoría agregada");
  };

  const handleAddFabric = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fabricName.trim()) return;
    setFabricsAndColors((prev) => [
      ...prev,
      {
        id: `${fabricKind === "color" ? "col" : "pat"}-${Date.now()}`,
        kind: fabricKind,
        name: fabricName.trim(),
        hexColor: fabricKind === "color" ? fabricHex : undefined,
        imageUrl: fabricKind === "estampado" && fabricImage ? fabricImage : undefined,
        patternCss:
          fabricKind === "estampado" && !fabricImage
            ? "linear-gradient(135deg, #FCE8F2 50%, #E3F6F6 50%)"
            : undefined,
        isActive: true,
      },
    ]);
    setFabricName("");
    setFabricImage("");
    showToast("Color / estampado agregado");
  };

  const handleAddBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!banTitle.trim()) return;
    const newBanner: Banner = {
      id: `ban-${Date.now()}`,
      title: banTitle.trim(),
      subtitle: banSubtitle.trim(),
      badgeText: banBadge.trim() || "SugarKids",
      ctaLabel: banCta.trim() || "Ver productos",
      ctaHref: banHref.trim() || "/productos",
      imageUrl: banImage || "/images/banners/navidad-2026.jpg",
      theme: "general",
      displayOrder: banners.length + 1,
      isActive: true,
    };
    setBanners((prev) => [newBanner, ...prev]);
    setBanTitle("");
    setBanSubtitle("");
    setBanBadge("");
    showToast("Banner agregado al carrusel");
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) return;
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        authorName: revAuthor.trim(),
        commune: revCommune.trim(),
        productName: revProduct.trim(),
        rating: revRating,
        comment: revComment.trim(),
        isPublished: true,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setRevAuthor("");
    setRevCommune("");
    setRevProduct("");
    setRevComment("");
    showToast("Opinión publicada en la tienda");
  };

  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: "resumen", label: "Resumen", icon: BarChart3 },
    { id: "productos", label: "Productos", icon: Package },
    { id: "categorias", label: "Categorías", icon: Tag },
    { id: "telas", label: "Colores y Telas", icon: Palette },
    { id: "banners", label: "Banners", icon: ImageIcon },
    { id: "pedidos", label: "Pedidos", icon: ShoppingBag },
    { id: "opiniones", label: "Opiniones", icon: MessageSquare },
    { id: "configuracion", label: "Textos y Redes", icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Barra superior Admin */}
      <div className="bg-white rounded-3xl p-5 border border-sugar-pink/35 shadow-sugar-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-sugar-fuchsia" />
            <h1 className="font-display font-bold text-2xl text-sugar-ink">
              Panel de Administración SugarKids
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-sugar-turquoise-light text-sugar-turquoise-dark text-[11px] font-bold">
              Modo {mode === "supabase" ? "Supabase" : "Demo Local"}
            </span>
          </div>
          <p className="text-xs text-sugar-muted mt-0.5">
            Sesión iniciada como <span className="font-bold">{adminEmail}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            className="px-4 py-2 rounded-full bg-sugar-cream border border-sugar-pink/40 text-xs font-bold text-sugar-ink hover:bg-sugar-pink-light transition-colors"
          >
            Ver tienda
          </Link>
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              showToast("Datos demo restablecidos");
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sugar-lilac-light text-xs font-bold text-sugar-ink hover:opacity-90"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restablecer demo
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sugar-fuchsia text-white text-xs font-bold hover:bg-sugar-fuchsia-dark"
          >
            <LogOut className="w-3.5 h-3.5" />
            Cerrar sesión
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-sugar-ink text-white px-5 py-3 rounded-full shadow-lg text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-sugar-turquoise" />
          {savedToast}
        </div>
      )}

      {/* Navegación por pestañas */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold shrink-0 transition-all ${
                active
                  ? "bg-sugar-fuchsia text-white shadow-sm"
                  : "bg-white text-sugar-ink border border-sugar-pink/30 hover:bg-sugar-pink-light"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Contenido de pestañas */}
      {tab === "resumen" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                label: "Productos activos",
                value: products.filter((p) => p.isActive).length,
                color: "bg-sugar-pink-light text-sugar-fuchsia",
              },
              {
                label: "Categorías",
                value: categories.filter((c) => c.isActive).length,
                color: "bg-sugar-turquoise-light text-sugar-turquoise-dark",
              },
              {
                label: "Pedidos registrados",
                value: orders.length,
                color: "bg-sugar-lilac-light text-sugar-ink",
              },
              {
                label: "Opiniones publicadas",
                value: reviews.filter((r) => r.isPublished).length,
                color: "bg-amber-50 text-amber-700",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-3xl p-5 border border-sugar-pink/30 shadow-sugar-card"
              >
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${stat.color}`}
                >
                  {stat.label}
                </span>
                <p className="font-display font-bold text-3xl text-sugar-ink mt-3">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-6 border border-sugar-pink/30 space-y-2">
            <h2 className="font-display font-bold text-lg text-sugar-ink">
              Guía rápida de administración
            </h2>
            <p className="text-sm text-sugar-muted leading-relaxed">
              Desde este panel puedes editar precios, ocultar precios para mostrar &ldquo;Consultar precio&rdquo;, subir tus fotografías reales de SugarKids, cambiar el banner navideño cuando termine la temporada, configurar tu número de WhatsApp y publicar opiniones reales de clientes.
            </p>
          </div>
        </div>
      )}

      {tab === "productos" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveProduct}
            className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-sugar-pink/30 shadow-sugar-card space-y-3.5 h-fit"
          >
            <h2 className="font-display font-bold text-lg text-sugar-ink">
              {editingProductId ? "Editar producto" : "Nuevo producto"}
            </h2>

            <input
              type="text"
              required
              value={prodForm.name}
              onChange={(e) =>
                setProdForm((f) => ({ ...f, name: e.target.value }))
              }
              placeholder="Nombre del producto *"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            />

            <select
              value={prodForm.categoryId}
              onChange={(e) =>
                setProdForm((f) => ({ ...f, categoryId: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                value={prodForm.priceClp}
                onChange={(e) =>
                  setProdForm((f) => ({ ...f, priceClp: e.target.value }))
                }
                placeholder="Precio CLP (ej: 45990)"
                className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
              />
              <input
                type="number"
                value={prodForm.salePriceClp}
                onChange={(e) =>
                  setProdForm((f) => ({ ...f, salePriceClp: e.target.value }))
                }
                placeholder="Precio oferta (opcional)"
                className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-sugar-ink cursor-pointer">
              <input
                type="checkbox"
                checked={prodForm.hidePrice}
                onChange={(e) =>
                  setProdForm((f) => ({ ...f, hidePrice: e.target.checked }))
                }
              />
              Ocultar precio y mostrar &ldquo;Consultar precio&rdquo;
            </label>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-sugar-ink">
                Fotografía del producto (URL o subir archivo)
              </label>
              <input
                type="text"
                value={prodForm.imageUrl}
                onChange={(e) =>
                  setProdForm((f) => ({ ...f, imageUrl: e.target.value }))
                }
                placeholder="/images/categories/teepees.jpg"
                className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sugar-pink-light text-sugar-fuchsia text-xs font-bold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Subir foto desde tu computador
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageFileUpload(e.target.files?.[0], (url) =>
                      setProdForm((f) => ({ ...f, imageUrl: url }))
                    )
                  }
                />
              </label>
            </div>

            <textarea
              rows={2}
              value={prodForm.shortDescription}
              onChange={(e) =>
                setProdForm((f) => ({ ...f, shortDescription: e.target.value }))
              }
              placeholder="Descripción breve"
              className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={prodForm.dimensions}
                onChange={(e) =>
                  setProdForm((f) => ({ ...f, dimensions: e.target.value }))
                }
                placeholder="Dimensiones"
                className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
              />
              <input
                type="text"
                value={prodForm.craftingTime}
                onChange={(e) =>
                  setProdForm((f) => ({ ...f, craftingTime: e.target.value }))
                }
                placeholder="Tiempo confección"
                className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
              />
            </div>

            <select
              value={prodForm.availability}
              onChange={(e) =>
                setProdForm((f) => ({
                  ...f,
                  availability: e.target.value as AvailabilityStatus,
                }))
              }
              className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs font-bold"
            >
              <option value="disponible">Disponible</option>
              <option value="a_pedido">Confección a pedido</option>
              <option value="agotado">Agotado</option>
            </select>

            <textarea
              rows={2}
              value={prodForm.safetyWarning}
              onChange={(e) =>
                setProdForm((f) => ({ ...f, safetyWarning: e.target.value }))
              }
              placeholder="Advertencia de seguridad / uso supervisado"
              className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
            />

            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prodForm.isFeatured}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, isFeatured: e.target.checked }))
                  }
                />
                Destacado
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prodForm.isNew}
                  onChange={(e) =>
                    setProdForm((f) => ({ ...f, isNew: e.target.checked }))
                  }
                />
                Novedad
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prodForm.isCustomizable}
                  onChange={(e) =>
                    setProdForm((f) => ({
                      ...f,
                      isCustomizable: e.target.checked,
                    }))
                  }
                />
                Personalizable
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prodForm.allowChildName}
                  onChange={(e) =>
                    setProdForm((f) => ({
                      ...f,
                      allowChildName: e.target.checked,
                    }))
                  }
                />
                Permite nombre
              </label>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-full bg-sugar-fuchsia text-white font-bold text-sm hover:bg-sugar-fuchsia-dark"
              >
                {editingProductId ? "Guardar cambios" : "Crear producto"}
              </button>
              {editingProductId && (
                <button
                  type="button"
                  onClick={() => setEditingProductId(null)}
                  className="px-4 py-2.5 rounded-full bg-sugar-cream text-xs font-bold"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-3xl p-4 border border-sugar-pink/30 flex items-center gap-4"
              >
                <img
                  src={p.images[0] || "/images/categories/teepees.jpg"}
                  alt={p.name}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-sugar-pink/25"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-sm text-sugar-ink truncate">
                      {p.name}
                    </p>
                    {!p.isActive && (
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold">
                        Inactivo
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-sugar-muted">
                    {p.categoryName} ·{" "}
                    {p.hidePrice ? "Consultar precio" : formatClp(p.priceClp)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startEditProduct(p)}
                    className="px-3 py-1.5 rounded-full bg-sugar-turquoise-light text-sugar-turquoise-dark text-xs font-bold"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setProducts((prev) =>
                        prev.map((item) =>
                          item.id === p.id
                            ? { ...item, isActive: !item.isActive }
                            : item
                        )
                      )
                    }
                    title={p.isActive ? "Desactivar" : "Activar"}
                    className="p-2 rounded-full bg-sugar-cream text-sugar-ink"
                  >
                    {p.isActive ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setProducts((prev) => prev.filter((item) => item.id !== p.id))
                    }
                    aria-label="Eliminar producto"
                    className="p-2 rounded-full bg-red-50 text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "categorias" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddCategory}
            className="lg:col-span-4 bg-white rounded-3xl p-6 border border-sugar-pink/30 space-y-3 h-fit"
          >
            <h2 className="font-display font-bold text-lg text-sugar-ink">
              Nueva categoría
            </h2>
            <input
              type="text"
              required
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="Nombre de categoría"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            />
            <input
              type="text"
              value={catSubtitle}
              onChange={(e) => setCatSubtitle(e.target.value)}
              placeholder="Subtítulo breve"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            />
            <input
              type="text"
              value={catImage}
              onChange={(e) => setCatImage(e.target.value)}
              placeholder="URL de fotografía"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
            >
              Agregar categoría
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-3xl p-4 border border-sugar-pink/30 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-14 h-14 rounded-2xl object-cover"
                  />
                  <div>
                    <p className="font-bold text-sm text-sugar-ink">{cat.name}</p>
                    <p className="text-xs text-sugar-muted">{cat.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCategories((prev) =>
                        prev.map((c) =>
                          c.id === cat.id ? { ...c, isActive: !c.isActive } : c
                        )
                      )
                    }
                    className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                      cat.isActive
                        ? "bg-sugar-turquoise-light text-sugar-turquoise-dark"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {cat.isActive ? "Activa" : "Oculta"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCategories((prev) =>
                        prev.filter((c) => c.id !== cat.id)
                      )
                    }
                    className="p-2 rounded-full bg-red-50 text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "telas" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddFabric}
            className="lg:col-span-4 bg-white rounded-3xl p-6 border border-sugar-pink/30 space-y-3 h-fit"
          >
            <h2 className="font-display font-bold text-lg text-sugar-ink">
              Agregar color o estampado
            </h2>
            <select
              value={fabricKind}
              onChange={(e) =>
                setFabricKind(e.target.value as "color" | "estampado")
              }
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            >
              <option value="color">Color</option>
              <option value="estampado">Estampado (Tela)</option>
            </select>
            <input
              type="text"
              required
              value={fabricName}
              onChange={(e) => setFabricName(e.target.value)}
              placeholder="Ej: Rosa empolvado / Flores Liberty"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            />
            {fabricKind === "color" ? (
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={fabricHex}
                  onChange={(e) => setFabricHex(e.target.value)}
                  className="w-12 h-10 rounded-xl border border-sugar-pink/40"
                />
                <span className="text-xs font-mono text-sugar-muted">
                  {fabricHex}
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                <input
                  type="text"
                  value={fabricImage}
                  onChange={(e) => setFabricImage(e.target.value)}
                  placeholder="URL foto de tela (opcional)"
                  className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sugar-pink-light text-sugar-fuchsia text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Subir foto de tela
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageFileUpload(e.target.files?.[0], setFabricImage)
                    }
                  />
                </label>
              </div>
            )}
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
            >
              Guardar
            </button>
          </form>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {fabricsAndColors.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-4 border border-sugar-pink/30 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                  ) : (
                    <span
                      className="w-10 h-10 rounded-xl border border-black/10"
                      style={{
                        background:
                          item.hexColor || item.patternCss || "#FCE8F2",
                      }}
                    />
                  )}
                  <div>
                    <p className="font-bold text-sm text-sugar-ink">
                      {item.name}
                    </p>
                    <p className="text-xs text-sugar-muted capitalize">
                      {item.kind}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setFabricsAndColors((prev) =>
                      prev.filter((f) => f.id !== item.id)
                    )
                  }
                  className="p-2 rounded-full bg-red-50 text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "banners" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddBanner}
            className="lg:col-span-5 bg-white rounded-3xl p-6 border border-sugar-pink/30 space-y-3 h-fit"
          >
            <h2 className="font-display font-bold text-lg text-sugar-ink">
              Nuevo banner promocional
            </h2>
            <p className="text-xs text-sugar-muted">
              Puedes activar o desactivar el banner navideño sin tocar el código.
            </p>
            <input
              type="text"
              required
              value={banTitle}
              onChange={(e) => setBanTitle(e.target.value)}
              placeholder="Título principal del banner *"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            />
            <textarea
              rows={2}
              value={banSubtitle}
              onChange={(e) => setBanSubtitle(e.target.value)}
              placeholder="Subtítulo"
              className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={banBadge}
                onChange={(e) => setBanBadge(e.target.value)}
                placeholder="Etiqueta (ej: Nueva Colección)"
                className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
              />
              <input
                type="text"
                value={banCta}
                onChange={(e) => setBanCta(e.target.value)}
                placeholder="Texto botón"
                className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
              />
            </div>
            <input
              type="text"
              value={banImage}
              onChange={(e) => setBanImage(e.target.value)}
              placeholder="URL imagen del banner"
              className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
            />
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sugar-pink-light text-sugar-fuchsia text-xs font-bold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              Subir imagen de banner
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleImageFileUpload(e.target.files?.[0], setBanImage)
                }
              />
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
            >
              <Plus className="w-4 h-4 inline mr-1" />
              Agregar banner
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {banners.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-3xl p-4 border border-sugar-pink/30 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={b.imageUrl}
                    alt={b.title}
                    className="w-20 h-14 rounded-2xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-sugar-ink truncate">
                      {b.title}
                    </p>
                    <p className="text-xs text-sugar-muted truncate">
                      Botón: {b.ctaLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setBanners((prev) =>
                        prev.map((item) =>
                          item.id === b.id
                            ? { ...item, isActive: !item.isActive }
                            : item
                        )
                      )
                    }
                    className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                      b.isActive
                        ? "bg-sugar-turquoise-light text-sugar-turquoise-dark"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {b.isActive ? "Activo" : "Oculto"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setBanners((prev) => prev.filter((item) => item.id !== b.id))
                    }
                    className="p-2 rounded-full bg-red-50 text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "pedidos" && (
        <div className="bg-white rounded-3xl p-6 border border-sugar-pink/30 space-y-4">
          <h2 className="font-display font-bold text-lg text-sugar-ink">
            Pedidos registrados ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <p className="text-sm text-sugar-muted py-6 text-center">
              Aún no hay pedidos registrados. Cuando un cliente envíe un pedido por WhatsApp desde el carrito, aparecerá aquí automáticamente.
            </p>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="rounded-2xl p-4 bg-sugar-cream border border-sugar-pink/25 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-sugar-ink">
                      {ord.orderNumber} · {ord.customer.name} ({ord.customer.phone})
                    </p>
                    <p className="text-xs text-sugar-muted">
                      {ord.customer.commune}, {ord.customer.region} ·{" "}
                      {ord.items.length} producto(s) · Total:{" "}
                      {formatClp(ord.subtotalClp)}
                    </p>
                  </div>
                  <select
                    value={ord.status}
                    onChange={(e) =>
                      updateOrderStatus(ord.id, e.target.value as OrderStatus)
                    }
                    className="px-3 py-1.5 rounded-full border border-sugar-pink/40 bg-white text-xs font-bold"
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="confirmado">Confirmado</option>
                    <option value="en_confeccion">En confección</option>
                    <option value="despachado">Despachado</option>
                    <option value="entregado">Entregado</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "opiniones" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddReview}
            className="lg:col-span-5 bg-white rounded-3xl p-6 border border-sugar-pink/30 space-y-3 h-fit"
          >
            <h2 className="font-display font-bold text-lg text-sugar-ink">
              Agregar opinión real de cliente
            </h2>
            <p className="text-xs text-sugar-muted">
              La sección de opiniones permanece oculta en la tienda mientras no existan opiniones publicadas.
            </p>
            <input
              type="text"
              required
              value={revAuthor}
              onChange={(e) => setRevAuthor(e.target.value)}
              placeholder="Nombre del cliente *"
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={revCommune}
                onChange={(e) => setRevCommune(e.target.value)}
                placeholder="Comuna / Ciudad"
                className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
              />
              <input
                type="text"
                value={revProduct}
                onChange={(e) => setRevProduct(e.target.value)}
                placeholder="Producto adquirido"
                className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs"
              />
            </div>
            <select
              value={revRating}
              onChange={(e) => setRevRating(Number(e.target.value))}
              className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-xs font-bold"
            >
              <option value={5}>5 estrellas</option>
              <option value={4}>4 estrellas</option>
              <option value={3}>3 estrellas</option>
            </select>
            <textarea
              rows={3}
              required
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="Testimonio real *"
              className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
            >
              Publicar opinión
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {reviews.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-sugar-pink/30 text-sm text-sugar-muted">
                No hay opiniones registradas todavía.
              </div>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-3xl p-4 border border-sugar-pink/30 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-bold text-sm text-sugar-ink">
                      {rev.authorName} ({rev.rating}★)
                    </p>
                    <p className="text-xs text-sugar-muted">{rev.comment}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setReviews((prev) =>
                          prev.map((r) =>
                            r.id === rev.id
                              ? { ...r, isPublished: !r.isPublished }
                              : r
                          )
                        )
                      }
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        rev.isPublished
                          ? "bg-sugar-turquoise-light text-sugar-turquoise-dark"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {rev.isPublished ? "Visible" : "Oculta"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setReviews((prev) =>
                          prev.filter((r) => r.id !== rev.id)
                        )
                      }
                      className="p-2 rounded-full bg-red-50 text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === "configuracion" && (
        <div className="bg-white rounded-3xl p-6 border border-sugar-pink/30 space-y-5">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-sugar-fuchsia" />
            <h2 className="font-display font-bold text-lg text-sugar-ink">
              Textos de la tienda, WhatsApp, Instagram y NEXO Studio
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-sugar-ink mb-1">
                Número de WhatsApp (con código país, ej: 56912345678)
              </label>
              <input
                type="text"
                value={settings.whatsappNumber}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, whatsappNumber: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-sugar-ink mb-1">
                Instagram SugarKids
              </label>
              <input
                type="text"
                value={settings.instagramHandle}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, instagramHandle: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-sugar-ink mb-1">
                Mensajes de la barra superior (separados por | )
              </label>
              <input
                type="text"
                value={settings.topBarMessages.join(" | ")}
                onChange={(e) =>
                  setSettings((s) => ({
                    ...s,
                    topBarMessages: e.target.value
                      .split("|")
                      .map((m) => m.trim()),
                  }))
                }
                className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-sugar-ink mb-1">
                Enlace NEXO Studio (footer)
              </label>
              <input
                type="text"
                value={settings.nexoCreditUrl}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, nexoCreditUrl: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-sugar-ink mb-1">
              Texto Sobre SugarKids
            </label>
            <textarea
              rows={3}
              value={settings.aboutStory}
              onChange={(e) =>
                setSettings((s) => ({ ...s, aboutStory: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={() => showToast("Configuración guardada")}
            className="px-6 py-2.5 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
          >
            Guardar configuración
          </button>
        </div>
      )}
    </div>
  );
}
