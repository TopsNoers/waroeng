import { prisma } from "@/lib/prisma";
import { demoProducts } from "@/lib/demo-products";
import { WaroengApp } from "@/components/waroeng-app";

export const dynamic = "force-dynamic";

export default async function Home() {
  let products = demoProducts;
  let totalProducts = demoProducts.length;
  let categories = Array.from(new Set(demoProducts.map((product) => product.category)));
  let databaseReady = false;
  try {
    products = await prisma.product.findMany({ orderBy: { name: "asc" }, take: 12 });
    totalProducts = await prisma.product.count();
    const databaseCategories = await prisma.category.findMany({ orderBy: { name: "asc" }, select: { name: true } });
    categories = databaseCategories.map((item: { name: string }) => item.name);
    databaseReady = true;
  } catch {
    // Keep the interface useful for preview; real edits require a configured database.
  }
  return <WaroengApp initialProducts={products} initialTotal={totalProducts} initialCategories={categories} databaseReady={databaseReady} />;
}