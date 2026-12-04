export function validateProduct(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const value = input as Record<string, unknown>;
  const name = typeof value.name === "string" ? value.name.trim() : "";
  const category = typeof value.category === "string" ? value.category.trim() : "";
  const categoryId = typeof value.categoryId === "string" ? value.categoryId.trim() : "";
  const unit = typeof value.unit === "string" ? value.unit.trim() : "";
  const price = Number(value.price);
  const stock = Number(value.stock);
  if (!name || name.length > 100 || !category || category.length > 50 || !unit || unit.length > 20 || !Number.isSafeInteger(price) || price < 0 || !Number.isSafeInteger(stock) || stock < 0) return null;
  return { name, category, categoryId: categoryId || null, unit, price, stock };
}