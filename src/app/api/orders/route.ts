import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Order } from "@/types/store";

export async function POST(req: Request) {
  try {
    const order = (await req.json()) as Order;
    if (!order || !order.orderNumber || !order.customer?.name) {
      return NextResponse.json(
        { error: "Datos de pedido incompletos" },
        { status: 400 }
      );
    }

    const supabase = createSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("orders").insert({
        order_number: order.orderNumber,
        customer_name: order.customer.name,
        customer_phone: order.customer.phone,
        customer_email: order.customer.email,
        region: order.customer.region,
        commune: order.customer.commune,
        address: order.customer.address,
        delivery_notes: order.customer.deliveryNotes,
        items: order.items,
        subtotal_clp: order.subtotalClp,
        has_consult_items: order.hasConsultItems,
        payment_method: order.paymentMethod,
        status: order.status,
      });

      if (error) {
        return NextResponse.json(
          { error: error.message, persisted: false },
          { status: 500 }
        );
      }

      return NextResponse.json({ ok: true, persisted: "supabase" });
    }

    return NextResponse.json({ ok: true, persisted: "demo-local" });
  } catch {
    return NextResponse.json(
      { error: "Error al procesar el pedido" },
      { status: 500 }
    );
  }
}
