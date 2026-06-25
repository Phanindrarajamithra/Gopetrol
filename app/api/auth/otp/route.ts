import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const login = body.phone || body.email || "demo@gopetrol.app";

  return NextResponse.json({
    ok: true,
    login,
    otp: "123456",
    message: "Demo OTP generated. Use 123456 to continue."
  });
}
