import { NextResponse } from "next/server";
import { isSameOrigin, requestHasAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateProduct } from "@/lib/product-validation";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Context) {
  if (!isSameOrigin(request) || !(await requestHasAdminSession(request))) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }
  try {
    const { id } = await params;
    const data = validateProduct(await request.json());
    if (!data) return NextResponse.json({ error: "Periksa kembali data produk." }, { status: 400 });
    const category = data.categoryId ? await prisma.category.findUnique({ where: { id: data.categoryId } }) : null;
    if (data.categoryId && !category) return NextResponse.json({ error: "Kategori tidak ditemukan." }, { status: 400 });
    return NextResponse.json(await prisma.product.update({ where: { id }, data: { ...data, category: category?.name ?? data.category } }));
  } catch {
    return NextResponse.json({ error: "Produk tidak dapat diperbarui." }, { status: 503 });
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  if (!isSameOrigin(_request) || !(await requestHasAdminSession(_request))) {
    return NextResponse.json({ error: "Silakan masuk sebagai admin." }, { status: 401 });
  }
  try {
    const { id } = await params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Produk tidak dapat dihapus." }, { status: 503 });
  }
}