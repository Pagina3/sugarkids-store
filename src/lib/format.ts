import { CartItem, OrderCustomer } from "@/types/store";

export function formatClp(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return "Consultar precio";
  }
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function getEffectiveUnitPrice(
  priceClp: number | null,
  salePriceClp: number | null,
  hidePrice: boolean
): number | null {
  if (hidePrice) return null;
  if (salePriceClp !== null && salePriceClp > 0) return salePriceClp;
  if (priceClp !== null && priceClp > 0) return priceClp;
  return null;
}

export function buildWhatsAppOrderMessage(params: {
  greeting: string;
  orderNumber: string;
  items: CartItem[];
  customer: OrderCustomer;
  subtotalClp: number;
  hasConsultItems: boolean;
}): string {
  const { greeting, orderNumber, items, customer, subtotalClp, hasConsultItems } = params;
  const lines: string[] = [
    greeting,
    "",
    `*Pedido Nº:* ${orderNumber}`,
    `*Cliente:* ${customer.name}`,
    `*Teléfono:* ${customer.phone}`,
    customer.email ? `*Email:* ${customer.email}` : "",
    `*Región:* ${customer.region}`,
    `*Comuna:* ${customer.commune}`,
    customer.address ? `*Dirección:* ${customer.address}` : "",
    customer.deliveryNotes ? `*Notas de despacho:* ${customer.deliveryNotes}` : "",
    "",
    "*Detalle de productos:*",
  ].filter(Boolean);

  items.forEach((item, index) => {
    const accTotal = item.customization.accessories.reduce(
      (sum, acc) => sum + (acc.priceClp ?? 0),
      0
    );
    const lineUnit =
      item.hidePrice || item.unitPriceClp === null
        ? null
        : item.unitPriceClp + accTotal;

    lines.push(
      `${index + 1}. *${item.productName}* (x${item.quantity}) — ${
        lineUnit !== null ? formatClp(lineUnit * item.quantity) : "Consultar precio"
      }`
    );

    if (item.customization.colorName) {
      lines.push(`   • Color: ${item.customization.colorName}`);
    }
    if (item.customization.patternName) {
      lines.push(`   • Estampado/Tela: ${item.customization.patternName}`);
    }
    if (item.customization.variant) {
      lines.push(`   • Variante: ${item.customization.variant}`);
    }
    if (item.customization.childName) {
      lines.push(`   • Nombre personalizado: ${item.customization.childName}`);
    }
    if (item.customization.accessories.length > 0) {
      lines.push(
        `   • Accesorios: ${item.customization.accessories
          .map((a) => a.name)
          .join(", ")}`
      );
    }
    if (item.customization.additionalNotes) {
      lines.push(`   • Indicaciones: ${item.customization.additionalNotes}`);
    }
  });

  lines.push("");
  lines.push(
    `*Total estimado:* ${formatClp(subtotalClp)}${
      hasConsultItems ? " (+ productos a consultar)" : ""
    }`
  );
  lines.push("");
  lines.push("Quedo atento/a para coordinar disponibilidad, confección y envío. ¡Gracias!");

  return lines.join("\n");
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleaned = phoneNumber.replace(/\D/g, "");
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
