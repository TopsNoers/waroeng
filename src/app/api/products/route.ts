import { NextResponse } from "next/server";
import { isSameOrigin, requestHasAdminSession } from "@/lib/auth";
import { validateProduct } from "@/lib/product-validation";
import { prisma } from "@/lib/prisma";

const DEFAULT_PAGE_SIZE = 12;

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const pageSize = Math.min(Math.max(Number(url.searchParams.get("pageSize")) || DEFAULT_PAGE_SIZE, 1), 50);
    const page = Math.max(Number(url.searchParams.get("page")) || 1, 1);
    const query = url.searchParams.get("q")?.trim() ?? "";
    const category = url.searchParams.get("category")?.trim() ?? "";
    const where = {
      ...(query ? { name: { contains: query } } : {}),
      ...(category && category !== "Semua" ? { category } : {}),
    };
    const total = await prisma.product.count({ where });
    const totalPages = Math.max(Math.ceil(total / pageSize), 1);
    const safePage = Math.min(page, totalPages);
    const products = await prisma.product.findMany({ where, orderBy: { name: "asc" }, skip: (safePage - 1) * pageSize, take: pageSize });
    return NextResponse.json({ products, total, page: safePage, pageSize, totalPages });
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
    const product = validateProduct(input);
    if (!product) return NextResponse.json({ error: "Periksa kembali data produk." }, { status: 400 });
    const category = product.categoryId ? await prisma.category.findUnique({ where: { id: product.categoryId } }) : null;
    if (product.categoryId && !category) return NextResponse.json({ error: "Kategori tidak ditemukan." }, { status: 400 });
    return NextResponse.json(await prisma.product.create({ data: { ...product, category: category?.name ?? product.category } }), { status: 201 });
  } catch {
    return NextResponse.json({ error: "Produk tidak dapat disimpan. Periksa koneksi database." }, { status: 503 });
  }
}