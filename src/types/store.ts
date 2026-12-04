export type AvailabilityStatus = "disponible" | "a_pedido" | "agotado";

export interface Category {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  accentColor: "pink" | "turquoise" | "lilac" | "fuchsia";
  displayOrder: number;
  isActive: boolean;
}

export interface FabricOrColor {
  id: string;
  kind: "color" | "estampado";
  name: string;
  hexColor?: string;
  patternCss?: string;
  imageUrl?: string;
  isActive: boolean;
}

export interface AccessoryOption {
  id: string;
  name: string;
  priceClp: number | null;
}

export interface CustomizationConfig {
  allowColors: boolean;
  allowPatterns: boolean;
  allowChildName: boolean;
  childNameLabel?: string;
  allowAdditionalNotes: boolean;
  variants?: string[];
  accessories?: AccessoryOption[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  priceClp: number | null;
  salePriceClp: number | null;
  hidePrice: boolean;
  images: string[];
  features: string[];
  materials: string[];
  dimensions: string;
  availability: AvailabilityStatus;
  craftingTime: string;
  careInstructions: string;
  safetyWarning: string;
  isFeatured: boolean;
  isNew: boolean;
  isCustomizable: boolean;
  isActive: boolean;
  isDemoData?: boolean;
  colorIds: string[];
  patternIds: string[];
  customizationConfig: CustomizationConfig;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  theme: "navidad" | "general" | "oferta";
  displayOrder: number;
  isActive: boolean;
}

export interface Review {
  id: string;
  authorName: string;
  commune: string;
  rating: number;
  comment: string;
  productName: string;
  isPublished: boolean;
  createdAt: string;
}

export interface SelectedCustomization {
  colorName?: string;
  colorHex?: string;
  patternName?: string;
  variant?: string;
  childName?: string;
  additionalNotes?: string;
  accessories: AccessoryOption[];
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  productSlug: string;
  productName: string;
  imageUrl: string;
  unitPriceClp: number | null;
  hidePrice: boolean;
  quantity: number;
  craftingTime: string;
  customization: SelectedCustomization;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  email: string;
  region: string;
  commune: string;
  address: string;
  deliveryNotes: string;
}

export type OrderStatus =
  | "pendiente"
  | "confirmado"
  | "en_confeccion"
  | "despachado"
  | "entregado"
  | "cancelado";

export interface Order {
  id: string;
  orderNumber: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotalClp: number;
  hasConsultItems: boolean;
  paymentMethod: "whatsapp" | "webpay" | "mercadopago";
  status: OrderStatus;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalPageContent {
  slug: string;
  title: string;
  updatedAt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface SiteSettings {
  brandName: string;
  brandTagline: string;
  topBarMessages: string[];
  whatsappNumber: string;
  whatsappGreeting: string;
  instagramHandle: string;
  instagramUrl: string;
  contactEmail: string;
  contactLocation: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutStory: string;
  nexoCreditText: string;
  nexoCreditHandle: string;
  nexoCreditUrl: string;
  faqs: FaqItem[];
  legalPages: Record<string, LegalPageContent>;
}
