"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/demo-products";

const money = (amount: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
const blank = { name: "", category: "Sembako", categoryId: "", price: "", unit: "pcs", stock: "0" };

export function AdminProducts({ initialProducts, initialTotal, databaseReady, username }: { initialProducts: Product[]; initialTotal: number; databaseReady: boolean; username: string }) {
  const [products, setProducts] = useState(initialProducts);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(blank);
  const [message, setMessage] = useState("");
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(initialTotal);
  const totalPages = Math.max(Math.ceil(total / 12), 1);
  const categoryOptions = Array.from(new Map([...categories, ...products.map((product) => ({ id: "", name: product.category }))].map((category) => [category.name, category])).values());

  useEffect(() => {
    void fetch("/api/categories").then((response) => response.ok ? response.json() : []).then(setCategories).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!databaseReady || page === 1) return;
    void fetch(`/api/products?page=${page}&pageSize=12`).then((response) => response.ok ? response.json() : null).then((result) => {
      if (result) { setProducts(result.products); setTotal(result.total); }
    }).catch(() => undefined);
  }, [databaseReady, page]);

  function edit(product?: Product) {
    setEditing(product?.id ?? null);
    setForm(product ? { name: product.name, category: product.category, categoryId: product.categoryId ?? "", price: String(product.price), unit: product.unit, stock: String(product.stock) } : blank);
    setMessage("");
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage("");
    const selectedCategory = categories.find((category) => category.id === form.categoryId);
    const body = { ...form, category: selectedCategory?.name ?? form.category, price: Number(form.price.replace(/\D/g, "")), stock: Number(form.stock), categoryId: form.categoryId || undefined };
    try {
      const response = await fetch(editing ? `/api/products/${editing}` : "/api/products", { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Produk belum tersimpan.");
      const saved: Product = result;
      setProducts((old) => editing ? old.map((p) => p.id === editing ? saved : p) : [...old, saved]);
      if (!editing) setTotal((current) => current + 1);
      setEditing(null); setForm(blank); setMessage("Produk berhasil disimpan.");
    } catch (reason) { setMessage(reason instanceof Error ? reason.message : "Terjadi kesalahan."); }
  }

  async function remove(product: Product) {
    if (!window.confirm(`Hapus ${product.name} dari daftar produk?`)) return;
    try {
      const response = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error();
      setProducts((old) => old.filter((p) => p.id !== product.id)); setTotal((current) => Math.max(current - 1, 0)); setMessage(`${product.name} sudah dihapus.`);
    } catch { setMessage("Produk belum bisa dihapus. Periksa koneksi database."); }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.assign("/");
  }

  return <main className="shell admin-shell"><header className="topbar"><a className="brand" href="/" aria-label="Waroeng Tops"><span className="brand-icon">W</span><span>Waroeng <strong>Tops</strong></span></a><button className="manage-button" onClick={() => void logout()}>Keluar</button></header><section className="admin-intro"><p className="eyebrow">PANEL PENGELOLA</p><h1>Kelola produk</h1><p>Masuk sebagai <strong>{username}</strong>. Tambah, ubah, dan atur stok produk waroeng.</p></section>{!databaseReady && <div className="notice" role="status">Database belum terhubung. Data contoh hanya untuk pratinjau; perubahan tidak bisa disimpan.</div>}
    <div className="admin-layout"><section className="manage-panel"><div className="panel-heading"><div><p className="eyebrow">PENGATURAN WAROENG</p><h3>{editing ? "Ubah produk" : "Tambah produk baru"}</h3></div><span className="panel-icon" aria-hidden="true">＋</span></div><form className="product-form" onSubmit={save}><label>Nama produk<input required maxLength={100} placeholder="Contoh: Beras" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><div className="form-row"><label>Harga (rupiah)<input required inputMode="numeric" placeholder="Rp 15.000" value={form.price ? `Rp ${Number(form.price.replace(/\D/g, "")).toLocaleString("id-ID")}` : ""} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label><label>Stok<input required type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label></div><div className="form-row"><label>Satuan<input required maxLength={20} placeholder="kg, pcs, botol" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></label><label>Kategori<select required value={form.categoryId || categoryOptions.find((category) => category.name === form.category)?.id || form.category} onChange={(e) => { const selected = categoryOptions.find((category) => category.id === e.target.value || category.name === e.target.value); setForm({ ...form, categoryId: selected?.id ?? "", category: selected?.name ?? "" }); }}><option value="" disabled>Pilih kategori</option>{categoryOptions.map((category) => <option key={category.name} value={category.id || category.name}>{category.name}</option>)}</select></label></div><button className="save-button" type="submit">{editing ? "Simpan perubahan" : "＋ Tambahkan produk"}</button>{editing && <button className="cancel-button" type="button" onClick={() => edit()}>Batal mengubah</button>}</form>{message && <p className="form-message" role="status">{message}</p>}</section>
      <section className="admin-inventory"><div className="panel-heading"><div><p className="eyebrow">INVENTARIS</p><h3>Daftar produk <span className="inventory-count">{total}</span></h3></div></div>{products.length ? <div className="admin-product-list">{products.map((product) => <article className="admin-product" key={product.id}><div className="admin-product-main"><h4>{product.name}</h4><span>{product.category} · Stok {product.stock} {product.unit}</span><strong>{money(product.price)} / {product.unit}</strong></div><div className="product-actions"><button onClick={() => { edit(product); window.scrollTo({ top: 0, behavior: "smooth" }); }}>✎ Ubah</button><button className="delete-action" onClick={() => void remove(product)}>Hapus</button></div></article>)}</div> : <div className="empty-state"><p>Belum ada produk.</p><span>Tambahkan produk menggunakan formulir.</span></div>}{totalPages > 1 && <nav className="pagination" aria-label="Navigasi inventaris"><button disabled={page === 1} onClick={() => setPage((current) => current - 1)}>← Sebelumnya</button><span>Halaman {page} dari {totalPages}</span><button disabled={page === totalPages} onClick={() => setPage((current) => current + 1)}>Berikutnya →</button></nav>}</section></div><footer><span className="footer-mark">W</span><p><strong>Waroeng Tops</strong><br /><a href="/">← Kembali ke daftar harga</a></p></footer></main>;
}