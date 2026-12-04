import { PrismaClient } from ".prisma/client";

const prisma = new PrismaClient();

async function main() {
  const products = [
    { name: "Beras", category: "Sembako", price: 15000, unit: "kg", stock: 25 },
    { name: "Minyak goreng", category: "Sembako", price: 18000, unit: "liter", stock: 12 },
    { name: "Telur ayam", category: "Sembako", price: 28000, unit: "kg", stock: 8 },
    { name: "Gula pasir", category: "Sembako", price: 17000, unit: "kg", stock: 10 },
    { name: "Mi instan", category: "Makanan", price: 3500, unit: "pcs", stock: 40 },
    { name: "Air mineral", category: "Minuman", price: 4000, unit: "botol", stock: 24 },
    { name: "Sabun mandi", category: "Kebutuhan rumah", price: 5000, unit: "pcs", stock: 15 },
  ];
  const categoryNames = [...new Set(products.map((product) => product.category))];
  for (const name of categoryNames) await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  for (const product of products) {
    const category = await prisma.category.findUnique({ where: { name: product.category } });
    await prisma.product.upsert({
      where: { id: `sample-${product.name.toLowerCase().replaceAll(" ", "-")}` },
      update: {},
      create: { ...product, categoryId: category?.id, id: `sample-${product.name.toLowerCase().replaceAll(" ", "-")}` },
    });
  }
}

main().finally(() => prisma.$disconnect());