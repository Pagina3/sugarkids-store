"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  INITIAL_BANNERS,
  INITIAL_CATEGORIES,
  INITIAL_FABRICS_AND_COLORS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_SETTINGS,
} from "@/data/demo-data";
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from "@/lib/format";
import {
  Banner,
  CartItem,
  Category,
  FabricOrColor,
  Order,
  OrderCustomer,
  OrderStatus,
  Product,
  Review,
  SiteSettings,
} from "@/types/store";

const STORAGE_KEYS = {
  cart: "sugarkids_cart_v1",
  favorites: "sugarkids_favorites_v1",
  products: "sugarkids_admin_products_v1",
  categories: "sugarkids_admin_categories_v1",
  fabrics: "sugarkids_admin_fabrics_v1",
  banners: "sugarkids_admin_banners_v1",
  reviews: "sugarkids_admin_reviews_v1",
  orders: "sugarkids_admin_orders_v1",
  settings: "sugarkids_admin_settings_v1",
};

interface StoreContextValue {
  // Catalog & CMS data
  products: Product[];
  categories: Category[];
  fabricsAndColors: FabricOrColor[];
  banners: Banner[];
  reviews: Review[];
  orders: Order[];
  settings: SiteSettings;
  hydrated: boolean;

  // Cart
  cart: CartItem[];
  cartCount: number;
  subtotalClp: number;
  hasConsultItems: boolean;
  addToCart: (item: Omit<CartItem, "cartItemId">) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;

  // Favorites
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;

  // UI Drawers
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Checkout / Orders
  submitWhatsAppOrder: (customer: OrderCustomer) => Promise<{
    order: Order;
    whatsappUrl: string;
  }>;

  // Admin Mutations
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  setFabricsAndColors: React.Dispatch<React.SetStateAction<FabricOrColor[]>>;
  setBanners: React.Dispatch<React.SetStateAction<Banner[]>>;
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeLoad<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSave<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [fabricsAndColors, setFabricsAndColors] = useState<FabricOrColor[]>(
    INITIAL_FABRICS_AND_COLORS
  );
  const [banners, setBanners] = useState<Banner[]>(INITIAL_BANNERS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SETTINGS);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setCart(safeLoad<CartItem[]>(STORAGE_KEYS.cart, []));
    setFavorites(safeLoad<string[]>(STORAGE_KEYS.favorites, []));
    setProducts(safeLoad<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS));
    setCategories(safeLoad<Category[]>(STORAGE_KEYS.categories, INITIAL_CATEGORIES));
    setFabricsAndColors(
      safeLoad<FabricOrColor[]>(STORAGE_KEYS.fabrics, INITIAL_FABRICS_AND_COLORS)
    );
    setBanners(safeLoad<Banner[]>(STORAGE_KEYS.banners, INITIAL_BANNERS));
    setReviews(safeLoad<Review[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS));
    setOrders(safeLoad<Order[]>(STORAGE_KEYS.orders, INITIAL_ORDERS));
    setSettings(safeLoad<SiteSettings>(STORAGE_KEYS.settings, INITIAL_SETTINGS));
    setHydrated(true);
  }, []);

  // Persist changes after hydration
  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.cart, cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.favorites, favorites);
  }, [favorites, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.products, products);
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.categories, categories);
  }, [categories, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.fabrics, fabricsAndColors);
  }, [fabricsAndColors, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.banners, banners);
  }, [banners, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.reviews, reviews);
  }, [reviews, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.orders, orders);
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    safeSave(STORAGE_KEYS.settings, settings);
  }, [settings, hydrated]);

  const addToCart = useCallback((item: Omit<CartItem, "cartItemId">) => {
    const cartItemId = `${item.productId}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}`;
    setCart((prev) => [...prev, { ...item, cartItemId }]);
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const updateCartQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleFavorite = useCallback((productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isFavorite = useCallback(
    (productId: string) => favorites.includes(productId),
    [favorites]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const { subtotalClp, hasConsultItems } = useMemo(() => {
    let total = 0;
    let consult = false;

    for (const item of cart) {
      if (item.hidePrice || item.unitPriceClp === null) {
        consult = true;
      } else {
        const accSum = item.customization.accessories.reduce(
          (acc, a) => acc + (a.priceClp ?? 0),
          0
        );
        total += (item.unitPriceClp + accSum) * item.quantity;
      }
    }

    return { subtotalClp: total, hasConsultItems: consult };
  }, [cart]);

  const submitWhatsAppOrder = useCallback(
    async (customer: OrderCustomer) => {
      const orderNumber = `SK-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
        1000 + Math.random() * 9000
      )}`;
      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber,
        customer,
        items: cart,
        subtotalClp,
        hasConsultItems,
        paymentMethod: "whatsapp",
        status: "pendiente",
        createdAt: new Date().toISOString(),
      };

      setOrders((prev) => [newOrder, ...prev]);

      // Persistir en backend/Supabase si está disponible
      try {
        await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newOrder),
        });
      } catch {
        // Silencioso en modo demo local
      }

      const message = buildWhatsAppOrderMessage({
        greeting: settings.whatsappGreeting,
        orderNumber,
        items: cart,
        customer,
        subtotalClp,
        hasConsultItems,
      });

      const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber, message);
      return { order: newOrder, whatsappUrl };
    },
    [cart, subtotalClp, hasConsultItems, settings]
  );

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
  }, []);

  const resetDemoData = useCallback(() => {
    setProducts(INITIAL_PRODUCTS);
    setCategories(INITIAL_CATEGORIES);
    setFabricsAndColors(INITIAL_FABRICS_AND_COLORS);
    setBanners(INITIAL_BANNERS);
    setReviews(INITIAL_REVIEWS);
    setOrders(INITIAL_ORDERS);
    setSettings(INITIAL_SETTINGS);
  }, []);

  const value: StoreContextValue = {
    products,
    categories,
    fabricsAndColors,
    banners,
    reviews,
    orders,
    settings,
    hydrated,
    cart,
    cartCount,
    subtotalClp,
    hasConsultItems,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    favorites,
    toggleFavorite,
    isFavorite,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    submitWhatsAppOrder,
    setProducts,
    setCategories,
    setFabricsAndColors,
    setBanners,
    setReviews,
    setOrders,
    updateOrderStatus,
    setSettings,
    resetDemoData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore debe utilizarse dentro de StoreProvider");
  }
  return ctx;
}
