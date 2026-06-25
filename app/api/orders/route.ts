import { NextResponse } from "next/server";
import { orders } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  const body = await request.json();
  const litres = Number(body.litres ?? 24);
  const fuelType = body.fuelType === "Diesel" ? "Diesel" : "Petrol";
  const pricePerLitre = fuelType === "Diesel" ? 1.28 : 1.42;

  return NextResponse.json({
    order: {
      id: `GP-${Math.floor(1100 + Math.random() * 800)}`,
      customer: "Demo Customer",
      phone: "+91 99999 00000",
      address: body.address ?? "Current pinned location",
      distance: "3.2 km",
      eta: "18 min",
      fuelType,
      litres,
      price: Number((litres * pricePerLitre).toFixed(2)),
      paymentMethod: body.paymentMethod ?? "Online",
      status: "Pending",
      earnings: Number((litres * 0.28).toFixed(2)),
      coordinates: { pickup: [26, 68], dropoff: [72, 28] }
    }
  });
}
