export type Product = {
  id: string;
  name: string;
  category: string;
  categoryId?: string | null;
  price: number;
  unit: string;
  stock: number;
};

export const demoProducts: Product[] = [
  { id: "demo-beras", name: "Beras", category: "Sembako", price: 15000, unit: "kg", stock: 25 },
  { id: "demo-minyak", name: "Minyak goreng", category: "Sembako", price: 18000, unit: "liter", stock: 12 },
  { id: "demo-telur", name: "Telur ayam", category: "Sembako", price: 28000, unit: "kg", stock: 8 },
  { id: "demo-gula", name: "Gula pasir", category: "Sembako", price: 17000, unit: "kg", stock: 10 },
  { id: "demo-mi", name: "Mi instan", category: "Makanan", price: 3500, unit: "pcs", stock: 40 },
  { id: "demo-air", name: "Air mineral", category: "Minuman", price: 4000, unit: "botol", stock: 24 },
  { id: "demo-sabun", name: "Sabun mandi", category: "Kebutuhan rumah", price: 5000, unit: "pcs", stock: 15 },
];