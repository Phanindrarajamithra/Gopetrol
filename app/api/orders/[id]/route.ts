import { NextResponse } from "next/server";
import { orders } from "@/lib/data";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: Context) {
  const { id } = await context.params;
  const order = orders.find((item) => item.id === id) ?? orders[0];
  return NextResponse.json({ order });
}

export async function PATCH(request: Request, context: Context) {
  const { id } = await context.params;
  const body = await request.json();
  const order = orders.find((item) => item.id === id) ?? orders[0];

  return NextResponse.json({
    order: {
      ...order,
      status: body.status ?? order.status,
      proofUrl: body.proofUrl ?? null
    }
  });
}
