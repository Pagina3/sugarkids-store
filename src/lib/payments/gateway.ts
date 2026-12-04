import { Order } from "@/types/store";

export type PaymentProviderId = "whatsapp" | "webpay" | "mercadopago";

export interface PaymentInitResult {
  provider: PaymentProviderId;
  status: "ready" | "not_configured";
  redirectUrl?: string;
  message: string;
}

export interface PaymentGateway {
  id: PaymentProviderId;
  label: string;
  enabled: boolean;
  initiatePayment(order: Order): Promise<PaymentInitResult>;
}

/**
 * Arquitectura extensible de pasarelas de pago.
 * Actualmente activo: WhatsApp.
 * Webpay Plus (Transbank) y Mercado Pago quedan preparados como adaptadores
 * sin simular transacciones reales.
 */
export const PAYMENT_GATEWAYS: Record<PaymentProviderId, PaymentGateway> = {
  whatsapp: {
    id: "whatsapp",
    label: "Coordinar pedido por WhatsApp",
    enabled: true,
    async initiatePayment(order) {
      return {
        provider: "whatsapp",
        status: "ready",
        message: `Pedido ${order.orderNumber} listo para enviar por WhatsApp.`,
      };
    },
  },
  webpay: {
    id: "webpay",
    label: "Webpay Plus (Próximamente)",
    enabled: false,
    async initiatePayment() {
      return {
        provider: "webpay",
        status: "not_configured",
        message:
          "Webpay Plus aún no está habilitado. Conecta las credenciales de Transbank SDK en el servidor para activarlo.",
      };
    },
  },
  mercadopago: {
    id: "mercadopago",
    label: "Mercado Pago (Próximamente)",
    enabled: false,
    async initiatePayment() {
      return {
        provider: "mercadopago",
        status: "not_configured",
        message:
          "Mercado Pago aún no está habilitado. Configura MERCADOPAGO_ACCESS_TOKEN en el servidor para activarlo.",
      };
    },
  },
};
