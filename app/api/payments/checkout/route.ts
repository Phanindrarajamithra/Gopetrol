import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    checkoutId: `chk_${crypto.randomUUID().slice(0, 8)}`,
    provider: body.provider ?? "Stripe",
    status: "succeeded",
    amount: body.amount ?? 34.08,
    message: "Simulated checkout completed successfully."
  });
}
