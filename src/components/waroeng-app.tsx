"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/demo-products";

const money = (amount: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
const blank = { name: "", category: "Sembako", price: "", unit: "pcs", stock: "0" };

const PAGE_SIZE = 12;

export function WaroengApp({ initialProducts, initialTotal, initialCategories, databaseReady }: { initialProducts: Product[]; initialTotal: number; initialCategories: string[]; databaseReady: boolean }) {
  const [products, setProducts] = useState(initialProducts);
  const [total, setTotal] = useState(initialTotal);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const categories = useMemo(() => ["Semua", ...initialCategories], [initialCategories]);
  const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

  useEffect(() => {
    if (!databaseReady) return;
    const params = new URLSearchParams({ page: String(page), pageSize: String(PAGE_SIZE) });
    if (query.trim()) params.set("q", query.trim());
    if (category !== "Semua") params.set("category", category);
    void fetch(`/api/products?${params}`).then((response) => response.ok ? response.json() : null).then((result) => {
      if (result) { setProducts(result.products); setTotal(result.total); }
    }).catch(() => undefined);
  }, [databaseReady, page, query, category]);

  const shown = databaseReady ? products : products.filter((p) => p.name.toLocaleLowerCase("id-ID").includes(query.toLocaleLowerCase("id-ID")) && (category === "Semua" || p.category === category));
  function changeFilter(setter: (value: string) => void, value: string) { setter(value); setPage(1); }

  return <main className="shell">
    <header className="topbar"><a className="brand" href="#home" aria-label="Waroeng Tops, beranda"><span className="brand-icon" aria-hidden="true">W</span><span>Waroeng <strong>Tops</strong></span></a><a className="manage-button" href="/login">Masuk</a></header>
    <section className="catalog" aria-labelledby="catalog-title"><div className="section-heading"><div><p className="eyebrow">PILIHAN HARI INI</p><h2 id="catalog-title">Daftar harga</h2></div></div>
      {!databaseReady && <div className="notice" role="status">Mode contoh. Atur MySQL untuk menyimpan perubahan produk.</div>}
      <label className="search-box"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(e) => changeFilter(setQuery, e.target.value)} placeholder="Cari nama produk..." aria-label="Cari nama produk" /></label>
      <div className="filters" aria-label="Filter kategori">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? "selected" : ""}`} onClick={() => changeFilter(setCategory, item)} aria-pressed={category === item}>{item}</button>)}</div>
      <p className="product-count">{databaseReady ? total : shown.length} produk tersedia</p>
      {shown.length ? <div className="product-grid">{shown.map((p) => <article className="product-card" key={p.id}><div className="product-info"><span className="product-category">{p.category}</span><h3>{p.name}</h3><p className="product-price">{money(p.price)} <span>/ {p.unit}</span></p><p className={`stock ${p.stock < 5 ? "low-stock" : ""}`}>Stok: {p.stock} {p.unit}</p></div></article>)}</div> : <div className="empty-state"><span aria-hidden="true">🔎</span><p>Produk tidak ditemukan.</p><span>Coba kata pencarian yang lain.</span></div>}
      {databaseReady && totalPages > 1 && <nav className="pagination" aria-label="Navigasi halaman produk"><button disabled={page === 1} onClick={() => setPage((current) => current - 1)}>← Sebelumnya</button><span>Halaman {page} dari {totalPages}</span><button disabled={page === totalPages} onClick={() => setPage((current) => current + 1)}>Berikutnya →</button></nav>}
      </section>
    <footer><span className="footer-mark">W</span><p><strong>Waroeng Tops</strong><br />Tetangga dekat, belanja hemat.</p><span className="footer-heart">Dibuat dengan ♥</span></footer>
  </main>;
}