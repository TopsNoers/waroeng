import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { demoProducts } from "@/lib/demo-products";
import { AdminProducts } from "@/components/admin-products";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) redirect("/login?next=/admin");
  let products = demoProducts;
  let totalProducts = demoProducts.length;
  let databaseReady = false;
  try { products = await prisma.product.findMany({ orderBy: { name: "asc" }, take: 12 }); totalProducts = await prisma.product.count(); databaseReady = true; }
  catch { /* Keep admin view informative if MySQL is unavailable. */ }
  return <AdminProducts initialProducts={products} initialTotal={totalProducts} databaseReady={databaseReady} username={session.username} />;
}