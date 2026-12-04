import { NextResponse } from "next/server";
import { isSameOrigin, requestHasAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    return NextResponse.json(await prisma.category.findMany({ orderBy: { name: "asc" } }));
  } catch {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request) || !(await requestHasAdminSession(request))) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }
  try {
    const input = await request.json();
    const name = typeof input.name === "string" ? input.name.trim() : "";
    if (!name || name.length > 50) return NextResponse.json({ error: "Nama kategori tidak valid." }, { status: 400 });
    return NextResponse.json(await prisma.category.create({ data: { name } }), { status: 201 });
  } catch {
    return NextResponse.json({ error: "Kategori tidak dapat disimpan." }, { status: 400 });
  }
}