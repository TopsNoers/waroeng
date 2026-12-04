import { NextResponse } from "next/server";
import { createSession, isSameOrigin } from "@/lib/auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 403 });
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedUsername || !expectedPassword) return NextResponse.json({ error: "Admin belum dikonfigurasi." }, { status: 503 });

  try {
    const body = await request.json();
    if (typeof body.username !== "string" || typeof body.password !== "string" || body.username !== expectedUsername || body.password !== expectedPassword) {
      return NextResponse.json({ error: "Nama pengguna atau kata sandi salah." }, { status: 401 });
    }
    await createSession(expectedUsername);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Tidak dapat masuk. Periksa konfigurasi JWT_SECRET." }, { status: 503 });
  }
}